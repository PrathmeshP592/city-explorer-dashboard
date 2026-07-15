export function formatTime(dateTime) {

    if (!dateTime) {
        return "N/A";
    }

    return new Date(dateTime).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    });

}

export function formatShortTime(dateTime) {

    if (!dateTime) {
        return "N/A";
    }

    return new Date(dateTime).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });

}

export function formatDate(dateTime) {

    if (!dateTime) {
        return "N/A";
    }

    return new Date(dateTime).toLocaleDateString([], {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

}

export function formatDateTime(dateTime) {

    if (!dateTime) {
        return "N/A";
    }

    return new Date(dateTime).toLocaleString([], {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    });

}