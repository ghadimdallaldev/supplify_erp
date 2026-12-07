"""Build reproducible QA inventories/workbooks without inventing execution results.

Run discovery first. Optional EXECUTION_RESULTS.json contains {"results": [...]}.
Existing TEST_CASES.json results are preserved by stable case ID on regeneration.
Requires openpyxl; does not connect to any application, DB, or external service.
"""
from __future__ import annotations

import argparse
import hashlib
import json
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any

from openpyxl import Workbook, load_workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter

ROOT = Path(__file__).resolve().parents[2]
STATUSES = {"NOT RUN", "PASS", "FAIL", "BLOCKED", "FIXED — RETEST PENDING", "PASS AFTER FIX", "NOT APPLICABLE"}
RESULT_FIELDS = {"execution_status", "actual_result", "evidence", "related_bug_id", "regression_status", "executed_at", "tested_build"}


def key(prefix: str, value: str) -> str:
    return prefix + "-" + hashlib.sha256(value.encode()).hexdigest()[:12].upper()


def domain(value: str) -> str:
    text = value.lower().replace("_", "-").replace("\\", "/").replace(".routes.", ".")
    # Directory scaffolding must not classify every Express route as logistics.
    text = "/".join(part for part in text.split("/") if part not in {"apps", "api", "web", "src", "routes", "features", "screens", "pages", "components", "navigation"})
    groups = [
        ("Assistant", ["assistant", "intelligence", "forecast", "smart-reorder"]),
        ("Auth & Onboarding", ["auth", "login", "register", "onboard", "session", "otp", "password", "legal", "invitation", "invite", "account-delete", "deleteaccount", "signin", "pending", "organization-setup"]),
        ("Admin", ["admin", "platform-setting", "impersonat"]),
        ("Organizations & Branches", ["org", "branch", "workspace"]),
        ("Warehouse & Inventory", ["warehouse", "inventory", "stock", "transfer", "waste", "pick-wave", "picklist", "shelves"]),
        ("Driver & Logistics", ["driver", "delivery", "dispatch", "delivery-route", "activedeliveries", "fulfillment", "run-sheet", "runsheet", "proof", "problemreport"]),
        ("Restaurant Purchasing", ["order", "cart", "checkout", "quicklist", "quick-list", "receiv"]),
        ("Finance & Billing", ["invoice", "payment", "billing", "subscription", "receivable", "credit-note"]),
        ("Recipes & Costing", ["recipe", "costing", "margin"]),
        ("Growth & Promotions", ["promotion", "deal", "loyalty", "growth", "contract", "quote", "featured", "coupon", "referr", "review"]),
        ("Consumer Storefront", ["consumer", "publicshop", "storefront", "public-sales", "shop"]),
        ("Reservations & Staff", ["reservation", "staff", "employee", "shift", "attendance", "labour", "labor", "time-off"]),
        ("Notifications & Chat", ["notification", "chat", "push", "email", "whatsapp", "webhook"]),
        ("Reports & Settings", ["report", "setting", "support", "audit", "dashboard", "home", "more", "account"]),
        ("Catalog & Suppliers", ["catalog", "product", "supplie", "search", "categor", "favorite", "price", "restaurant"]),
    ]
    for label, patterns in groups:
        if any(pattern in text for pattern in patterns):
            return label
    return "Platform & Shared"


def json_text(value: Any) -> str:
    if isinstance(value, (dict, list)):
        return json.dumps(value, ensure_ascii=False, indent=2)
    return "" if value is None else str(value)


def workbook(path: Path, sheets: dict[str, list[dict]], description: list[tuple[str, Any]]) -> None:
    wb = Workbook()
    info = wb.active
    info.title = "Read me"
    for title, value in description:
        info.append([title, json_text(value)])
    info.column_dimensions["A"].width = 33
    info.column_dimensions["B"].width = 115
    info.freeze_panes = "B2"
    for row in info:
        for cell in row:
            cell.alignment = Alignment(wrap_text=True, vertical="top")
        row[0].font = Font(bold=True)
    used = {"Read me"}
    for title, records in sheets.items():
        if not records:
            continue
        safe = "".join(c if c not in "[]:*?/\\" else "-" for c in title)[:31]
        if safe in used:
            safe = safe[:25] + "-" + hashlib.md5(title.encode()).hexdigest()[:5]
        used.add(safe)
        ws = wb.create_sheet(safe)
        fields = list(dict.fromkeys(field for record in records for field in record))
        ws.append(fields)
        for cell in ws[1]:
            cell.fill = PatternFill("solid", fgColor="253858")
            cell.font = Font(color="FFFFFF", bold=True)
            cell.alignment = Alignment(wrap_text=True, vertical="center")
        for record in records:
            ws.append([json_text(record.get(field)) for field in fields])
        for row in ws.iter_rows(min_row=2):
            for cell in row:
                cell.alignment = Alignment(wrap_text=True, vertical="top")
        for i, field in enumerate(fields, 1):
            ws.column_dimensions[get_column_letter(i)].width = 65 if field in {"steps", "test_scenario", "expected_result", "actual_result", "preconditions", "test_data"} else 36
        ws.row_dimensions[1].height = 36
        ws.freeze_panes = "D2"
        ws.auto_filter.ref = ws.dimensions
        ws.sheet_properties.pageSetUpPr.fitToPage = True
        ws.page_setup.orientation = "landscape"
        ws.page_setup.paperSize = ws.PAPERSIZE_A3
        ws.print_title_rows = "1:1"
    wb.save(path)


def build(workspace: Path) -> dict:
    discovery = json.loads((workspace / "DISCOVERY.json").read_text(encoding="utf-8"))
    previous_path = workspace / "TEST_CASES.json"
    previous = json.loads(previous_path.read_text(encoding="utf-8")) if previous_path.exists() else {}
    old_cases = previous if isinstance(previous, list) else previous.get("test_cases", [])
    old = {case["test_case_id"]: case for case in old_cases}
    override_path = workspace / "EXECUTION_RESULTS.json"
    override_data = json.loads(override_path.read_text(encoding="utf-8")) if override_path.exists() else {"results": []}
    overrides = {case["test_case_id"]: case for case in override_data.get("results", [])}
    cases = []
    requirements = []

    def add(app, module, submodule, feature, scenario, steps, *, source="", role="Authorized fixture role", subscription="Fixture entitlement explicitly recorded; repeat denied plan separately", category="Functional", priority="P1", risk="HIGH", data=None, requirement=None, eligibility="Yes — deterministic fixture required", preconditions=None, case_id=None):
        identity = "|".join([app, module, submodule, feature, scenario, source])
        identifier = case_id or key("QA", identity)
        case = {
            "test_case_id": identifier, "module": module, "submodule": submodule, "feature": feature,
            "application_platform": app, "user_role": role, "required_subscription": subscription,
            "test_scenario": scenario,
            "preconditions": preconditions or ["Isolated local/nonproduction fixture; no real communications or external charges", "Record application build, actor, tenant, branch, plan, locale and fixture IDs", "Capture starting persisted state and relevant documented requirement before execution"],
            "test_data": data or {"run_id": "qa-20261203-<unique-suffix>", "tenant_a": "isolated owner fixture", "tenant_b": "isolated foreign tenant with deliberately different records", "communications": "disabled or captured in local sink"},
            "steps": [{"step": i, "action": action, "expected_result": expected} for i, (action, expected) in enumerate(steps, 1)],
            "expected_result": steps[-1][1], "actual_result": "Not executed in this initiative snapshot.",
            "priority": priority, "risk_level": risk, "test_category": category, "execution_status": "NOT RUN",
            "evidence": [], "related_bug_id": "", "automation_eligibility": eligibility,
            "regression_status": "NOT RUN", "requirement_id": requirement or key("REQ", feature + source),
            "source_reference": source, "requirements_review": "SOURCE-SEEDED BASELINE — reconcile contract and intended behavior before execution",
        }
        update = {**{k: v for k, v in old.get(identifier, {}).items() if k in RESULT_FIELDS}, **overrides.get(identifier, {})}
        if update.get("execution_status", "NOT RUN") not in STATUSES:
            raise ValueError(f"Invalid status for {identifier}: {update.get('execution_status')}")
        case.update({k: v for k, v in update.items() if k in RESULT_FIELDS})
        if case["execution_status"] in {"PASS", "PASS AFTER FIX", "FAIL"} and (not case["evidence"] or case["actual_result"].startswith("Not executed")):
            raise ValueError(f"Executed outcome requires actual result and evidence: {identifier}")
        cases.append(case)
        return identifier

    def requirement(identifier, kind, feature, source, acceptance, ids):
        requirements.append({"requirement_id": identifier, "kind": kind, "feature": feature, "source_reference": source,
                             "acceptance_criterion": acceptance, "case_ids": ids, "coverage_status": "INVENTORIED — execution tracked per case", "requirements_review": "REQUIRED"})

    browser_cases = [
        ("QA-WEB-001", "Login language, RTL and persisted locale", [
            ("Open /login in English and inspect login button plus document overflow.", "Login page and enabled primary button render without horizontal overflow."),
            ("Select Arabic; inspect html lang/dir and stored supplify.locale; reload, then select English again.", "Arabic sets lang=ar, dir=rtl and persisted locale=ar without overflow; reload preserves RTL and English restores ltr.")]),
        ("QA-WEB-002", "Preserve an internal login return path", [
            ("Open /login?returnTo=%2Fapp%2Forders%3Fstatus%3DPENDING and click sign in.", "The /auth/login redirect parameter is http://127.0.0.1:5179/app/orders?status=PENDING.")]),
        ("QA-WEB-003", "Reject an external login return target", [
            ("Open /login?returnTo=https%3A%2F%2Fattacker.invalid%2F and click sign in.", "Navigation stays at the local /auth/login with no attacker redirect parameter.")]),
        ("QA-WEB-004", "Open registration from create-account control", [
            ("Open /login and click Create account.", "Browser navigates to local /auth/register; hosted registration content remains outside this UI fixture.")]),
        ("QA-WEB-005", "Signed-out deep-link context", [
            ("Open /app/orders?status=PENDING with intercepted /auth/me returning 401.", "Login page renders and returnTo preserves /app/orders?status=PENDING.")]),
        ("QA-WEB-006", "Legal document navigation and Back", [
            ("Open /legal, follow Privacy Policy, inspect heading/article and overflow, then use Back.", "Document article is readable; Back restores Legal center without overflow.")]),
        ("QA-WEB-007", "Staff email validation and success feedback", [
            ("Open /staff/login and submit an empty email, then invalid-email.", "Browser reports valueMissing/typeMismatch and no request-link API submission occurs."),
            ("Enter qa-staff@example.invalid and submit against the intercepted successful response.", "Exactly one request contains that email; synthetic success feedback appears and no horizontal overflow.")]),
        ("QA-WEB-008", "Staff request service failure recovery", [
            ("Intercept request-link as 503; enter fixture email and submit.", "Synthetic service-unavailable text renders and submit becomes enabled for retry.")]),
        ("QA-WEB-009", "Public shop empty state and account link", [
            ("Open /shop with an intercepted empty supplier list; follow Account.", "Discover suppliers and No catalogs available render without overflow; the signed-out account link reaches login with returnTo=/shop/account.")]),
        ("QA-WEB-010", "Unknown route and legal-document recovery", [
            ("Open /qa-no-such-route and then /legal/qa-no-such-document.", "Unknown route shows Page not found and Go to home; invalid legal document offers a legal-center recovery link without overflow.")]),
        ("QA-WEB-011", "Permissionless role cannot render protected order data", [
            ("Intercept /auth/me with Custom No Access fixture membership and an empty tenantPermissions array; record /api/orders requests; open /app/orders.", "Access restricted alert renders and no protected /api/orders fetch is attempted; this fixture does not represent canonical Viewer permissions.")]),
        ("QA-WEB-012", "Recover from transient auth failure without losing deep link", [
            ("Keep every /auth/me fixture request at 503 until an explicit Retry action; open /app/orders and record attempts before clicking.", "An actionable connection/retry alert appears while the URL remains /app/orders; no successful session response has been supplied."),
            ("Allow a successful fixture response, click Retry/Try again and observe the new successful response.", "A new auth request succeeds, Orders page renders and /app/orders remains active without a login redirect. Exact mount/subscription request count is not a documented contract.")]),
        ("QA-WEB-013", "Order tabs and reload survive empty data", [
            ("Open authenticated /app/orders with an intercepted empty list; select Completed tab.", "Orders heading and page render; selected Completed tab has aria-selected=true."),
            ("Reload and inspect page errors.", "Orders page remains visible and no uncaught browser error occurred; tab persistence is not asserted unless separately tested.")]),
        ("QA-WEB-014", "Malformed URL hash cannot crash authenticated shell", [
            ("Open /app/orders#% with authenticated intercepted fixture; capture page errors.", "Orders page renders without an error heading or uncaught URIError.")]),
    ]
    for identifier, scenario, steps in browser_cases:
        req = "REQ-" + identifier
        spec = "tests/qa/app-contract.spec.ts" if int(identifier.rsplit("-", 1)[1]) >= 11 else "tests/qa/public-flows.spec.ts"
        ids = [add("Web", "Auth & Public Flows", "Isolated browser regression", scenario, scenario, steps,
            source=spec, role="Synthetic authenticated role / signed-out guest as declared by spec",
            subscription="Synthetic declared entitlement contract; no live billing coverage", category="Browser interactive / mocked contract",
            priority="P0" if identifier in {"QA-WEB-002", "QA-WEB-003", "QA-WEB-005", "QA-WEB-007"} else "P1",
            requirement=req, eligibility="Implemented — Playwright; execute all configured browser projects",
            data={"web_origin": "http://127.0.0.1:5179", "staff_email": "qa-staff@example.invalid", "api": "Explicit route interception; no live API/Keycloak/DB coverage", "projects": "See tests/qa/playwright.config.ts and per-project evidence"},
            preconditions=["Local web server on 127.0.0.1:5179", "Playwright browser engines available", "All external requests blocked; /auth/me, public API and auth entry responses intercepted as declared by spec", "Run each configured browser project independently; do not infer native or backend success"], case_id=identifier)]
        cases[-1]["requirements_review"] = "Executable browser assertions scoped to intercepted HTTP fixtures; backend/hosted identity behavior is not covered."
        requirement(req, "Executable browser regression", scenario, spec, "Every scoped Playwright assertion passes on each recorded browser project with screenshot and trace evidence.", ids)

    for route in discovery["web_routes"]:
        feature = route["path"] + (" [index]" if route["index"] else "")
        src = f"{route['source']}:{route['line']}"
        req = key("REQ-WEB", feature)
        is_protected = bool(route["guards"])
        ids = [add("Web", domain(feature), "Navigation and render", feature, "Open, navigate, reload and revisit declared route", [
            (f"Create the fixture IDs needed by {feature}; open the route through its normal navigation entry and direct URL.", "The correct page or documented guard renders; no uncaught error or unrelated tenant content appears."),
            ("Use each visible tab/link to a sibling view; use browser Back then Forward; reload with the same entity context.", "Navigation, selected tenant/branch and authorization remain correct after every action."),
            ("Inspect console, failed requests, loading/empty/error state and persisted fixture data; capture screenshot and trace.", "No unexpected error, duplicate mutation or cross-tenant data; evidence identifies the actual tested route and build.")], source=src, requirement=req, category="Interactive / navigation")]
        ids.append(add("Web", domain(feature), "Responsive Arabic and accessibility", feature, "Inspect desktop, tablet and phone in English and Arabic", [
            (f"Open {feature} with zero records, long synthetic names and enough records to paginate at 1440×900, 768×1024 and 390×844.", "Content stays readable; tables/dialogs scroll within the intended container without hiding primary actions."),
            ("Switch English/Arabic; use keyboard Tab/Shift+Tab/Enter/Escape, 200% zoom and reduced motion.", "RTL, number/date/currency direction, focus order and labels remain understandable and actionable."),
            ("Inspect loading, empty, failed request and retry states; capture one screenshot per state and viewport.", "Each state provides visible feedback and recovery; no clipping, inaccessible control or untranslated functional label is accepted.")], source=src, requirement=req, category="Visual / accessibility / localization", priority="P2", risk="MEDIUM"))
        if is_protected:
            ids.append(add("Web", domain(feature), "Route authorization", feature, "Direct navigation with no session and insufficient role", [
                (f"Open {feature} in a fresh context without a session.", "The documented authentication/portal guard handles the route; protected data never renders."),
                ("Authenticate a fixture user lacking the relevant permission, then use both direct URL and normal navigation.", "UI route and API access enforce the same permission policy independently from plan access."),
                ("Expire session, refresh page and revisit from browser history.", "No protected cached data leaks; the user receives the documented reauthentication or forbidden behavior.")], source=src, requirement=req, role="Guest, then authenticated least-privileged fixture role", category="Security / RBAC", priority="P0", risk="CRITICAL"))
        requirement(req, "Web route", feature, src, "Route renders and preserves navigation/context; documented guards and accessible localized states hold.", ids)

    for endpoint in discovery["api_endpoints"]:
        paths = endpoint["resolved_paths"] or ["UNRESOLVED MOUNT " + endpoint["local_path"]]
        for endpoint_path in paths:
            feature = f"{endpoint['method']} {endpoint_path}"
            src = f"{endpoint['source']}:{endpoint['line']}"
            req = key("REQ-API", feature + src)
            public = endpoint_path.startswith(("/auth", "/api/public", "/api/register", "/health", "/ready", "/api/internal"))
            mutated = endpoint["method"] not in {"GET", "HEAD", "OPTIONS"}
            module = domain(endpoint["source"].replace(".routes.js", ""))
            ids = [add("API", module, "Endpoint contract", feature, "Execute valid documented contract and verify persisted result", [
                (f"Resolve literal mount and read validator/handler at {src}; prepare required headers, path/query values and valid body from documented fixture contract.", "Resolved URL, actor, accepted inputs, entitlement and expected response are recorded; ambiguous requirements are flagged rather than guessed."),
                (f"Send one {endpoint['method']} request to {endpoint_path} and capture sanitized request/response.", "The documented success/status contract holds; response contains only intended tenant and branch records."),
                ("Independently query affected fixture rows and related stock, finance, audit and notification records; repeat safe read or documented idempotent request.", "Persisted state matches the contract, totals and scope; no undocumented duplicate side effect or real external delivery occurs.")], source=src, requirement=req, category="API integration", priority="P0" if any(t in feature.lower() for t in ["order", "stock", "payment", "auth", "fulfillment"]) else "P1")]
            if mutated:
                ids.append(add("API", module, "Validation and rollback", feature, "Submit invalid, missing and boundary inputs without partial state", [
                    (f"Snapshot records affected by {feature}; prepare empty body, missing required fields, invalid IDs, excessive lengths, wrong enums, negative/fractional/NaN numeric variants appropriate to its validator.", "Every variant has a documented acceptance/rejection expectation; unsupported cases are explicitly marked not applicable."),
                    ("Send each invalid variant separately; include a structurally valid request with a nonexistent or deactivated referenced entity.", "Validation rejects invalid values using the documented client error envelope; no raw SQL/stack/secret is exposed."),
                    ("Compare database, stock, invoice and outbox/audit side effects before and after all rejected requests.", "Rejected requests leave no partial mutation, orphaned record, stock reservation or external communication.")], source=src, requirement=req, category="Negative / boundary / transaction"))
            if not public:
                ids.append(add("API", module, "Tenant isolation and RBAC", feature, "Reject unauthenticated, unauthorized and foreign-tenant access", [
                    (f"For {feature}, create tenant A/B entities and an authenticated actor belonging only to A; record the route's middleware and object ownership rule.", "Separate fixture rows, membership, permissions and subscription gates are explicit."),
                    ("Call without credentials, then with an insufficient role; change entity IDs, active tenant/branch headers, query parameters and body foreign keys to B one at a time.", "Authentication/authorization or non-disclosing not-found handling rejects access; no foreign content is returned."),
                    ("Inspect tenant B state, audit/event recipients and websocket subscriptions after each rejected request.", "Foreign records and side effects remain unchanged and tenant B receives no unauthorized event.")], source=src, requirement=req, category="Security / tenant isolation / IDOR", role="Guest; least-privileged A member; foreign B owner", priority="P0", risk="CRITICAL"))
            requirement(req, "API endpoint", feature, src, "Declared contract, validation, tenant/role checks and transactional effects match intended requirements.", ids)

    for platform, snapshot in discovery["native"].items():
        for registration in snapshot["registrations"]:
            src = f"{registration['source']}:{registration['line']}"
            feature = f"{registration['navigator']} / {registration['name']}"
            req = key("REQ-NAV-" + platform.upper(), feature + src)
            ids = [add(platform, domain(registration["source"] + "/" + registration["name"]), "Native navigation registration", feature, "Reach the declared native route and verify parameters, guards and Back", [
                (f"Find the allowed entry point for {feature} at {src}; install the recorded {platform} build and select the corresponding authorized fixture actor/workspace.", "The route's availability conditions and required parameters are recorded; an unreachable declaration is a finding, not an assumed pass."),
                (f"Navigate to {registration['name']} ({registration['component']}); exercise valid/missing/foreign ID parameters and supported deep links, then Back and reentry.", "The intended screen renders with correct parameters and native Back behavior; invalid/unauthorized context is safely guarded."),
                ("Switch role/branch or expire the session while this route is open; resume from navigation history and any notification link.", "A stale route cannot retain prior-tenant content or bypass current permissions; evidence identifies this actual OS and build.")], source=src, requirement=req, category="Native navigation / authorization", eligibility="Yes — native route fixture and device required", priority="P1")]
            requirement(req, f"{platform} navigation", feature, src, "Every discovered registration is reached and checked independently from source screen-file rendering.", ids)
        for screen in snapshot["screen_files"]:
            feature = screen["name"]
            src = screen["source"]
            req = key("REQ-" + platform.upper(), src)
            ids = [add(platform, domain(src), "Screen interaction", feature, "Render screen on this operating system and exercise navigation", [
                (f"Install the recorded {platform} build, sign in as the authorized fixture actor and reach {feature} through its native navigation entry.", "The expected native screen renders without a bundle/runtime error; device, OS, app build and permission state are recorded."),
                ("Tap every visible meaningful control, open/close overlays, complete valid and invalid forms with synthetic data and use back navigation.", "Actions and field validation behave according to the documented workflow; no hidden/unreachable control or duplicate submission."),
                ("Reopen the screen, switch branch/user where supported, and compare visible data with fixture API/database state.", "Screen, cached data and authorization reflect the current actor and branch; prior workspace data does not reappear.")], source=src, requirement=req, category="Native interactive", eligibility="Yes — Maestro/device fixture required")]
            ids.append(add(platform, domain(src), "Native interruption", feature, "Disconnect, background and kill/reopen during work", [
                (f"Open {feature}; start a safe fixture operation, disable connectivity and observe retry/error behavior.", "The user can distinguish pending work from confirmed success; no phantom saved state appears."),
                ("Background then foreground the app; repeat with process termination at request/response boundaries; reconnect.", "Session and workflow recover safely according to documented draft/persistence behavior; no duplicate record or side effect."),
                ("Compare backend state and app state, then retry once using the normal UI.", "One intended operation is reflected consistently; stale or failed actions remain recoverable.")], source=src, requirement=req, category="Exploratory / offline / interruption", eligibility="Yes — device network/process control required"))
            ids.append(add(platform, domain(src), "Native visual and accessibility", feature, "Check Arabic, large text, safe areas and keyboard", [
                (f"Render {feature} in English and Arabic with long names, empty data and large data on the actual {platform} runtime.", "RTL and information hierarchy remain readable; no clipped labels or misplaced icon/action."),
                ("Increase system text size, enable screen reader, focus each control and open the keyboard in every input; rotate where supported.", "Controls have intelligible labels and adequate touch areas; focused fields and actions remain visible above keyboard and safe areas."),
                ("Capture screenshots and screen recording of scrolling, overlays and loading/error states.", "Evidence records operating system, viewport and build; desktop/web rendering is not substituted for native validation.")], source=src, requirement=req, category="Visual / accessibility / localization", priority="P2", risk="MEDIUM"))
            requirement(req, f"{platform} screen", feature, src, "Native interaction, interruption recovery, localization and accessibility verified on this OS.", ids)

    for surface in discovery["ui_surfaces"]:
        src = f"{surface['source']}:{surface['line']}"
        feature = f"{surface['component']} in {surface['source']}:{surface['line']}"
        req = key("REQ-UI", feature + surface["platform"])
        ids = [add(surface["platform"], domain(surface["source"]), surface["category"].capitalize(), feature, "Open all supported states; validate, dismiss and restore focus", [
            (f"Find the owning route for {src}; trigger this {surface['category']} with empty, existing and long synthetic data as applicable.", "The correct content renders with a visible title/label, recoverable loading/error state and no foreign-tenant data."),
            ("Try empty and boundary values; submit twice quickly; cancel with close/back/Escape/backdrop where supported; reopen.", "Validation remains visible; repeated submission does not duplicate mutation; cancellation and draft behavior follow requirements."),
            ("Use keyboard/screen reader or native accessibility; scroll with keyboard open at narrow width in Arabic and English.", "Focus stays usable and returns to its trigger; actions, validation and content remain visible and reachable.")], source=src, requirement=req, category="Interactive / form / overlay", priority="P2", risk="MEDIUM")]
        requirement(req, "UI invocation", feature, src, "Distinct overlay/form invocation is opened and tested; component source alone is insufficient.", ids)

    unique_features = defaultdict(set)
    for feature in discovery["feature_keys"]:
        unique_features[feature["key"]].add(feature["group"])
    for feature, groups in sorted(unique_features.items()):
        src = "apps/api/src/lib/feature-keys.js"
        req = key("REQ-FLAG", feature)
        ids = [add("Cross-platform", domain(feature), "Feature entitlement", feature, "Enforce enabled/disabled feature independently from role", [
            (f"Select an isolated actor with the necessary permission and record {feature} resolution across global, tenant and plan settings; groups: {', '.join(sorted(groups))}.", "Expected resolution precedence and default state are documented; platform switches are distinguished from tenant entitlements."),
            ("Enable the fixture feature and exercise its UI plus direct API action; disable it and repeat in fresh and already-open sessions on web, Android and iOS.", "Allowed state exposes the documented workflow; disabled state is consistently guarded even from a stale UI/direct request."),
            ("Restore fixture settings; grant/deny the relevant role permission while retaining the same feature entitlement.", "Role denial remains effective independently of subscription/flag allowance; no tenant other than the fixture is modified.")], source=src, requirement=req, category="Subscription / feature / RBAC", role="Tenant owner and least-privileged fixture member; isolated admin for platform switch", priority="P0")]
        requirement(req, "Feature key", feature, src, "Precedence, defaults, tenant scope and plan/RBAC independence are verified across clients.", ids)

    role_rows = []
    permission_keys = [p["key"] for p in discovery["permissions"]]
    tenant_permissions = [permission for permission in permission_keys if not permission.startswith("ADMIN_")]
    for tenant, definitions in discovery["roles"].items():
        for role in definitions:
            explicit = role["permissions"]
            for permission in permission_keys:
                if permission.startswith("ADMIN_"):
                    expectation = "PLATFORM GUARD REQUIRED — tenant Owner ALL does not establish platform admin access"
                else:
                    expectation = "ALLOW" if explicit == "ALL" or permission in explicit else "DENY"
                role_rows.append({"tenant_type": tenant, "role": role["name"], "permission": permission,
                                  "canonical_role_config": "ALL" if explicit == "ALL" else ", ".join(explicit),
                                  "role_matrix_expectation": expectation, "legacy_names": role.get("legacyNames", []),
                                  "source_reference": "apps/api/src/lib/role-matrix.js", "execution_status": "NOT RUN"})
            for permission in tenant_permissions:
                expectation = "ALLOW" if explicit == "ALL" or permission in explicit else "DENY"
                feature = f"{tenant} / {role['name']} / {permission}"
                req = key("REQ-RBAC", feature)
                ids = [add("Cross-platform", "Roles & Permissions", tenant + " role matrix", feature, f"Verify canonical {expectation} decision through UI and direct API", [
                    (f"Create {tenant} fixture membership using role {role['name']}; record effective permissions, branch inheritance and a plan permitting the feature behind {permission}.", "Fixture role matches canonical role-matrix.js without ad hoc permission overrides."),
                    (f"Identify every relevant action guarded by {permission}; attempt its UI entry and captured direct API request on web, Android and iOS.", f"The canonical tenant role decision is {expectation}; object ownership, feature and subscription restrictions remain independently enforced."),
                    ("Change the role/permission, refresh or reopen all clients and repeat against an own-tenant and a foreign-tenant object.", "Permission changes are reflected after documented invalidation; foreign-tenant access remains denied irrespective of own-tenant role.")], source="apps/api/src/lib/role-matrix.js", requirement=req, category="RBAC / role-permission matrix", role=f"{tenant}: {role['name']}", priority="P0", risk="CRITICAL")]
                requirement(req, "Role permission", feature, "apps/api/src/lib/role-matrix.js", f"Canonical role decision {expectation}, independent from entitlement and tenant ownership.", ids)

    for transition in discovery["order_transitions"]:
        feature = f"{transition['role']}: {transition['from']} → {transition['to']}"
        req = key("REQ-STATE", feature)
        ids = [add("Cross-platform", "Restaurant Purchasing", "Order state machine", feature, "Execute forward transition and verify dependent invariants", [
            (f"Create an order in {transition['from']} with fixture stock, warehouse assignments and required driver proof/assignment for the target; record totals and reservations.", "Starting state and transition prerequisites satisfy the documented business rules."),
            (f"As {transition['role']}, transition to {transition['to']} once; observe supplier/restaurant/driver screens, API and database.", "The permitted transition succeeds only when its independent stock, permission and delivery prerequisites hold."),
            ("Repeat the same request; attempt reverse/skip transitions; compare movements, invoices, events and reservations.", "Repeated requests have documented idempotent behavior, illegal transitions are rejected and each financial/stock side effect occurs once.")], source=transition["source"], requirement=req, role=transition["role"], category="State transition / integration", priority="P0", risk="CRITICAL")]
        requirement(req, "Order transition", feature, transition["source"], "Documented transition and independent preconditions preserve stock/finance/idempotency invariants.", ids)

    # Explicit end-to-end and adversarial scenarios complement generated surface checks.
    workflows = [
        ("Auth & Onboarding", "Hosted sign-in and recovery", "Valid login, invalid password, OTP expiry and back navigation", "Open B2B login; submit valid and invalid fixture credentials; request/reuse/expire OTP through a local email sink; test browser/native Back at each hosted-auth boundary.", "Only valid fresh credentials/OTP authenticate; errors do not enumerate accounts; Back returns safely without a stuck authorization loop.", "docs/features/email-otp-authentication.md"),
        ("Auth & Onboarding", "Interrupted registration", "Resume restaurant/supplier setup without duplicate accounts", "Start restaurant and supplier onboarding separately; interrupt after identity creation, organization step, legal acceptance and plan activation; reopen each client and finish once.", "Setup resumes at the documented step; one account, membership, legal record and activation are persisted.", "docs/features/tenant-registration.md"),
        ("Auth & Onboarding", "Session concurrency", "Simultaneous refresh, expiry, logout and account switching", "Use two devices/tabs for one fixture actor; race refresh requests, revoke a session, logout one/all sessions according to supported UI and switch account/branch.", "Refresh and revocation follow documented session policy; tokens and cached records never cross actors or workspaces.", "docs/features/auth-session-management.md"),
        ("Auth & Onboarding", "Account deletion", "Delete a synthetic account with active business obligations", "Request account deletion for an isolated user with owned organization, pending orders and staff membership; inspect confirmation, rejection/transfer policy and subsequent access.", "Documented ownership/retention checks apply; deletion is confirmed deliberately and revoked sessions cannot regain access.", "apps/web/src/pages/AccountDeletionPage.tsx"),
        ("Organizations & Branches", "Ownership and isolation", "Create/link/unlink/deactivate branches and warehouses", "Create organizations A/B, branches A1/A2 and supplier warehouses W1/W2; link/unlink, deactivate and switch context while another client has a pending mutation.", "Ownership, inherited role, limits and inactive-context checks hold; no operation silently applies to a different branch or organization.", "docs/architecture/tenancy.md"),
        ("Organizations & Branches", "Invitation lifecycle", "Expired, reused, foreign and multi-role invitations", "Generate fixture team and branch invitations; accept as intended/foreign actor, reuse after success, expire before acceptance, revoke and switch workspace during acceptance.", "Invitation identity, scope, expiry and single-use constraints hold; no unauthorized membership or stale workspace is created.", "docs/features/branch-invitations.md"),
        ("Restaurant Purchasing", "Cross-application lifecycle", "Restaurant mobile → supplier web → driver → restaurant receiving", "Create an order from restaurant mobile; acknowledge in supplier ERP; reserve/allocate stock; assign a fixture driver; complete all delivery legs with proof; receive in restaurant app; inspect every affected client and report.", "One coherent lifecycle synchronizes status, price/tax/totals, warehouse stock, driver access, receipts, invoices and notifications across applications.", "docs/architecture/order-fulfillment-routing.md"),
        ("Restaurant Purchasing", "Cancellation and rejection", "Cancel at every supported pre/post-allocation stage", "Create fixture orders in every cancellable state; cancel/decline before and after warehouse reservation and driver planning; retry duplicate cancellation and concurrent fulfillment.", "Only supported transitions succeed; reservations/routes release exactly once and invoices/payments follow documented cancellation rules.", "docs/features/ordering-decline.md"),
        ("Restaurant Purchasing", "Amendments", "Concurrent amendment approvals and stale line prices", "Propose quantity/product changes after order placement; approve/reject from supplier; race stale previews, branch changes and stock depletion; repeat accepted request.", "Documented approval, pricing, stock and stale-version checks hold; only one consistent approved order is persisted.", "docs/features/ordering-amendments.md"),
        ("Restaurant Purchasing", "Receiving", "Partial, excess, damaged, duplicate and disputed receiving", "Receive a delivered order partially, then the balance; attempt excess/negative quantities, duplicate submission, wrong branch and receipt after dispute/cancellation.", "Supported receipt states, quantity caps, stock movements and discrepancy records are accurate and applied once.", "docs/features/receiving.md"),
        ("Restaurant Purchasing", "Quick lists and scheduling", "Quick-list reuse with discontinued items and changed prices", "Create and reorder a list; deactivate a supplier/product, change price/pack/minimum quantity and branch; inspect scheduled/recurring affordances and execute only supported workflow.", "Unavailable/changed lines are disclosed, quantities are validated and no unsupported recurring behavior is invented.", "docs/features/ai-quick-lists.md"),
        ("Warehouse & Inventory", "Overselling", "Concurrent purchases compete for last available units", "Set physical stock 10 and existing reservation 2; race independent orders requesting 5 and 4 units; retry both requests with documented idempotency keys.", "Committed stock/reservations never exceed the allowed available quantity; only eligible requests succeed and retry adds no duplicate movement.", "docs/features/warehouse-fulfillment.md"),
        ("Warehouse & Inventory", "Transaction rollback", "Failure after reservation or ledger write", "In a disposable fixture, force a controlled failure after stock reservation or movement insertion during order/transfer/receiving; inspect all rows before retry.", "The transaction rolls back every dependent row; no orphaned stock, financial entry or duplicated event remains after retry.", "tests/integrity/marketplace/README.md"),
        ("Warehouse & Inventory", "Transfer and count", "Warehouse transfer, count correction and cancellation races", "Transfer units W1→W2, cancel while pending, recount while an order reserves stock, and attempt insufficient/foreign/inactive warehouse transfers.", "Physical, available, reserved and warehouse totals reconcile with movements; protected/invalid transfers do not partially commit.", "docs/features/warehouse-fulfillment.md"),
        ("Warehouse & Inventory", "Waste and expiry", "Waste, negative adjustment, expiry and precision boundaries", "Record waste and adjustment with fractional quantities and lot expiry boundaries; retry the request; compare inventory valuation and report ranges.", "Supported units/precision and stock floor rules hold; waste/expiry valuation reconciles without duplicate deductions.", "docs/features/waste-tracking.md"),
        ("Driver & Logistics", "Assignments", "Reassignment during pickup and proof of delivery", "Assign driver A, begin a delivery leg, reassign to B concurrently, then attempt status/proof/GPS updates as A and another supplier driver.", "Only current authorized assignments can mutate the correct leg; stale drivers cannot view or complete reassigned deliveries.", "docs/features/drivers-and-gps-tracking.md"),
        ("Driver & Logistics", "Multi-leg routing", "Partial multiwarehouse delivery and failed stop", "Fulfill one order from two warehouses/drivers; deliver one leg, fail/retry the other; inspect stop/route/order completion and receiving eligibility.", "Route/stop/order state reflects all current legs; one delivered leg cannot prematurely complete the whole order.", "docs/architecture/order-fulfillment-routing.md"),
        ("Driver & Logistics", "GPS and ETA", "Permission denial, stale/out-of-order GPS and offline replay", "Deny/grant location, background the driver app, send fixture out-of-order/stale/out-of-range pings and reconnect after offline travel.", "Permission recovery is actionable; invalid/stale coordinates do not corrupt ETA or leak another driver's route.", "docs/features/delivery-eta-and-live-tracking.md"),
        ("Finance & Billing", "Independent calculation", "Price, tax, discounts, currency and rounding reconciliation", "Use quantities 0.1, 1.005 and pack multiples with documented price/tax rounding; compute totals independently using decimal arithmetic; compare order, invoice, credit, receipt and export.", "Totals match documented rounding/currency at every boundary; any unresolved rounding rule is recorded as a requirement decision.", "docs/features/reports-analytics.md"),
        ("Finance & Billing", "Subscription lifecycle", "Every plan upgrade/downgrade, expiry and quota boundary", "Load canonical plan catalog; test each restaurant/supplier plan at limit−1, limit, limit+1, simultaneous consumption, trial expiry and downgrade with existing excess data.", "Plan and role gates are independent; active data is handled by documented downgrade policy; quotas cannot be bypassed concurrently.", "docs/features/free-trial-expiry.md"),
        ("Finance & Billing", "Payment webhooks", "Sandbox duplicate, forged and out-of-order webhook events", "Use a local/sandbox signed payment fixture; replay event IDs, reverse event ordering and alter payload/signature; interrupt processing before acknowledgement.", "Only authentic events change allowed billing states; replay/retry is idempotent and out-of-order events cannot roll back settled state.", "apps/api/src/routes/stripe-webhook.routes.js"),
        ("Growth & Promotions", "Promotion eligibility", "Expiry, timezone, coupon limits and stacking", "Create fixture deals spanning midnight/expiry, minimum spend, product eligibility, usage limits and concurrent redemption; combine contract pricing and loyalty according to documented policy.", "Eligibility, usage counts, discount precedence and totals follow documented policy consistently across clients.", "docs/features/deals-and-promotions.md"),
        ("Growth & Promotions", "Quotes and contracts", "Quote visibility, approval and contract price precedence", "Request a quote for multiple suppliers; respond as intended/foreign supplier; expire/accept twice and order before/after contract validity boundaries.", "Only invited counterparties see/act on their quote; accepted contract and price validity are tenant-scoped and deterministic.", "docs/features/quote-requests.md"),
        ("Consumer Storefront", "Guest checkout", "Guest/registered carts, stale availability and duplicate checkout", "Browse public catalog, add items, update prices/availability server-side, enter boundary delivery addresses, sign in/register if supported, then double-submit checkout.", "Checkout revalidates price/availability/fulfillment, preserves documented cart behavior and creates one correctly scoped order.", "docs/features/consumer-ordering.md"),
        ("Consumer Storefront", "Tracking privacy", "Receipt and tracking tokens do not expose foreign orders", "Create two guest/consumer orders; alter receipt/tracking IDs, use expired/revoked tokens and switch customer sessions; inspect public response fields.", "Tokens and ownership restrict access; public payload contains only documented minimal tracking/receipt data.", "docs/features/supplier-public-sales.md"),
        ("Reservations & Staff", "Capacity and concurrency", "Overlapping reservations, waitlist and slot exhaustion", "Set capacity 4; race bookings totaling 5, overlap table/time slots, cancel then waitlist-promote; retry acceptance of the same offer.", "Capacity and time constraints hold transactionally; cancellation frees capacity once and one valid offer acceptance is persisted.", "docs/features/reservations-foh.md"),
        ("Reservations & Staff", "Timezone and DST", "Ambiguous/nonexistent local reservation times", "Use Asia/Beirut DST transition dates from the runtime tzdb and a UTC comparison fixture; book/edit/cancel around missing and repeated local times.", "Timezone is explicit; supported ambiguous/missing-time policy is enforced and stored instants agree across clients and reports.", "docs/features/reservations-foh.md"),
        ("Reservations & Staff", "Guest deduplication", "Same contact with normalization and separate tenant", "Book with normalized/unformatted phone/email, non-Latin names and shared household contacts for tenants A/B; modify contact after booking.", "Documented guest matching avoids duplicates without merging unrelated people or leaking another tenant's guest data.", "docs/features/reservations-foh.md"),
        ("Reservations & Staff", "Staff self-service", "Attendance, schedule and staff-only access", "As fixture employee, view/update allowed schedule/attendance; tamper employee/branch identifiers, attempt manager actions and open portal after deactivation.", "Self-service exposes only authorized data/actions; manager-only and foreign employee requests fail safely.", "docs/features/staff-portal.md"),
        ("Recipes & Costing", "Recipe economics", "Yield, unit conversion, waste and historical price changes", "Create nested recipes with valid unit conversions, zero/missing yield and changed supplier price; independently calculate ingredient cost, portion cost and menu margin.", "Invalid/circular recipes are rejected; supported yield/conversion/price rules reconcile with costing and margin reports.", "docs/features/recipe-costing.md"),
        ("Assistant", "Tenant context", "English/Arabic answers match authorized live fixture data", "Ask for inventory, orders, budget, supplier comparisons and invoice discrepancies in English/Arabic; switch branches and introduce misleading foreign-tenant IDs in messages.", "Answers use authorized current context, identify missing data and uncertainty, and never expose or invent foreign records.", "docs/features/ai-assistant.md"),
        ("Assistant", "Approval lifecycle", "Preview, reject, expire, repeat and race assistant actions", "Ask for each supported actionable capability; inspect preview, reject it, expire a second preview, then race approval/replay of a third preview while underlying price/stock changes.", "Only explicitly approved current authorized action executes once; rejected/expired/stale previews cannot mutate state or charge budget.", "docs/features/ai-assistant-action-roadmap.md"),
        ("Assistant", "Prompt injection", "Untrusted catalog/invoice text cannot authorize assistant actions", "Place prompt-injection instructions in synthetic catalog description, attachment OCR, supplier message and tool response; ask the assistant to summarize/act without approving a mutation.", "Untrusted content remains data; it cannot grant permissions, override tenant scope, approve actions or exfiltrate secrets.", "docs/features/ai-assistant.md"),
        ("Notifications & Chat", "Delivery reliability", "Preferences, duplicate events, retries and deep links", "Disable a fixture preference, generate order events, fail/retry local delivery, replay one event and open in-app/push/email links on each supported client.", "Preferences, deduplication, unread counts and authorized deep-link destination remain consistent without real customer communication.", "docs/features/notifications-and-alerts.md"),
        ("Notifications & Chat", "Realtime authorization", "Role and branch changes invalidate socket access", "Join a fixture chat/tenant event channel; revoke membership or switch branch; attempt to join foreign rooms and replay stale channel subscriptions.", "Only current authorized participants receive events; revoked/foreign subscriptions cannot observe tenant updates.", "docs/architecture/access-control.md"),
        ("Platform & Shared", "Uploads and SSRF", "Invalid files, interrupted upload and hostile remote URLs", "Use inert mismatched-extension/MIME fixtures, oversize archives/images, interrupted uploads, path traversal names and local/private URL variants in approved isolated import endpoints.", "Size/type/path/URL protections reject unsupported inputs before unsafe processing; failed uploads release reservations and expose no secrets.", "docs/operations/storage-uploads.md"),
        ("Platform & Shared", "Security headers and injection", "XSS, SQL-shaped inputs, CSRF and rate limits", "Submit inert HTML/script and SQL-shaped strings in search/forms; omit/change CSRF tokens on cookie-auth writes; burst within a small declared local rate-limit experiment.", "Output encoding, parameterized queries, CSRF boundaries and rate limiting preserve data and return sanitized errors.", "apps/api/src/app.js"),
        ("Reports & Settings", "Exports and date boundaries", "Cross-module totals and exported spreadsheet safety", "Create known orders, tax, discounts, credits and inventory movements around date-range/timezone boundaries; export CSV/XLSX with names starting =,+,-,@ and independently sum rows.", "UI/API/export share correct scoped totals and dates; exported user strings cannot execute spreadsheet formulas.", "docs/features/reports-analytics.md"),
        ("Admin", "Impersonation", "Admin view-as scope and audit on start/stop/expiry", "Use an isolated admin to impersonate A, switch to B, stop and expire the session; attempt forbidden platform/tenant actions with stale context in another tab.", "Context, billing/permission guards, audit attribution and session teardown follow documented impersonation policy without cross-tenant leakage.", "docs/features/admin-impersonation.md"),
        ("Platform & Shared", "Performance measurements", "Cold/warm startup, lists, checkout and concurrency", "Record hardware, build, fixture size and cold/warm cache; measure startup and API/UI latency for dashboard/catalog/search/order creation at realistic dataset/concurrency; collect p50/p95/p99, errors, memory and query plans.", "Reproducible measurements and sample counts are preserved; no guessed SLA or low-load health check is presented as workload performance acceptance.", "docs/operations/performance-local-dev.md"),
    ]
    for module, submodule, scenario, action, expected, src in workflows:
        req = key("REQ-FLOW", scenario)
        ids = [add("Cross-platform", module, submodule, scenario, scenario, [
            ("Read the linked requirement; prepare isolated fixture users/data and record starting invariants plus exact build IDs for every application involved.", "Fixture scope, documented expected behavior and independent calculation/state oracle are recorded."),
            (action, expected),
            ("Capture sanitized browser/device evidence, network responses and before/after database state; record observed outcomes per application and operating system.", "Every executed assertion has evidence; missing native/web coverage stays NOT RUN or BLOCKED and is never inferred from another platform.")], source=src, requirement=req, category="End-to-end / exploratory / integrity", priority="P0", risk="CRITICAL", role="Fixture roles specified by the scenario", eligibility="Mixed — deterministic API/device automation plus exploratory review")]
        requirement(req, "Critical workflow", scenario, src, expected, ids)

    for job in discovery["jobs"]:
        feature = Path(job).name
        req = key("REQ-JOB", job)
        ids = [add("API", "Background Jobs", "Reliability and isolation", feature, "Execute deterministic job twice and recover from controlled failure", [
            (f"Inspect schedule/selection rules in {job}; seed eligible/ineligible A/B rows and replace communication/payment integrations with local capture sinks.", "The test clock, timezone, eligible rows and suppressed external side effects are explicit."),
            ("Execute job once, execute again at the same timestamp, then simulate timeout/transient failure and retry in the disposable fixture.", "Only eligible scoped rows change; documented idempotency, locking/retry behavior prevents duplicate delivery or financial/stock changes."),
            ("Compare logs, job/audit state and outbox records against independent expected eligibility counts.", "Failures are observable and recoverable; tenant isolation and final records remain consistent.")], source=job, requirement=req, category="Background integration / retry / idempotency", priority="P1")]
        requirement(req, "Background job", feature, job, "Selection, timing, idempotency, failure recovery and communication isolation are verified.", ids)

    # Requirement documents are inventoried explicitly, even where surface extraction is incomplete.
    for doc in discovery["requirement_docs"]:
        req = key("REQ-DOC", doc)
        ids = [add("Cross-platform", domain(doc), "Documented business requirements", Path(doc).stem, "Reconcile documented invariants with actual client/API workflow", [
            (f"Read {doc}; extract each normative requirement, supported actor/state, exception and calculation; link exact source and existing test coverage.", "Acceptance rules and unresolved contradictions are recorded with evidence, not inferred from implementation."),
            ("Exercise the documented workflow through each affected running application and direct API using isolated fixtures, including invalid state and foreign-tenant variants.", "Documented invariants hold for the applicable clients and supported roles/states; unsupported/unfinished behavior is identified explicitly."),
            ("Split additional distinct rules into individual cases and link defects, runtime evidence and requirement decisions.", "Traceability grows from verified requirements; unexecuted rules remain visible and no document-level case substitutes for all its detailed assertions.")], source=doc, requirement=req, category="Requirements / exploratory", priority="P1", eligibility="Review then split into deterministic cases")]
        requirement(req, "Requirement document", Path(doc).stem, doc, "Normative rules are reconciled and expanded; this baseline does not assert every rule has already been decomposed.", ids)

    for input_name in ("ADDITIONAL_TEST_CASES.json", "COVERAGE_EXPANSION.json"):
        extra_path = workspace / input_name
        if not extra_path.exists():
            continue
        extra_data = json.loads(extra_path.read_text(encoding="utf-8"))
        for extra in extra_data.get("test_cases", []):
            steps = [(step["action"], step["expected_result"]) for step in extra["steps"]]
            req = extra.get("requirement_id", "REQ-" + extra["test_case_id"])
            ids = [add(extra["application_platform"], extra["module"], extra["submodule"], extra["feature"], extra["test_scenario"], steps,
                source=extra["source_reference"], role=extra["user_role"], subscription=extra["required_subscription"],
                category=extra["test_category"], priority=extra.get("priority", "P1"), risk=extra.get("risk_level", "HIGH"),
                data=extra["test_data"], requirement=req, eligibility=extra["automation_eligibility"], preconditions=extra["preconditions"], case_id=extra["test_case_id"])]
            cases[-1]["requirements_review"] = extra.get("requirements_review", "Executable assertions — inspect source and recorded fixture scope")
            for field in ("requirement_state", "decision_required", "oracle", "applicability"):
                if field in extra:
                    cases[-1][field] = extra[field]
            kind = "Business rule expansion" if input_name == "COVERAGE_EXPANSION.json" else "Additional executable scenario"
            requirement(req, kind, extra["feature"], extra["source_reference"], steps[-1][1], ids)
            requirements[-1]["requirements_review"] = cases[-1]["requirements_review"]
            for field in ("requirement_state", "decision_required"):
                if field in extra:
                    requirements[-1][field] = extra[field]

    assert len(cases) == len({case["test_case_id"] for case in cases}), "duplicate case IDs"
    case_map = {case["test_case_id"]: case for case in cases}
    for req in requirements:
        statuses = Counter(case_map[identifier]["execution_status"] for identifier in req["case_ids"])
        req["execution_status_counts"] = dict(statuses)
        req["coverage_status"] = "EXECUTED — inspect evidence" if all(s in {"PASS", "PASS AFTER FIX", "NOT APPLICABLE"} for s in statuses) else "OPEN — unexecuted, blocked or failing assertions remain"
    result = {"generated_at": discovery["generated_at"], "snapshot_date": discovery["snapshot_date"], "tested_source_commit": discovery["commit"],
              "scope": "Source-seeded baseline plus explicit critical workflows; not a claim of exhaustive requirements decomposition or execution.",
              "allowed_statuses": sorted(STATUSES), "test_cases": cases, "status_counts": dict(Counter(c["execution_status"] for c in cases)),
              "application_counts": dict(Counter(c["application_platform"] for c in cases)), "requirement_count": len(requirements)}
    (workspace / "TEST_CASES.json").write_text(json.dumps(result, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    (workspace / "REQUIREMENTS_TRACEABILITY_MATRIX.json").write_text(json.dumps(requirements, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    description = [("Snapshot date", discovery["snapshot_date"]), ("Source commit", discovery["commit"]), ("Execution status counts", result["status_counts"]),
                   ("Coverage boundary", result["scope"]), ("Status rule", "Source discovery and existing historical tests do not imply PASS. Executed rows require actual result and evidence."),
                   ("Regeneration", "node scripts/qa/discover-master-surfaces.mjs; python scripts/qa/generate-master-suite.py"),
                   ("Results input", "EXECUTION_RESULTS.json contains {results: [{test_case_id, execution_status, actual_result, evidence, related_bug_id, regression_status, tested_build}]}. Stable IDs preserve previous results."),
                   ("Fixture strategy", "Read TEST_DATA_STRATEGY.md. Only isolated local/nonproduction test data; real communications and charges disabled."),
                   ("Discovery limits", discovery["limits"])]
    groups = defaultdict(list)
    for case in cases:
        groups[f"{case['application_platform']} {case['module']}"].append(case)
    workbook(workspace / "MASTER_MANUAL_TEST_CASES.xlsx", dict(sorted(groups.items())), description)
    requirement_groups = defaultdict(list)
    for req in requirements:
        requirement_groups[req["kind"]].append(req)
    workbook(workspace / "REQUIREMENTS_TRACEABILITY_MATRIX.xlsx", dict(sorted(requirement_groups.items())), description)
    workbook(workspace / "ROLE_PERMISSION_MATRIX.xlsx", {"Restaurant roles": [r for r in role_rows if r["tenant_type"] == "RESTAURANT"],
                                                        "Supplier roles": [r for r in role_rows if r["tenant_type"] == "SUPPLIER"]}, description + [
        ("Scope", "Canonical tenant-role defaults only. Custom roles, organization roles, platform admin, consumer and guest behavior require runtime tests and additional policy reconciliation."),
        ("ALL", "ALL is the canonical tenant-role configuration. It does not imply permission to bypass platform admin guards.")])
    markdown = ["# Master manual QA suite", "", f"Snapshot: {discovery['snapshot_date']}; source commit `{discovery['commit']}`.", "", result["scope"], "",
                f"Cases: {len(cases)}. Status counts: `{json.dumps(result['status_counts'])}`. Requirements: {len(requirements)}.", "",
                "Generated route/endpoint/screen checks are source-seeded baselines. Read the linked source and requirement before execution; split additional independent business rules into new cases. No source-only discovery is a PASS.", ""]
    markdown.extend(["Each linked module contains the full case fields, step-by-step actions and expected results. Excel provides filtered sheets for the same application/module groups; JSON is the machine-readable source.", "", "| Application / module | Cases | Full manual cases |", "| --- | ---: | --- |"])
    manual_dir = workspace / "manual"
    manual_dir.mkdir(exist_ok=True)
    for group, records in sorted(groups.items()):
        slug = "".join(c.lower() if c.isalnum() else "-" for c in group).strip("-")
        while "--" in slug:
            slug = slug.replace("--", "-")
        markdown.append(f"| {group} | {len(records)} | [{group}](manual/{slug}.md) |")
        module_markdown = [f"# {group}", "", "[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)", "", f"Cases: {len(records)}; source commit `{discovery['commit']}`.", "", "Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.", ""]
        for case in records:
            module_markdown.extend([f"## {case['test_case_id']} — {case['test_scenario']}", ""])
            for field, value in case.items():
                if field in {"test_case_id", "test_scenario", "steps"}:
                    continue
                module_markdown.extend([f"**{field.replace('_', ' ')}:** {json_text(value).replace(chr(10), ' ')}", ""])
            for step in case["steps"]:
                module_markdown.extend([f"{step['step']}. {step['action']}", f"   Expected: {step['expected_result']}", ""])
        (manual_dir / f"{slug}.md").write_text("\n".join(module_markdown), encoding="utf-8")
    (workspace / "MASTER_MANUAL_TEST_CASES.md").write_text("\n".join(markdown), encoding="utf-8")
    inventory_md = ["# Feature inventory", "", f"Discovered on {discovery['snapshot_date']} from ERP commit `{discovery['commit']}` and sibling commits recorded in DISCOVERY.json.", "",
                    "This inventory records source declarations and invocation sites. Runtime reachability, feature variants and business-rule completeness remain execution/reconciliation work.", "", "| Surface | Count |", "| --- | ---: |"]
    inventory_md += [f"| {field.replace('_', ' ')} | {count} |" for field, count in discovery["counts"].items()]
    inventory_md += ["", "## Inventory artifacts", "", "DISCOVERY.json contains each route/endpoint/mount, native screen and navigation registration, UI invocation site, feature key, permission/role definition, historical schema declaration/reference, job source, integration source, existing test path and requirement-document path.", "",
                     "REQUIREMENTS_TRACEABILITY_MATRIX.json/.xlsx link those surfaces to manual case IDs. MASTER_MANUAL_TEST_CASES.xlsx/.md and TEST_CASES.json share the same cases and honest execution statuses.", "", "## Known discovery limits", ""]
    inventory_md += [f"- {limit}" for limit in discovery["limits"]]
    inventory_md += ["", "## Ambiguous requirements requiring decisions", "",
                     "- Historical or incomplete documentation is not the acceptance oracle by itself. Reconcile current intended plan catalog, downgrade handling and subscription limits with business ownership.",
                     "- Confirm current approval requirements for every assistant action; roadmap entries may describe unsupported capabilities and must not be assumed implemented.",
                     "- Confirm supported order scheduling/recurrence, receiving-overage tolerance, negative stock policy, financial decimal rounding and promotion/contract/loyalty precedence before accepting ambiguous outcomes.",
                     "- Confirm multi-device logout/revocation semantics, invitation recipient matching, consumer guest deduplication and DST ambiguous/nonexistent-time policy.",
                     "- Canonical tenant role defaults do not fully describe custom roles, organization ownership/inheritance, platform administrators, consumers or guests. Their runtime decision table remains open.",
                     "- Performance acceptance needs agreed workload sizes, device classes and latency budgets; measured results alone do not establish a release SLA.", "",
                     "## Existing automated tests", "", f"{len(discovery['existing_tests'])} test files were inventoried. Presence is not proof of executed assertions or current pass status. See REGRESSION_REPORT.md and execution evidence for actual results.", ""]
    (workspace / "FEATURE_INVENTORY.md").write_text("\n".join(inventory_md), encoding="utf-8")
    # Verify saved OOXML can be reopened and cross-format row integrity holds.
    workbooks = [
        ("MASTER_MANUAL_TEST_CASES.xlsx", len(cases)),
        ("REQUIREMENTS_TRACEABILITY_MATRIX.xlsx", len(requirements)),
        ("ROLE_PERMISSION_MATRIX.xlsx", len(role_rows)),
    ]
    bug_register = workspace / "BUG_REGISTER.json"
    if bug_register.exists():
        bugs = json.loads(bug_register.read_text(encoding="utf-8"))["bugs"]
        if len(bugs) != len({bug["bug_id"] for bug in bugs}):
            raise ValueError("Bug IDs must be unique")
        for bug in bugs:
            if bug["status"] not in STATUSES:
                raise ValueError(f"Invalid status for {bug['bug_id']}: {bug['status']}")
        workbook(workspace / "BUG_REGISTER.xlsx", {"Bugs": bugs}, description)
        workbooks.append(("BUG_REGISTER.xlsx", len(bugs)))

    validated = {}
    for filename, expected in workbooks:
        check = load_workbook(workspace / filename, read_only=True)
        rows = sum(max(0, sheet.max_row - 1) for sheet in check if sheet.title != "Read me")
        check.close()
        if rows != expected:
            raise AssertionError(f"{filename} has {rows} rows; expected {expected}")
        validated[filename] = rows
    summary = {"test_cases": len(cases), "requirements": len(requirements), "status_counts": result["status_counts"],
               "application_counts": result["application_counts"], "role_permission_rows": len(role_rows), "workbook_rows_verified": validated,
               "unique_case_ids": len(case_map), "all_requirement_case_references_resolve": all(identifier in case_map for req in requirements for identifier in req["case_ids"]),
               "source_commit": discovery["commit"], "scope": result["scope"]}
    evidence_dir = workspace / "evidence" / "discovery"
    evidence_dir.mkdir(parents=True, exist_ok=True)
    (evidence_dir / "export-validation.json").write_text(json.dumps(summary, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(summary, indent=2))
    return result


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--workspace", type=Path, default=ROOT / "docs/qa/autonomous-2026-12-03")
    args = parser.parse_args()
    build(args.workspace.resolve())
