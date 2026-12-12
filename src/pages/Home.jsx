import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAttendees, getEvents } from "../utils/storage";
import { getHomeSummary, parseEventDate } from "../utils/home";


const primaryLink =
  "inline-flex min-h-11 items-center justify-center rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600";
const secondaryLink =
  "inline-flex min-h-11 items-center justify-center rounded-md border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600";
const textLink =
  "inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600";
const panel = "rounded-lg border border-gray-300 bg-white";

function readSavedData() {
  return { events: getEvents(), attendees: getAttendees() };
}

function eventName(event) {
  return typeof event.name === "string" && event.name.trim()
    ? event.name
    : "Untitled event";
}

function eventLink(event) {
  return `/events?event=${encodeURIComponent(event.id)}`;
}

function EventDate({ date }) {
  return (
    <time dateTime={date}>
      {new Intl.DateTimeFormat("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(parseEventDate(date))}
    </time>
  );
}

function SummaryCard({ value, label }) {
  return (
    <div className={`${panel} flex flex-col px-6 py-5`}>
      <dt className="mt-2 text-sm text-gray-600">{label}</dt>
      <dd className="order-first text-3xl font-semibold tabular-nums text-gray-900">
        {value.toLocaleString()}
      </dd>
    </div>
  );
}

export default function Home() {
  const [savedData, setSavedData] = useState(readSavedData);
  const [search, setSearch] = useState("");
  const { upcomingEvents, registeredAttendees, checkedInToday } =
    getHomeSummary(savedData.events, savedData.attendees);
  const query = search.trim().toLocaleLowerCase();
  const matchingEvents = upcomingEvents.filter((event) =>
    eventName(event).toLocaleLowerCase().includes(query)
  );
  const visibleEvents = matchingEvents.slice(0, 3);
  const nextEvent = upcomingEvents[0];

  useEffect(() => {
    const refresh = () => setSavedData(readSavedData());
    window.addEventListener("storage", refresh);
    window.addEventListener("focus", refresh);

    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, []);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <section
        aria-labelledby="home-title"
        className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between"
      >
        <div className="max-w-2xl">
          <h1
            id="home-title"
            className="text-3xl font-bold tracking-tight text-gray-900"
          >
            Home
          </h1>
          <p className="mt-2 text-lg font-medium text-gray-800">
            Your events, guests, and check-ins in one place.
          </p>
          <p className="mt-2 max-w-xl text-base leading-7 text-gray-600">
            Event Planner helps you create events, organize your guest list, and
            track attendance so you can see how each event went.
          </p>
        </div>
        <Link to="/events/new" className={`${secondaryLink} shrink-0`}>
          Create event
        </Link>
      </section>

      <section
        aria-labelledby="get-started-title"
        className="mt-6 flex flex-col gap-4 rounded-lg border border-blue-200 bg-blue-50 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
      >
        <div>
          <h2
            id="get-started-title"
            className="text-lg font-semibold text-gray-900"
          >
            Make your next event easier to manage
          </h2>
          <p className="mt-1 text-base leading-6 text-gray-700">
            Start with an event, add your guests, and keep everything organized.
            No account needed.
          </p>
        </div>
        <Link to="/events" className={`${primaryLink} shrink-0`}>
          Continue as guest
        </Link>
      </section>

      <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard value={upcomingEvents.length} label="Upcoming events" />
        <SummaryCard value={registeredAttendees} label="Registered attendees" />
        <SummaryCard value={checkedInToday} label="Checked in today" />
      </dl>

      <div className="mt-6 grid min-w-0 grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]">
        <section
          aria-labelledby="upcoming-title"
          className={`${panel} min-w-0 p-5 sm:p-6`}
        >
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <h2
              id="upcoming-title"
              className="text-xl font-semibold text-gray-900"
            >
              Upcoming events
            </h2>
            <Link to="/events" className={textLink}>
              View all events
            </Link>
          </div>

          <form
            role="search"
            onSubmit={(event) => event.preventDefault()}
            className="mt-3"
          >
            <label htmlFor="home-event-search" className="sr-only">
              Search upcoming events by name
            </label>
            <input
              id="home-event-search"
              name="event-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search events by name"
              aria-controls="home-event-list"
              className="min-h-11 w-full rounded-md border border-gray-400 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-500 focus:border-blue-600 focus:outline-2 focus:outline-offset-2 focus:outline-blue-600 sm:max-w-sm"
            />
          </form>

          <p role="status" className="mt-3 text-sm text-gray-600">
            {query
              ? `${matchingEvents.length} matching ${
                  matchingEvents.length === 1 ? "event" : "events"
                }`
              : upcomingEvents.length > 3
              ? `Showing the next 3 of ${upcomingEvents.length} upcoming events`
              : `${upcomingEvents.length} upcoming ${
                  upcomingEvents.length === 1 ? "event" : "events"
                }`}
          </p>

          <div id="home-event-list">
            {visibleEvents.length > 0 ? (
              <ul className="mt-1 divide-y divide-gray-200">
                {visibleEvents.map((event) => (
                  <li
                    key={event.id}
                    className="flex min-w-0 flex-col gap-1 py-5 sm:flex-row sm:items-start sm:justify-between sm:gap-4"
                  >
                    <div className="min-w-0">
                      <h3 className="break-words text-base font-semibold text-gray-900">
                        {eventName(event)}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-gray-600">
                        <EventDate date={event.date} />
                      </p>
                      {typeof event.location === "string" &&
                        event.location.trim() && (
                          <p className="mt-1 break-words text-sm text-gray-600">
                            {event.location}
                          </p>
                        )}
                    </div>
                    <Link
                      to={eventLink(event)}
                      className={`${textLink} shrink-0 self-start sm:-mt-2`}
                      aria-label={`View event: ${eventName(event)}`}
                    >
                      View event
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="py-10 text-center">
                <h3 className="text-lg font-semibold text-gray-900">
                  {query ? "No matching events" : "Your next event starts here"}
                </h3>
                <p className="mx-auto mt-2 max-w-sm text-base leading-7 text-gray-600">
                  {query
                    ? "Try another event name or clear your search to see upcoming events."
                    : "There are no upcoming events yet. Create an event to start organizing your guests and plans."}
                </p>
                {query ? (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className={`${secondaryLink} mt-5 cursor-pointer`}
                  >
                    Clear search
                  </button>
                ) : (
                  <Link to="/events" className={`${primaryLink} mt-5`}>
                    Create your first event
                  </Link>
                )}
              </div>
            )}
          </div>
        </section>

        <aside
          aria-label="Event planning shortcuts"
          className="grid min-w-0 gap-4"
        >
          <section
            aria-labelledby="quick-actions-title"
            className={`${panel} p-5 sm:p-6`}
          >
            <h2
              id="quick-actions-title"
              className="text-xl font-semibold text-gray-900"
            >
              Quick actions
            </h2>
            <ul className="mt-3 divide-y divide-gray-100">
              <li>
                <Link to="/attendees" className={textLink}>
                  Manage attendees
                </Link>
              </li>
              <li>
                <Link to="/events" className={textLink}>
                  Manage events
                </Link>
              </li>
              <li>
                <Link to="/results" className={textLink}>
                  View event results
                </Link>
              </li>
            </ul>
          </section>

          <section
            aria-labelledby="next-event-title"
            className={`${panel} min-w-0 p-5 sm:p-6`}
          >
            <h2
              id="next-event-title"
              className="text-base font-semibold text-gray-900"
            >
              Next event
            </h2>
            {nextEvent ? (
              <>
                <h3 className="mt-3 break-words text-lg font-semibold text-gray-900">
                  {eventName(nextEvent)}
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  <EventDate date={nextEvent.date} />
                </p>
                <p className="mt-3 text-base leading-6 text-gray-600">
                  Review your event and get your guest list ready for the day.
                </p>
                <Link to={eventLink(nextEvent)} className={`${textLink} mt-2`}>
                  View next event
                </Link>
              </>
            ) : (
              <>
                <p className="mt-3 text-base leading-7 text-gray-600">
                  Your next upcoming event will appear here, so you can keep the
                  date in sight.
                </p>
                <Link to="/events" className={`${textLink} mt-2`}>
                  Plan an event
                </Link>
              </>
            )}
          </section>

          <p className="px-1 text-sm leading-6 text-gray-500">
            Your events and guest details are saved in this browser on this
            device.
          </p>
        </aside>
      </div>
    </div>
  );
}
