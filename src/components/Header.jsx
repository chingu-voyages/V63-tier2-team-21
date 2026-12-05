import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { loginAsGuest, getGuest, logoutGuest } from "../utils/storage";

export default function Header({ appName = "Event Planner" }) {
  // Initialize guest state from localStorage so the session persists on refresh
  const [guest, setGuest] = useState(() => getGuest());
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    `text-sm font-medium sm:text-base ${
      isActive
        ? "font-bold text-blue-600 underline"
        : "text-gray-700 hover:text-gray-900"
    }`;
  // Save guest session to storage and redirect to the events page
  const handleGuestLogin = () => {
    const newGuest = loginAsGuest();
    setGuest(newGuest);
    navigate("/events");
  };
  // Clear guest session from storage and return to the home page
  const handleLogout = () => {
    logoutGuest();
    setGuest(null);
    navigate("/");
  };
  return (
    <header className="w-full border-b border-gray-200 bg-white">
      <a
        href="#main-content"
        className="sr-only z-10 rounded bg-white p-3 font-semibold text-blue-700 focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <span className="text-lg font-bold text-gray-900 sm:text-xl">
          {appName}
        </span>
        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-6">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/results" className={linkClass}>
            Results
          </NavLink>
          <NavLink to="/events" className={linkClass}>
            Events
          </NavLink>
          <NavLink to="/attendees" className={linkClass}>
            Attendees
          </NavLink>
          {/* Toggle between guest status/exit and the Continue as Guest button */}
          {guest ? (
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
                Guest
              </span>
              <button
                onClick={handleLogout}
                className="text-sm font-medium text-gray-600 hover:text-red-600"
              >
                Exit
              </button>
            </div>
          ) : (
            <button
              onClick={handleGuestLogin}
              className="rounded-md bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              Continue as Guest
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
