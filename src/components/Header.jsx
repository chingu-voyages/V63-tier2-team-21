import { Link, NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { loginAsGuest, getGuest, logoutGuest } from "../utils/storage";
import eventFlowLogo from "../assets/EventFlow Flow Dots Logo.png";

export default function Header({ appName = "EventFlow" }) {
  // Initialize guest state from localStorage so the session persists on refresh
  const [guest, setGuest] = useState(() => getGuest());
  const navigate = useNavigate();
  const linkClass = ({ isActive }) =>
    `text-base font-medium transition-colors sm:text-base ${
      isActive
        ? "font-bold text-[#065E98] underline decoration-[#2FA6B0] decoration-2 underline-offset-4"
        : "text-[#0F273F]/80 hover:text-[#065E98]"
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
    <header className="w-full border-b border-[#86BCDE]/60 bg-white shadow-xs">
      <a
        href="#main-content"
        className="sr-only z-10 rounded-lg border border-[#065E98] bg-white p-3 font-semibold text-[#065E98] focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Link
          to="/"
          className="inline-flex items-center rounded-md text-[#0F273F] transition-opacity hover:opacity-85"
        >
          <img
            src={eventFlowLogo}
            alt={appName}
            className="h-16 w-48 shrink-0 object-contain object-left sm:h-20 sm:w-60"
          />
          <span className="sr-only">{appName}</span>
        </Link>
        <nav
          aria-label="Main navigation"
          className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-6"
        >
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
              <span className="rounded-full border border-[#2FA6B0] bg-[#2FA6B0]/15 px-3 py-1 text-sm font-semibold text-[#0F273F]">
                Guest
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="cursor-pointer text-base font-medium text-[#0F273F]/75 transition-colors hover:text-red-600"
              >
                Exit
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleGuestLogin}
              className="cursor-pointer rounded-lg bg-[#065E98] px-3.5 py-1.5 text-base font-medium text-white transition-colors hover:bg-[#2FA6B0]"
            >
              Continue as guest
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
