# RemindMe Frontend

This is the frontend for the RemindMe application. It's built with React and designed to be super easy to use. It's for small reminders for work or personal use. It has a dashboard to view all your reminders, and you can add, edit, or delete reminders.

## Features

- **Dashboard**: A clean view of all your pending and completed reminders.
- **Smart Filtering**: Filter by category (Personal, Work, etc.) or Priority (High, Medium, Low).
- **Quick Search**: Find any reminder instantly by typing its name.
- **Dynamic Sort**: View your tasks from oldest to newest or vice versa.
- **Cool Notifications**: Get real-time feedback with `react-hot-toast` (no more boring alerts!).
- **Profile Page**: See your info and even your current location (automatically detected!).
- **Mobile Friendly**: Works great on your phone or your computer.

## Tech Stack

- **React**: The heart of our frontend.
- **Redux Toolkit**: Manages our app state like a pro.
- **Reactstrap & Bootstrap**: Makes everything look pretty and professional.
- **Lucide Icons**: Beautiful, lightweight icons.
- **Axios**: For talking to our backend API.
- **React Hook Form & Yup**: Handles our forms and validation with ease.
- **React Hot Toast**: For toast notifications.

## How to Run

1. **Clone the repo**.
2. **Install dependencies**:

```bash
npm install
```

3. **Setup your environment**: Create a `.env` file in the root folder (see below).
4. **Start the app**:

```bash
npm start
```

Your browser should open at `http://localhost:3000`!

## What to Setup Before Running

You'll need a `.env` file with these variables:

```env
REACT_APP_BACKEND_API_URL=http://localhost:3001/api
REACT_APP_GEO_API_KEY=at_your_geoipify_key
```

- Sign up for [GeoIPify](https://www.ipify.org/) to get an API key

## App Flow

1. **Landing**: You start at the Login or Register page.
2. **Auth**: Redux saves your token and user info once you're logged in.
3. **Dashboard**: The app fetches your reminders from the backend and displays them.
4. **Interactions**: When you add or delete a reminder, we update the backend and show you a nice toast notification!
5. **Profile**: Check your details and let the app detect your IP and location.

## Project Structure

- `src/components/`: Reusable parts like the `Navigation` and `ReminderCard`.
- `src/features/`: Redux logic (slices) for auth and reminders.
- `src/views/`: Main pages like `Dashboard`, `Login`, and `Profile`.
- `src/validations/`: Schemas for form validation.
- `src/utils/`: Shared constants and helper functions.
- `src/App.js`: The main router and layout.

## References

- [React.js](https://react.dev/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [Reactstrap](https://reactstrap.github.io/)
- [React Hot Toast](https://react-hot-toast.com/)
- [Geo IPify](https://www.ipify.org/)
