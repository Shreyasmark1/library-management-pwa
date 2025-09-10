type DoubtfullString = any | undefined | unknown | null

const isString = (val: DoubtfullString): boolean => typeof val === "string"
const isNotString = (val: DoubtfullString) => !isString(val)

const isEmptyString = (val: DoubtfullString) => isString(val) ? val.trim() === "" : true
const isNotEmptyString = (val: DoubtfullString) => !isEmptyString(val)

const trim = (val: DoubtfullString) => isString(val) ? val.trim() : ""

const formatDate = (val: string) => {
    const date = new Date(val);
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}


function getInitials(name: string) {

    if (isEmptyString(name)) {
        return "X"
    }

    // Split the name into parts divided by spaces
    const parts = name.trim().split(' ');

    // Return empty string if no valid name
    if (parts.length === 0) return '';

    // Get first letter of first word
    let initials = parts[0][0].toUpperCase();

    // If there are multiple words, add first letter of second word
    if (parts.length > 1) {
        initials += parts[1][0].toUpperCase();
    }

    return initials;
}

export const StringUtil = {
    isString,
    isNotString,
    isEmptyString,
    isNotEmptyString,
    trim,
    formatDate,
    getInitials
}