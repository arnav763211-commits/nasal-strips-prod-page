export function getDeliveryEstimate(pin) {
    if (!/^\d{6}$/.test(pin)) return null;

    const prefix3 = parseInt(pin.substring(0, 3));
    const prefix2 = parseInt(pin.substring(0, 2));

    // Zone 1
    if (prefix3 >= 560 && prefix3 <= 562) {
        return { days: 1, zone: "Bengaluru Metro" };
    }

    // Zone 2
    if ((prefix2 >= 56 && prefix2 <= 59) || (prefix2 >= 60 && prefix2 <= 69) || (prefix2 >= 50 && prefix2 <= 53)) {
        return { days: 2, zone: "South India" };
    }

    // Zone 3
    if ((prefix2 >= 40 && prefix2 <= 44) || (prefix2 === 40) || (prefix2 >= 49 && prefix2 <= 49) || (prefix2 >= 45 && prefix2 <= 48) || (prefix2 >= 36 && prefix2 <= 39)) {
        return { days: 3, zone: "West & Central India" };
    }

    // Zone 4
    if ((prefix2 >= 11 && prefix2 <= 13) || (prefix2 >= 14 && prefix2 <= 16) || (prefix2 >= 30 && prefix2 <= 34) || (prefix2 >= 20 && prefix2 <= 22)) {
        return { days: 4, zone: "North India" };
    }

    // Zone 5
    return { days: 5, zone: "Rest of India" };
}

export function formatDeliveryRange(days) {
    const today = new Date();
    // Add 1 extra day as buffer for dispatch
    const start = new Date(today);
    start.setDate(today.getDate() + days);
    const end = new Date(today);
    end.setDate(today.getDate() + days + 1);

    // Skip Sundays for both dates (India logistics)
    const skipSunday = (d) => {
        if (d.getDay() === 0) d.setDate(d.getDate() + 1);
        return d;
    };

    const fmt = (d) => d.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' });
    return `${fmt(skipSunday(start))} \u2013 ${fmt(skipSunday(end))}`;
}
