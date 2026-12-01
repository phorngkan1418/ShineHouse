const khmerMonths = [
  "មករា", "កុម្ភៈ", "មីនា", "មេសា", "ឧសភា", "មិថុនា",
  "កក្កដា", "សីហា", "កញ្ញា", "តុលា", "វិច្ឆិកា", "ធ្នូ",
];
const khmerWeekdays = ["អាទិត្យ", "ចន្ទ", "អង្គារ", "ពុធ", "ព្រហស្បតិ៍", "សុក្រ", "សៅរ៍"];
const englishWeekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const khmerDigits = "០១២៣៤៥៦៧៨៩";
const englishMonth = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" });
const englishDate = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric" });
const englishFullDate = new Intl.DateTimeFormat("en-US", {
  weekday: "long", month: "long", day: "numeric", year: "numeric",
});

export function formatNumber(value, language) {
  const text = String(value);
  return language === "km" ? text.replace(/\d/g, (digit) => khmerDigits[Number(digit)]) : text;
}

export function formatCalendarMonth(date, language) {
  if (language !== "km") return englishMonth.format(date);
  return `${khmerMonths[date.getMonth()]} ${formatNumber(date.getFullYear(), language)}`;
}

export function formatCalendarDate(date, language, includeYear = false) {
  if (language !== "km") {
    return (includeYear ? englishFullDate : englishDate).format(date);
  }
  const weekday = khmerWeekdays[date.getDay()];
  const day = formatNumber(date.getDate(), language);
  const month = khmerMonths[date.getMonth()];
  const year = includeYear ? ` ${formatNumber(date.getFullYear(), language)}` : "";
  return `ថ្ងៃ${weekday} ទី${day} ខែ${month}${year}`;
}

export function getWeekdayLabels(language) {
  return language === "km"
    ? khmerWeekdays.map((day, index) => index === 4 ? "ព្រហ" : day)
    : englishWeekdays;
}
