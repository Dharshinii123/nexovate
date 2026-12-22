NEXOVATE'27 — FRONTEND ONLY WEBSITE

FILES
- index.html: website structure and registration modal
- css/style.css: responsive cyberpunk theme, sharp-edged layout and styling
- js/script.js: event filters, countdown, mobile menu, form validation and modal interactions

HOW TO RUN
1. Extract the ZIP file.
2. Open the NEXOVATE27_Frontend_Only folder in VS Code.
3. Open index.html in your browser. Recommended: use the VS Code Live Server extension and click "Go Live".

CUSTOMIZE THE DEADLINE
Open js/script.js and change:
const REGISTRATION_DEADLINE = "2027-01-20T23:59:00+05:30";
Use your actual deadline in the same format. The date currently shown is a placeholder.

CUSTOMIZE EVENTS
In js/script.js, edit the events array. Add, remove or rename event objects. Keep each id unique.

IMPORTANT — FRONTEND ONLY
This project does not connect to email, Google Forms, a database or a server.
The registration form is interactive and validates required fields, but it only displays a demo success message. Student details are NOT sent or saved anywhere. A backend or form service would be needed later if you want to collect actual registrations.

No API keys or passwords are required for this frontend project.
