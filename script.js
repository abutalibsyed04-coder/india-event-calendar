// Event Calendar Script

class Event {
    constructor(title, date) {
        this.title = title;
        this.date = new Date(date);
    }
}

class EventCalendar {
    constructor() {
        this.events = [];
    }

    addEvent(title, date) {
        const event = new Event(title, date);
        this.events.push(event);
    }

    displayEvents() {
        this.events.forEach(event => {
            console.log(`Event: ${event.title}, Date: ${event.date.toUTCString()}`);
        });
    }
}

// Example usage
const calendar = new EventCalendar();
calendar.addEvent('JavaScript Conference', '2026-04-10T09:00:00Z');
calendar.addEvent('React Workshop', '2026-05-05T10:30:00Z');

calendar.displayEvents();