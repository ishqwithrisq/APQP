# Vikshana – APQP Stage 3 Management System

## Run
1. Install Node.js LTS.
2. Extract this ZIP and open the folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev` and open the local URL shown in the terminal.
5. Run `npm run build` to check the production build.

## Features
- Portfolio dashboard for multiple APQP Stage 3 projects.
- Create, search, filter and open projects.
- Each project stores its own information and Stage 3 workflow.
- Process Flow operations can be linked to PFMEA records.
- PFMEA records can be linked to Pre-Launch Control Plan records.
- Action tracker, review indicators and JSON export.
- Browser localStorage persistence for project records.
- Shared field validation for required values, email format, numeric-only entry and numeric ranges.
- Date constraints for target SOP and action due dates.
- File attachments on project records, PFMEA, Control Plan and action items (PDF, JPG, PNG, DOC, XLS; maximum 2 MB per file). Files are stored locally in browser IndexedDB and can be downloaded or removed.
- Progress is calculated from completion of required Stage 3 sections; In Review is not treated as approved, and incomplete reasons are displayed.

## Structure
- `src/components/layout`: Sidebar, Navbar and application layout.
- `src/components/ui`: reusable form fields, cards, modal and status badge.
- `src/pages`: Dashboard, project list and project workspace.
- `src/features`: project information, process flow, PFMEA, control plan and review.
- `src/data`: fictional sample projects.
- `src/utils`: storage and project calculations.

## Limitations
This is a front-end prototype. Project records use localStorage and attached files use browser IndexedDB on the current device/browser; neither is a shared server database. Authentication, server-side permissions, central document storage, controlled versioning, formal e-signatures and a production audit trail are not implemented. Browser data can be lost if site storage is cleared. Sample customers, parts and scores are fictional. Validate actual requirements and scoring with the relevant customer/company methodology before real use.