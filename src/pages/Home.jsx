import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAttendees, getEvents } from "../utils/storage";
import { getHomeSummary, parseEventDate } from "../utils/home";
import heroGraphic from "../assets/EventFlow image.png"; //

const primaryLink =
  "inline-flex min-h-11 items-center justify-center rounded-lg bg-[#065E98] px-5 py-2.5 text-base font-semibold text-white transition-colors hover:bg-[#2FA6B0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#065E98]";
const secondaryLink =
  "inline-flex min-h-11 items-center justify-center rounded-lg border border-[#065E98] bg-white px-5 py-2.5 text-base font-semibold text-[#0F273F] transition-colors hover:bg-[#065E98] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#065E98]";
const textLink =
  "inline-flex min-h-11 items-center rounded-sm text-base font-semibold text-[#065E98] decoration-[#2FA6B0] underline-offset-4 hover:text-[#0F273F] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#065E98]";
const panel = "rounded-xl border border-[#86BCDE]/60 bg-white shadow-xs";
// 3-step overview data in coastal-blue palette
const HOW_IT_WORKS_STEPS = [
  {
    step: "1",
    title: "Create your event",
    description:
      "Set up your event details, date, and location in seconds so everything lives in one organized spot.",
    cardClass: "border-[#86BCDE]/70 bg-[#86BCDE]/15",
  },
  {
    step: "2",
    title: "Organize your guests",
    description:
      "Add attendees, assign registration IDs, and keep your guest list clear and easy to manage.",
    cardClass: "border-[#2FA6B0]/50 bg-[#2FA6B0]/15",
  },
  {
    step: "3",
    title: "Track check-ins & results",
    description:
      "Check guests in smoothly on the day and review attendance and event outcomes afterward.",
    cardClass: "border-[#065E98]/30 bg-[#065E98]/10",
  },
];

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
      <dt className="mt-2 text-base text-[#0F273F]/75">{label}</dt>
      <dd className="order-first text-3xl font-semibold tabular-nums text-[#0F273F]">
        {value.toLocaleString()}
      </dd>
    </div>
  );
}

//  Decorative coastal-blue SVG preview graphic for the hero card
function EventFlowHeroGraphic() {
  return (
    <div className="overflow-hidden rounded-xl border border-[#86BCDE]/60 bg-[#86BCDE]/15 p-2">
      <img
        src={heroGraphic}
        alt="EventFlow workflow: Plan, Promote, and Insights"
        className="h-auto w-full rounded-lg object-cover"
      />
    </div>
  );
}

export default function Home({ isGuest = false, onEnterAsGuest }) {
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
      <section aria-labelledby="home-title" className={`${panel} p-5 sm:p-6`}>
        {/* Two-column hero grid with graphic on the right */}
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div>
            {/* Pill badge above main hero heading */}
            <span className="inline-flex items-center rounded-full border border-[#2FA6B0] bg-[#2FA6B0]/15 px-3 py-1 text-xs font-semibold text-[#0F273F]">
              Event &amp; Guest Check-In
            </span>
            <h1
              id="home-title"
              className="mt-3 text-2xl font-bold tracking-tight text-[#0F273F] sm:text-3xl"
            >
              Your events, guests, and check-ins in one place.
            </h1>
            <p className="mt-2 max-w-xl text-base leading-7 text-[#0F273F]/80">
              EventFlow helps you create events, organize your guest list, and
              track attendance so you can see how each event went.
            </p>
            {/* show Create/Browse links only when isGuest is true; otherwise show log in as a guest */}
            <div className="mt-4 flex flex-wrap gap-3">
              {isGuest ? (
                <>
                  <Link
                    to="/events/new"
                    className={`${primaryLink} w-full sm:w-auto`}
                  >
                    Create event
                  </Link>
                  <Link
                    to="/events"
                    className={`${secondaryLink} w-full sm:w-auto`}
                  >
                    Browse events
                  </Link>
                </>
              ) : (
                // log in as guest button wired to onEnterAsGuest
                <button
                  type="button"
                  onClick={onEnterAsGuest}
                  className={`${primaryLink} w-full cursor-pointer sm:w-auto`}
                >
                  Login as a guest
                </button>
              )}
            </div>
            {/* helper note shown only before entering guest mode */}
            {!isGuest && (
              <p className="mt-2 text-base text-[#0F273F]/70">
                No account needed — your events save locally in your browser.
              </p>
            )}
          </div>
          {/* Right-side hero visual */}
          <EventFlowHeroGraphic />
        </div>
      </section>

      {/* 3-step How EventFlow works section */}
      <section aria-labelledby="how-it-works-title" className="mt-8">
        <div className="text-center">
          <h2
            id="how-it-works-title"
            className="text-2xl font-bold text-[#0F273F] sm:text-3xl"
          >
            How EventFlow works
          </h2>
          <p className="mt-1.5 text-base text-[#0F273F]/75 sm:text-lg">
            Start as a guest — no account needed — and go from planning to
            smooth check-ins in three simple steps.
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div
              key={item.step}
              className={`rounded-xl border p-5 shadow-2xs ${item.cardClass}`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-[#0F273F]">
                  {item.title}
                </h3>
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0F273F] text-xs font-bold text-white">
                  {item.step}
                </span>
              </div>
              <p className="mt-2.5 text-base leading-6 text-[#0F273F]/80">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* wrap dashboard stats & events behind isGuest */}
      {isGuest && (
        // subtle top divider and padding to separate steps from live dashboard
        <div className="mt-8 border-t border-[#86BCDE]/40 pt-8">
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <SummaryCard
              value={upcomingEvents.length}
              label="Upcoming events"
            />
            <SummaryCard
              value={registeredAttendees}
              label="Registered attendees"
            />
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
                  className="text-xl font-semibold text-[#0F273F]"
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
                  className="min-h-11 w-full rounded-md border border-[#86BCDE] bg-white px-3 py-2 text-base text-[#0F273F] placeholder:text-[#0F273F]/50 focus:border-[#065E98] focus:ring-2 focus:ring-[#2FA6B0] focus:outline-none sm:max-w-sm"
                />
              </form>

              <p role="status" className="mt-3 text-base text-[#0F273F]/75">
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
                  <ul className="mt-2 divide-y divide-[#86BCDE]/40">
                    {visibleEvents.map((event) => (
                      <li
                        key={event.id}
                        className="flex min-w-0 flex-col gap-1 rounded-lg px-3 py-4 transition-colors hover:bg-[#86BCDE]/15 sm:flex-row sm:items-start sm:justify-between sm:gap-4"
                      >
                        <div className="min-w-0">
                          <h3 className="break-words text-base font-semibold text-[#0F273F]">
                            {eventName(event)}
                          </h3>
                          <p className="mt-1 text-base leading-6 text-[#0F273F]/75">
                            <EventDate date={event.date} />
                          </p>
                          {typeof event.location === "string" &&
                            event.location.trim() && (
                              <p className="mt-1 break-words text-base text-[#0F273F]/75">
                                {event.location}
                              </p>
                            )}
                        </div>
                        <Link
                          to={eventLink(event)}
                          className={`${textLink} shrink-0 self-start sm:-mt-1`}
                          aria-label={`View event: ${eventName(event)}`}
                        >
                          View event
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="py-10 text-center">
                    <h3 className="text-lg font-semibold text-[#0F273F]">
                      {query
                        ? "No matching events"
                        : "Your next event starts here"}
                    </h3>
                    <p className="mx-auto mt-2 max-w-sm text-base leading-7 text-[#0F273F]/75">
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
                      <Link to="/events/new" className={`${primaryLink} mt-5`}>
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
                  className="text-xl font-semibold text-[#0F273F]"
                >
                  Quick actions
                </h2>
                <ul className="mt-3 divide-y divide-[#86BCDE]/30">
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
                  className="text-base font-semibold text-[#0F273F]"
                >
                  Next event
                </h2>
                {nextEvent ? (
                  <>
                    <h3 className="mt-3 break-words text-lg font-semibold text-[#0F273F]">
                      {eventName(nextEvent)}
                    </h3>
                    <p className="mt-2 text-base leading-6 text-[#0F273F]/75">
                      <EventDate date={nextEvent.date} />
                    </p>
                    <p className="mt-3 text-base leading-6 text-[#0F273F]/80">
                      Review your event and get your guest list ready for the
                      day.
                    </p>
                    <Link
                      to={eventLink(nextEvent)}
                      className={`${textLink} mt-2`}
                    >
                      View next event
                    </Link>
                  </>
                ) : (
                  <>
                    <p className="mt-3 text-base leading-7 text-[#0F273F]/75">
                      Your next upcoming event will appear here, so you can keep
                      the date in sight.
                    </p>
                    <Link to="/events" className={`${textLink} mt-2`}>
                      Plan an event
                    </Link>
                  </>
                )}
              </section>

              <p className="px-1 text-base leading-6 text-[#0F273F]/70">
                Your events and guest details are saved in this browser on this
                device.
              </p>
            </aside>
          </div>
        </div>
      )}
    </div>
  );
}
