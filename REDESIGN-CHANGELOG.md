# Learning Academy UI refresh

This update is intended to preserve the existing API calls, Redux reducers, login/register flows, course/batch/quiz actions, and route structure while refreshing the presentation.

## UI changes
- Responsive, modern Academy header with mobile menu and authenticated dashboard/logout actions.
- Added a home route (`/`) with redesigned hero and feature cards.
- Added client-side search for courses, upcoming batches, and quizzes.
- Refreshed student dashboard cards and welcome section.
- Updated responsive design tokens, card surfaces, spacing, focus states, and mobile CSS.
- Course detail hero now shows module, lesson, quiz and upcoming batch counts.
- Video lesson selection requires a logged-in student. Guests see a login prompt and can navigate to Student Login.

## Preserved
- Existing API modules and backend endpoint calls were not intentionally changed.
- Existing quiz attempts, results, lesson/batch/course details and registration/login flows remain in their existing pages/components.
- Redux state and existing protected routes remain in use.

## Validation
- `npm install` timed out in this environment; `vite` was not installed, so a production build could not be run.
- Please install dependencies and run `npm run build` locally before deployment.
- Verify video gating, session restore, logout, quiz attempts/answer saving/results and detail-page APIs against your backend.
