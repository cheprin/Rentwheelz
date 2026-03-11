RENTWHEELZ — Admin UI

Overview
- Lightweight static admin UI to manage owners, vehicles, bookings, and feedback.

Quick start
- Open `login.html` in your browser to sign in.
- Default credentials: `admin` / `admin123` (stored in localStorage can be changed).
- After login you'll see `index.html` (admin dashboard).

Notes
- Data is stored in `localStorage` (owners, vehicles, bookings, feedbacks).
- To reset data, clear site storage in the browser devtools.

Files changed
- `index.html` — improved semantics, ARIA, explicit button types.
- `login.html` — accessibility improvements and explicit login button.
- `script.js` — rewritten to avoid implicit global element variables, add `login()` and populate selects.
- `style.css` — left intact (styling already improved).

Next steps (optional)
- Hook to a real backend (REST API + DB) instead of localStorage.
- Add form validation and better error messages.
- Add unit tests and CI checks.
