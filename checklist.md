# SyncClear Feature Checklist

## Done

- [x] Authentication for student, representative, executive, and admin-style roles.
- [x] Executive dashboard with live section, member, collection, pending review, and requirement progress metrics.
- [x] Executive pages for sections, students, requirements, payments, fines, accomplishments, and settings.
- [x] Executive can create upload requirements.
- [x] Executive can create payment and fine tasks.
- [x] Executive can create students, representatives, and executives.
- [x] Executive can elevate an existing user to representative or executive.
- [x] Representatives remain section members and still appear in their own section.
- [x] Students, representatives, and executives can be assigned requirements and money tasks.
- [x] Students can upload files for upload-only requirements.
- [x] Representatives can verify or reject requirement uploads for their section.
- [x] Representatives can mark payment/fine tasks paid or unpaid for their section.
- [x] Clearance is calculated from task state:
  - all upload requirements must be `verified`
  - all payment/fine tasks must be `paid`
  - unpaid money tasks produce `has_fines`
  - incomplete upload requirements produce `pending`
- [x] Seed SQL creates 8 sections, 8 representatives, 40 students, sample tasks, assignments, and clearance statuses.
- [x] Runtime schema bootstrap handles older database shapes.

## Missing Or Needs Work

- [ ] Apply the new `sqlset.sql` seed to a fresh database when destructive reset is acceptable.
- [x] Add a real student settings/profile page instead of the placeholder sidebar link.
- [x] Add representative dashboard landing page instead of sending representatives directly into section detail.
- [x] Replace legacy org fee/org shirt/document status controls with task-based status summaries and action links.
- [x] Remove or archive legacy student document upload endpoint if task uploads fully replace it.
- [x] Add filtering/search on executive tables:
  - section
  - role
  - payment status
  - requirement status
  - due date
- [x] Add edit/delete flows for requirements, payments, fines, sections, and users.
- [x] Add confirmation prompts before destructive or high-impact actions.
- [x] Add audit trail for representative verification and payment changes.
- [x] Add per-section assignment controls so executives can assign a task to selected sections instead of every member.
- [x] Add file cleanup/replacement policy for re-uploaded requirement files.
- [x] Add upload preview or download metadata for representatives.
- [x] Add validation for duplicate student IDs and clearer user-facing errors.
- [x] Add pagination for large student/payment/requirement tables.
- [x] Add database migrations instead of relying only on runtime schema repair.
- [ ] Add automated tests for clearance calculation, role elevation, task assignment, and payment review.
  - [x] Clearance calculation tests.
  - [x] Task section assignment input tests.
  - [ ] Role elevation tests.
  - [ ] Payment review tests.

## Next Implementation Order

1. Add role elevation and payment review tests.
2. Expand pagination to representative review/payment pages if section task volume grows.
3. Move remaining runtime schema repair cases into incremental migrations.

## Known Accounts From Seed SQL

- Executive: `executive@syncclear.local` / `executive123`
- Admin: `admin@syncclear.com` / `password123`
- Representatives: `rep1@syncclear.com` through `rep8@syncclear.com` / `password123`
- Students: `student1@syncclear.com` through `student40@syncclear.com` / `password123`
