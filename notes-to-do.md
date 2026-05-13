# Notes To-Do

## Bugs

### Critical Bugs
- **[assignment-service.js, line 15](src/services/assignment-service.js)**: Improper array binding in MySQL2 query with `IN (?)` syntax.
  - **Impact**: SQL errors or unexpected behavior when assigning requirements to sections.
  - **Fix**: Dynamically generate placeholders or loop through section IDs.

### Moderate Issues
- **Student registration**: Allows null `student_id`, conflicting with UNIQUE constraint.
- **File upload error handling**: Multer errors may not handle all edge cases (e.g., concurrent uploads).
- **No CORS headers**: Limits cross-origin API usage.
- **Landing page SQL injection risk**: Hardcoded variables reduce risk, but direct SQL interpolation is unsafe.
- **Session data mismatch**: `sectionId` in session vs `section_id` in database.

### Data Integrity Issues
- **Audit logs**: Missing state changes for section/user deletions and requirement updates.
- **File uploads**: Orphaned files possible if paths change.
- **Clearance sync**: Not transactional with operations, risking missed updates.

### Performance Concerns
- **Nested subqueries**: Landing page query could be slow with large datasets.
- **No indexes**: Frequently filtered columns lack indexes (e.g., `submission_status`, `requirement_type`).
- **GROUP_CONCAT without LIMIT**: Risk of exceeding `group_concat_max_len`.

### Validation Gaps
- **No email format validation**: Relies on HTML5 validation.
- **No password strength requirements**: Allows weak passwords.
- **No rate limiting**: Login attempts vulnerable to brute force attacks.
- **Predictable file upload names**: Could be improved for security.

---

## Unimplemented Features

### Missing Tests
- Role elevation tests.
- Payment review tests.
- Edge case tests for task assignment and clearance syncing.

### Placeholder Implementations
- Student settings page: Only displays basic profile info.
- No profile editing, password change, or notification preferences.

### Missing Advanced Features
- Search/filter on representative review pages.
- Audit trail visualization for executives.
- Pagination on representative review pages.
- File download/preview for uploaded requirements.
- Bulk operations (e.g., task assignment).
- Email notifications for students and representatives.
- Deadline reminders and overdue indicators.

---

## Improvements

### Code Quality
- Refactor long route files (e.g., `executive-routes.js`).
- Separate business logic from route handlers.
- Standardize property naming (e.g., `studentId` vs `student_id`).
- Add logging/debugging capabilities.

### User Experience
- Add flash messages for more actions.
- Improve error messages for file uploads.
- Enhance dashboard visuals with charts/graphs.

### Database
- Add indexes to frequently queried columns.
- Optimize landing page queries.
- Ensure transactional integrity for clearance sync.

---

## Instructions for AI Agent

### Context to Provide
When assigning tasks to another AI agent, include the following context:
1. **Project Overview**: Describe the project as a multi-role management system for students, representatives, and executives.
2. **Current State**: Mention that the project is partially complete, with some bugs, missing features, and areas for improvement.
3. **Specific Tasks**: Provide a categorized list of bugs, unimplemented features, and improvements (as outlined above).
4. **Codebase Structure**: Share the folder structure and key files (e.g., `src/routes`, `src/services`, `src/config`).
5. **Database Details**: Mention the MySQL schema and its relationships.
6. **Priority Areas**: Highlight critical bugs and high-priority missing features.

### Example Prompt for AI Agent
"Analyze the project for the following:
- Fix critical bugs, such as array binding in `assignment-service.js`.
- Implement missing features, including role elevation tests and audit trail visualization.
- Suggest improvements for code quality, user experience, and database performance.

The project is a multi-role management system with students, representatives, and executives. The codebase includes routes, services, middleware, and database configurations. Use the provided folder structure and notes to guide your analysis. Prioritize critical bugs and high-impact features."