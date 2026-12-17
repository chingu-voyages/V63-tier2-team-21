import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getEvents, deleteEventWithCascade } from "../utils/storage";
import PromoGenerator from "../components/PromoGenerator";

const primaryButton =
  "inline-flex min-h-11 items-center justify-center rounded-lg bg-[#065E98] px-5 py-2.5 text-base font-semibold text-white transition-colors hover:bg-[#2FA6B0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#065E98]";
const panel = "rounded-xl border border-[#86BCDE]/60 bg-white shadow-xs";

function Events() {
  const [events, setEvents] = useState(() => getEvents());
  const [pendingDeleteId, setPendingDeleteId] = useState(null);
  const [statusMessage, setStatusMessage] = useState("");
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const selectedEventId = searchParams.get("event");
  const selectedEvent = useRef(null);

  // Sends event details and campaign brief to the Gemini Netlify function to generate promotional copy
  async function generatePromoCopy({ event, brief }) {
    const response = await fetch("/.netlify/functions/generate-promo", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ event, brief }),
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Failed to generate promotional copy.");
    }

    return data.copy;
  }

  const currentEvent =
    events.find((item) => String(item.id) === selectedEventId) ||
    events[0] ||
    null;

  useEffect(() => {
    selectedEvent.current?.scrollIntoView({ block: "center" });
    selectedEvent.current?.focus({ preventScroll: true });
  }, [selectedEventId]);

  const handleRequestDelete = (eventId) => {
    setStatusMessage("");
    setPendingDeleteId(eventId);
  };

  const handleCancelDelete = () => {
    setPendingDeleteId(null);
  };

  const handleConfirmDelete = (eventId) => {
    const result = deleteEventWithCascade(eventId);
    setEvents(result.events);
    setPendingDeleteId(null);
    setStatusMessage("Event and associated records deleted.");
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* [ADDED] Top header card with pill badge, title, and Add Event button */}
      <section aria-labelledby="events-title" className={`${panel} p-5 sm:p-6`}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center rounded-full border border-[#2FA6B0] bg-[#2FA6B0]/15 px-3 py-1 text-xs font-semibold text-[#0F273F]">
              Event Management
            </span>
            <h1
              id="events-title"
              className="mt-2.5 text-2xl font-bold tracking-tight text-[#0F273F] sm:text-3xl"
            >
              Events
            </h1>
            <p className="mt-1 text-base text-[#0F273F]/75">
              Manage your saved events and draft promotional copy alongside
              them.
            </p>
          </div>

          {/* [CHANGED] Applied primaryButton class with consistent sizing and focus ring */}
          <button
            type="button"
            onClick={() => navigate("/events/new")}
            className={`${primaryButton} w-full sm:w-auto`}
          >
            Add event
          </button>
        </div>
      </section>

      {/* [CHANGED] Added role="status" and aligned spacing with main sections */}
      {statusMessage && (
        <p
          role="status"
          className="mt-6 rounded-lg border border-[#2FA6B0] bg-[#2FA6B0]/15 p-3 text-base font-medium text-[#0F273F]"
        >
          {statusMessage}
        </p>
      )}

      {/* [ADDED] Side-by-side split layout on desktop: events list on left, PromoGenerator on right */}
      <div className="mt-6 grid min-w-0 grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        {/* [ADDED] Wrapped event list in a matching coastal-blue card section */}
        <section
          aria-labelledby="saved-events-title"
          className={`${panel} min-w-0 p-5 sm:p-6`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="saved-events-title"
              className="text-xl font-semibold text-[#0F273F]"
            >
              Saved events
            </h2>
            <span className="text-base font-medium tabular-nums text-[#0F273F]/75">
              {events.length} {events.length === 1 ? "event" : "events"}
            </span>
          </div>

          {events.length === 0 ? (
            <div className="mt-4 rounded-xl border border-[#86BCDE]/40 bg-[#86BCDE]/10 p-6 text-center">
              <h3 className="text-base font-semibold text-[#0F273F]">
                No events yet
              </h3>
              <p className="mt-1 text-base text-[#0F273F]/75">
                Click Add event above to create your first event.
              </p>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {events.map((event) => {
                // [ADDED] Checks whether this event is currently awaiting delete confirmation
                const isConfirmingDelete =
                  String(pendingDeleteId) === String(event.id);
                const isSelected = String(event.id) === selectedEventId;

                return (
                  <div
                    key={event.id}
                    ref={isSelected ? selectedEvent : null}
                    tabIndex={isSelected ? -1 : undefined}
                    // [CHANGED] Added hover highlight and smooth transition matching Home.jsx rows
                    className={`rounded-xl border p-4 transition-colors ${
                      isSelected
                        ? "border-[#2FA6B0] bg-[#86BCDE]/20 outline-2 outline-[#2FA6B0]"
                        : "border-[#86BCDE]/60 bg-white hover:bg-[#86BCDE]/15"
                    }`}
                  >
                    {/* [CHANGED] Responsive layout wrapper for event info and Delete Event button */}
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0">
                        <h3 className="break-words text-base font-semibold text-[#0F273F]">
                          {event.name}
                        </h3>
                        <p className="mt-0.5 text-base text-[#0F273F]/75">
                          {event.date}
                        </p>
                      </div>

                      {/* [ADDED] Triggers confirmation before deleting a saved event */}
                      <button
                        type="button"
                        onClick={() => handleRequestDelete(event.id)}
                        className="w-full shrink-0 rounded-lg border border-red-600 bg-white px-3 py-1.5 text-base font-medium text-red-600 transition-colors hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 sm:w-auto"
                      >
                        Delete event
                      </button>
                    </div>

                    {/* [ADDED] Confirmation prompt with Confirm Delete and Cancel actions */}
                    {isConfirmingDelete && (
                      <div className="mt-3 rounded-lg border border-red-300 bg-red-50 p-3">
                        <p className="text-base font-medium text-red-900">
                          Are you sure you want to permanently delete &ldquo;
                          {event.name}
                          &rdquo;? This will also remove its associated attendee
                          and check-in records.
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {/* [ADDED] Permanently removes the event and linked records */}
                          <button
                            type="button"
                            onClick={() => handleConfirmDelete(event.id)}
                            className="rounded-lg bg-red-600 px-3 py-1.5 text-base text-white transition-colors hover:bg-red-700"
                          >
                            Confirm delete
                          </button>
                          {/* [ADDED] Closes confirmation without changing any data */}
                          <button
                            type="button"
                            onClick={handleCancelDelete}
                            className="rounded-lg border border-[#86BCDE] bg-white px-3 py-1.5 text-base text-[#0F273F] transition-colors hover:bg-[#86BCDE]/15"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* [CHANGED] Placed PromoGenerator in the right column on desktop */}
        <aside aria-label="Promotional copy generator" className="min-w-0">
          <PromoGenerator
            event={currentEvent}
            onGenerateCopy={generatePromoCopy}
          />
        </aside>
      </div>
    </div>
  );
}

export default Events;
