// Intl formatters are built once because `toLocaleString` with arguments builds a new one on every call.
const numberFormat = new Intl.NumberFormat("en-US");
const readableDateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" });
const mediumDateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });
const longDateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });
const shortDateFormat = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

export const formatNumber = number => numberFormat.format(number);
export const readableDate = date => `${readableDateFormat.format(date)} UTC`;
export const mediumDate = date => mediumDateFormat.format(date);
export const friendlyDate = date => longDateFormat.format(date);
export const shortDate = date => shortDateFormat.format(date);
