import { NavLink } from "react-router-dom";

export default function Header({ appName = "Event Planner" }) {
  const linkClass = ({ isActive }) =>
    `text-sm font-medium sm:text-base ${
      isActive
        ? "font-bold text-blue-600 underline"
        : "text-gray-700 hover:text-gray-900"
    }`;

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
        </nav>
      </div>
    </header>
  );
}
