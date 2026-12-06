# Compliance

coverage.json indexes the 26 canonical sections and points to applicable verification types. It is section-level traceability, not a claim every normative clause is automatically tested. Review each applicable clause in full; record granular evidence with section/paragraph reference and applicability reason. Automated validation covers exact token extraction, contrast, generated output and structural integrity; interaction and human visual/platform reviews are distinct.

Use PASS only for observed evidence, FAIL for observed defects, NOT_TESTED for missing environment/evidence, NA only with reason. No weighted score can override §22 P0/P1 gates. Report required evidence not tested as blocking a full compliance claim. Use templates/QUALITY_REPORT.md.

Use source-index.json for detailed canonical text blocks and line ranges. These IDs identify the exact revision, not immutable semantic rule IDs across future versions. Verify each block for applicability, and map actual normative clauses to evidence; tables, prose and examples may require human review.
