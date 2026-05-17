# React Demo App - Technical Interview Task

This is a small React assessment project built around a realistic interview-style flow: a mock phone login, a protected user directory, live search, and a detailed user profile page. The project uses JSONPlaceholder for public API data and keeps the code intentionally modular so each part of the app is easy to review.

## What the App Does

- Validates a phone number on the login screen.
- Accepts the demo phone number `+254712345678`.
- Stores the mock login state in `localStorage`.
- Protects the main and detail routes from unauthenticated access.
- Fetches users from the JSONPlaceholder REST API.
- Displays user records in responsive Material UI cards.
- Filters users instantly by name, username, email, company, or city.
- Opens a detail page for the selected user.
- Handles loading and error states for API requests.
- Includes unit/component tests with Vitest and React Testing Library.

## Tech Stack

- React with JavaScript
- Vite
- React Router DOM
- Context API
- Material UI
- Axios
- localStorage
- Vitest
- React Testing Library

## Public API

```text
https://jsonplaceholder.typicode.com/users
```

The main page calls `/users`, and the detail page calls `/users/:id`.

## Demo Login

```text
Phone: +254712345678
```

The login validation requires the number to start with `+254` and follow the expected Kenyan phone-number length used in the task.

## Setup Instructions

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Then open the local URL shown in the terminal. Vite commonly uses:

```text
http://localhost:5173
```

Build the production version:

```bash
npm run build
```

Run tests:

```bash
npm test
```

## Folder Structure

```text
src/
  components/
    ErrorAlert.jsx
    Loader.jsx
    Navbar.jsx
    SearchBar.jsx
    UserCard.jsx
  context/
    AuthContext.jsx
  pages/
    DetailPage.jsx
    Login.jsx
    MainPage.jsx
  routes/
    ProtectedRoute.jsx
  services/
    api.js
  tests/
    Login.test.jsx
    UserCard.test.jsx
    setup.js
    validation.test.jsx
  utils/
    validation.js
  App.jsx
  main.jsx
  styles.css
```

## Implementation Notes

- Authentication is mocked because the assignment asks for mock login logic instead of a real backend.
- API calls are separated into `src/services/api.js` to keep pages cleaner.
- The app uses `AbortController` during API requests so unfinished requests are cancelled when a page unmounts.
- Dependencies are version-pinned in `package.json` for more predictable installation.
- The Vite build config separates vendor chunks, which keeps the production build output cleaner.

## Test Coverage Included

Current tests check:

- Empty phone-number validation.
- Incorrect country-code validation.
- Phone-number spacing normalisation.
- Login page validation behaviour.
- User card rendering.

## Review Checklist

Before submitting, these commands should pass:

```bash
npm install
npm test
npm run build
```
