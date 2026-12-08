"""Upsert QA outcomes by stable ID into the active workspace JSON ledgers.

    python scripts/qa/record-qa-outcomes.py <payload.json> [--workspace docs/qa/autonomous-2026-12-03]

payload.json: {"bugs": [...], "results": [...], "cases": [...]}
  bugs    -> BUG_REGISTER.json            keyed by bug_id
  results -> EXECUTION_RESULTS.json       keyed by test_case_id
  cases   -> ADDITIONAL_TEST_CASES.json   keyed by test_case_id
Existing records with the same ID are replaced in place; new ones are appended.
Run generate-master-suite.py afterwards to refresh the workbooks.
"""
import argparse
import json
from pathlib import Path

TARGETS = {
    "bugs": ("BUG_REGISTER.json", "bugs", "bug_id"),
    "results": ("EXECUTION_RESULTS.json", "results", "test_case_id"),
    "cases": ("ADDITIONAL_TEST_CASES.json", "test_cases", "test_case_id"),
}


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("payload")
    parser.add_argument("--workspace", default="docs/qa/autonomous-2026-12-03")
    args = parser.parse_args()
    payload = json.loads(Path(args.payload).read_text(encoding="utf-8"))
    workspace = Path(args.workspace)
    for key, (filename, list_key, id_key) in TARGETS.items():
        records = payload.get(key) or []
        if not records:
            continue
        path = workspace / filename
        doc = json.loads(path.read_text(encoding="utf-8"))
        items = doc[list_key]
        index = {item[id_key]: i for i, item in enumerate(items)}
        for record in records:
            if record.get(id_key) in index:
                items[index[record[id_key]]] = record
            else:
                index[record[id_key]] = len(items)
                items.append(record)
        path.write_text(json.dumps(doc, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"{filename}: {len(records)} upserted, {len(items)} total")


if __name__ == "__main__":
    main()
