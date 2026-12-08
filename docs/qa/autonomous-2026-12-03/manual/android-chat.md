# Android Chat

[Master manual suite](../MASTER_MANUAL_TEST_CASES.md)

Cases: 1; source commit `9db9e6ebece573cf87d2202c069556fc6bcf391b`.

Source-seeded baseline; every execution status is recorded per case. An unexecuted case is never PASS.

## QA-NAT-CHAT-ATT-001 — Restaurant opens supplier chat from an order, attaches a PDF from Downloads, sends with text

**module:** Chat

**submodule:** Attachments

**feature:** Send a PDF or image attachment

**application platform:** Android

**user role:** Restaurant Owner

**required subscription:** Fixture plans

**preconditions:** [   "PDF pushed to /sdcard/Download" ]

**test data:** {   "run_id": "qa-20261203-<unique-suffix>",   "tenant_a": "isolated owner fixture",   "tenant_b": "isolated foreign tenant with deliberately different records",   "communications": "disabled or captured in local sink" }

**expected result:** Message shows the attachment as Sent; message_attachment row stored

**actual result:** Before: the upload PUT had no bearer and the API answered 401 (probe). After: PDF sent in supplier chat on Android, upload session completed, message_attachment stored.

**priority:** P2

**risk level:** HIGH

**test category:** Functional

**execution status:** PASS AFTER FIX

**evidence:** [   "evidence/native/android-2026-12-08-summary.json",   "evidence/native/android-restaurant-2026-12-08/" ]

**related bug id:** QA-AND-BUG-002

**automation eligibility:** Partial

**regression status:** PASS

**requirement id:** REQ-QA-NAT-CHAT-ATT-001

**source reference:** supplify-mobile src/services/attachmentUpload.ts

**requirements review:** Executable assertions — inspect source and recorded fixture scope

**tested build:** Android d5a50bc + working tree

1. Contact supplier, Add an attachment, Attach image or PDF, pick qa-attachment.pdf, Send
   Expected: Message shows the attachment as Sent; message_attachment row stored
