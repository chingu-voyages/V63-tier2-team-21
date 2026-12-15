function localDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function parseEventDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return null;
  }

  // Parse calendar dates locally so events do not move to the previous day
  // in time zones west of UTC.
  const date = new Date(`${value}T00:00:00`);
  return !Number.isNaN(date.getTime()) && localDateKey(date) === value
    ? date
    : null;
}

function records(value) {
  return Array.isArray(value)
    ? value.filter((item) => item && typeof item === "object" && !Array.isArray(item))
    : [];
}

export function getHomeSummary(events, attendees, now = new Date()) {
  const today = localDateKey(now);
  const savedAttendees = records(attendees);
  const upcomingEvents = records(events)
    .filter((event) => parseEventDate(event.date) && event.date >= today)
    .sort((first, second) => first.date.localeCompare(second.date));

  return {
    upcomingEvents,
    registeredAttendees: savedAttendees.length,
    // A check-in is counted only when its timestamp falls on today's local date.
    checkedInToday: savedAttendees.filter((attendee) => {
      if (!attendee.checkedInAt) return false;

      const checkedInAt = new Date(attendee.checkedInAt);
      return !Number.isNaN(checkedInAt.getTime()) && localDateKey(checkedInAt) === today;
    }).length,
  };
}
