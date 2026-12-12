# FOPOS Release Closure — 2026.2

**Branch:** `release/fopos-release-closure-2026-12`  
**Target:** `main`  
**Status:** Draft PR / controlled acceptance  
**Prepared:** 12 December 2026

## 1. Purpose

Close the 2026.2 release bookkeeping gap, preserve reproducible CI evidence, and make the remaining teacher-facing product checks explicit. This closure does not introduce new product features and does not authorize an automatic merge.

## 2. Accepted starting point

| Evidence | Accepted value |
|---|---|
| Main commit used as closure base | `9c04b42181bc698fa15c3043dffe9366037dde3d` |
| Cloudflare Workers version observed live | `e2d7f741-e4dc-44eb-90d6-cc3a828663d9` |
| Live application URL | `https://foposophos.com` |
| Dataset | `2026.1` |
| Contract test baseline | 1,101 |
| Integrated workflow baseline | 60 |
| Full-suite tests in latest accepted CI run | 1,241 |

The accepted commit and Workers version above are a dated snapshot, not a promise that future deployments retain the same identifiers. The deployment workflow summary remains the source of truth for the current live Workers version.

## 3. Existing GitHub evidence on the accepted main commit

The following checks were completed for commit `9c04b42181bc698fa15c3043dffe9366037dde3d`:

- CI run: [49023491951](https://github.com/aytigin-netizen/FOPOS/actions/runs/49023491951) — success.
- Contract tests: 1,101 passed, 0 failed.
- Full test suite after build: 1,241 passed, 0 failed.
- Type check: success.
- Lint: success.
- Build and hosting artifact validation: success.
- Cloudflare deployment run: [49023491891](https://github.com/aytigin-netizen/FOPOS/actions/runs/49023491891) — success.
- Deployed Workers version: `e2d7f741-e4dc-44eb-90d6-cc3a828663d9`.
- Deployment workflow confirmed the deployed version was live and ran live asset/marker verification successfully.
- The live verifier downloaded 59 JavaScript chunks and one stylesheet; no inaccessible asset candidates were reported.

These are historical run records attached to the accepted starting commit. The release-closure branch must pass its own CI before review.

## 4. Closure changes in this PR

1. Refresh `config/release-baseline-2026.2.json` with the accepted main commit and live Workers version.
2. Update `tests/release-baseline-2026.2.test.mjs` so the accepted identifiers are asserted rather than stale values.
3. Extend live deployment verification with a content-specific approval marker for `FEL.10.3.1`. The verifier now requires the outcome code, teacher approval name, and approval date to occur in the same deployed JavaScript chunk.
4. Add a regression test that ensures this outcome-specific approval marker is backed by a real source record.
5. Record the evidence and remaining manual acceptance work in this document.

The outcome-specific marker is separate from the general date-unique approval marker list. This preserves the existing rule that a calendar date is not duplicated there while still proving the specific `FEL.10.3.1` approval reached the deployed bundle.

## 5. Automated acceptance gates

The branch is acceptable only if all of the following pass on the PR commit:

- `npm run test:contracts`
- `npm run typecheck`
- `npm run lint`
- `npm run build`
- `node --experimental-strip-types --test tests/*.test.mjs`
- The live deployment marker tests, including the new `FEL.10.3.1` approval-record test.

After merge to `main`, the deployment workflow must publish a new Workers version and pass both deployed-version confirmation and live marker verification. The new live verifier output must explicitly show the `#333 FEL.10.3.1` approval record.

## 6. Teacher-facing product acceptance — still requires manual execution

Automated tests do not prove that a teacher can complete the workflows comfortably in a real browser. Review the following against the deployed application before marking the release fully accepted.

| Scenario | Acceptance check | Status |
|---|---|---|
| Philosophy lesson planning | Create and inspect a 10th- and 11th-grade lesson plan; verify unit/outcome alignment | Pending manual check |
| Annual plan | Inspect 2026–2027 plan structure, 68 canonical weeks and school-based planning | Pending manual check |
| Department minutes | Generate and inspect a complete DOCX | Pending manual check |
| Standard exam | Generate, preview and export a standard exam and answer key | Pending manual check |
| BEP exam | Generate and inspect adapted student and teacher copies | Pending manual check |
| Exam analysis | Complete an analysis workflow and inspect its output | Pending manual check |
| Psychology | Open the branch, select its curriculum context and complete a representative lesson workflow | Pending manual check |
| Logic | Open the branch, select its curriculum context and complete a representative lesson workflow | Pending manual check |
| Thought Experiments Lab | Search/filter the 16 records, open a record and use presentation mode | Pending manual check |
| Homework tracking | Check teacher entry, roster boundary and representative assignment workflow | Pending manual check |
| Export usability | Open generated DOCX/PDF outputs in a standard viewer and inspect Turkish characters, page breaks and tables | Pending manual check |
| Responsive/accessibility | Check keyboard navigation, visible focus, labels, contrast and narrow-screen behavior | Pending manual check |

No manual browser acceptance is claimed by this document. Record defects with a reproducible scenario and fix them in this PR only if they are release-blocking and narrowly scoped; otherwise create a separately prioritized follow-up issue.

## 7. Merge policy

- Keep the PR in draft until its own CI is green and the diff has been reviewed.
- Do not merge solely because the historical main-branch runs were green.
- Do not change curriculum data, teacher approval dates, or product behavior as part of bookkeeping.
- Do not deploy from this branch. Deployment remains the normal `main` push workflow.
- Merge only after the new live approval check is present in the PR code and the remaining manual acceptance items have either been completed or explicitly accepted as tracked follow-up work.

## 8. Follow-up backlog

- Complete the manual product acceptance matrix.
- Reconcile the Düşünce Deneyleri Laboratuvarı design note with the implemented 16-record catalog.
- Evaluate teacher favorites/custom experiment persistence as a separate D1 design and migration.
- Keep live-class/QR/student-response collection out of scope until its privacy and security design is separately approved.
