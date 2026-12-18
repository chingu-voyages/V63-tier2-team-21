const EVENTS_KEY = "events";
const EVENT_DRAFTS_KEY = "event_drafts";
const ATTENDEES_KEY = "attendees";
const GUEST_KEY = "guestUser";
//FUNCTION TO RETREIVE DATA FROM LOCAL STORAGE
const getData = (key) => {
  try {
    const storedData = localStorage.getItem(key);
    if (!storedData) {
      return [];
    }
    const parsedData = JSON.parse(storedData);

    return Array.isArray(parsedData) ? parsedData : [];
  } catch (error) {
    console.error(`Error retrieving ${key}:`, error);
    return [];
  }
};

//Function to save data to local storage
const saveData = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error(`Error Saving ${key}:`, error);
    return false;
  }
};

//Event functions
export const getEvents = () => getData(EVENTS_KEY);
export const saveEvents = (events) => saveData(EVENTS_KEY, events);

//Attendee functions
export const getAttendees = () => getData(ATTENDEES_KEY);
export const saveAttendees = (attendees) => saveData(ATTENDEES_KEY, attendees);

//Event draft helpers so CreateEvent can read and write drafts safely
// without mixing incomplete drafts into published events
export const getEventDrafts = () => getData(EVENT_DRAFTS_KEY);
export const saveEventDrafts = (drafts) => saveData(EVENT_DRAFTS_KEY, drafts);

// Saves the guest user in the browser when they click the button
export function loginAsGuest() {
  const guest = {
    name: "Guest Organizer",
    isGuest: true,
  };
  try {
    localStorage.setItem(GUEST_KEY, JSON.stringify(guest));
  } catch (error) {
    console.error(`Error saving ${GUEST_KEY}:`, error);
  }
  return guest;
}

// Delete an event and remove attendees linked to that eventId
export const deleteEventWithCascade = (eventId) => {
  const remainingEvents = getEvents().filter(
    (event) => String(event.id) !== String(eventId)
  );
  const remainingAttendees = getAttendees().filter(
    (attendee) => String(attendee.eventId) !== String(eventId)
  );

  saveEvents(remainingEvents);
  saveAttendees(remainingAttendees);

  return {
    events: remainingEvents,
    attendees: remainingAttendees,
  };
};

// Checks if a guest is already saved (for example, if the user refreshes the page)
export function getGuest() {
  try {
    const saved = localStorage.getItem(GUEST_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    console.error(`Error retrieving ${GUEST_KEY}:`, error);
    return null;
  }
}
// Removes the guest from the browser when they log out
export function logoutGuest() {
  try {
    localStorage.removeItem(GUEST_KEY);
  } catch (error) {
    console.error(`Error removing ${GUEST_KEY}:`, error);
  }
}

// Update one attendee while keeping their id and eventId
export const updateAttendee = (attendeeId, eventId, updatedFields) => {
  const attendees = getAttendees();

  const updatedAttendees = attendees.map((attendee) => {
    const isSameAttendee = String(attendee.id) === String(attendeeId);
    const isSameEvent = String(attendee.eventId) === String(eventId);

    if (isSameAttendee && isSameEvent) {
      return {
        ...attendee,
        ...updatedFields,
      };
    }

    return attendee;
  });

  saveAttendees(updatedAttendees);
  return updatedAttendees;
};

// Remove one attendee for the active event
export const removeAttendee = (attendeeId, eventId) => {
  const attendees = getAttendees();

  const remainingAttendees = attendees.filter((attendee) => {
    const isTargetAttendee =
      String(attendee.id) === String(attendeeId) &&
      String(attendee.eventId) === String(eventId);

    return !isTargetAttendee;
  });

  saveAttendees(remainingAttendees);
  return remainingAttendees;
};
