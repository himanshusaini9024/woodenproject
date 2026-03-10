// utils/openingHours.js

// Parse the "Mon - Fri 11 AM to 10 PM | Sat - Sun 10 AM to 10 PM" format
export const parseOpeningHours = (openingString: string) => {
    if (!openingString || typeof openingString !== "string") return null;

    const parts = openingString.split("|").map((p) => p.trim());

    if (parts.length !== 2) return null;

    const [weekdays, weekends] = parts;

    const weekdayMatch = weekdays.match(/(\d{1,2}\s?(AM|PM))\s*to\s*(\d{1,2}\s?(AM|PM))/i);
    const weekendMatch = weekends.match(/(\d{1,2}\s?(AM|PM))\s*to\s*(\d{1,2}\s?(AM|PM))/i);

    if (!weekdayMatch || !weekendMatch) return null;

    return {
        weekday: {
            start: weekdayMatch[1],
            end: weekdayMatch[3],
        },
        weekend: {
            start: weekendMatch[1],
            end: weekendMatch[3],
        },
    };
};

// Convert "10 PM" → total minutes since midnight
export const convertToMinutes = (timeStr) => {
    const [hourStr, modifier] = timeStr.split(" ");
    let hour = parseInt(hourStr);

    if (modifier.toUpperCase() === "PM" && hour !== 12) hour += 12;
    if (modifier.toUpperCase() === "AM" && hour === 12) hour = 0;

    return hour * 60;
};

// Returns true/false → whether store is currently open
export const checkOpenStatus = (openingString: string) => {
    const parsed = parseOpeningHours(openingString);

    // fallback: always open if invalid format
    if (!parsed) return true;

    const now = new Date();
    const day = now.getDay(); // 0 = Sun, 6 = Sat
    const minsNow = now.getHours() * 60 + now.getMinutes();

    const isWeekend = day === 0 || day === 6;
    const timing = isWeekend ? parsed.weekend : parsed.weekday;

    const minsOpen = convertToMinutes(timing.start);
    const minsClose = convertToMinutes(timing.end);

    return minsNow >= minsOpen && minsNow < minsClose;
};

// Replace "|" with <br /> for UI display
export const formatOpeningText = (openingString: string) => {
    if (!openingString) return '';
    return openingString.replace(/\|/g, "<br/>");
};
