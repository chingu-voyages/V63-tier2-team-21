const EVENTS_KEY = 'events';
const ATTENDEES_KEY = "attendees";
//FUNCTION TO RETREIVE DATA FROM LOCAL STORAGE
const getData = (key) => {
    try{
        const storedData = localStorage.getItem(key);
        if(!storedData){
            return[];
        }
        return JSON.parse(storedData);
    } catch(error) {
        console.error('Error retrieving ${key}:', error);
        return[];
    }

    };

    //Function to save data to local storage
    const saveData  = (key, data) => {
        try{
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch(error) {
            console.error('Error Saving ${key}:', error);
            return false;
        }
        };

    //Event functions
    export const getEvents = () => getData(EVENTS_KEY);
    export const saveEvents = (events) => saveData(EVENTS_KEY, events);

    //Attendee functions
    export const getAttendees = () => getData(ATTENDEES_KEY);
    export const saveAttendees = (attendees) => saveData(ATTENDEES_KEY, attendees);