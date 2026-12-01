const anchor = new Date(2026, 10, 2);
const anchorMemberId = "1";
const saturdayAnchor = new Date(2026, 11, 5);
const saturdayRotation = ["group2", "vision", "group1", "vision"];
const millisecondsPerDay = 86_400_000;

export function startOfMonth(date, offset = 0) {
  return new Date(date.getFullYear(), date.getMonth() + offset, 1);
}

export function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function dayNumber(date) {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / millisecondsPerDay;
}

function isWeekend(date) {
  return date.getDay() === 0 || date.getDay() === 6;
}

function saturdayHostFor(date) {
  if (date.getDay() !== 6 || date < saturdayAnchor) return null;
  const weeks = (dayNumber(date) - dayNumber(saturdayAnchor)) / 7;
  return saturdayRotation[weeks % saturdayRotation.length];
}

function weekdayOffset(date) {
  const days = dayNumber(date) - dayNumber(anchor);
  const direction = days < 0 ? -1 : 1;
  const distance = Math.abs(days);
  let count = Math.floor(distance / 7) * 5;
  for (let step = 1; step <= distance % 7; step++) {
    const dayOfWeek = (anchor.getDay() + direction * step + 7) % 7;
    if (dayOfWeek > 0 && dayOfWeek < 6) count++;
  }
  return count * direction;
}

export function getCookingDay(date, members) {
  const weekend = isWeekend(date);
  let cook = null;
  if (!weekend && members.length > 0) {
    const start = Math.max(0, members.findIndex((member) => String(member.id) === anchorMemberId));
    const position = start + weekdayOffset(date);
    const index = ((position % members.length) + members.length) % members.length;
    cook = members[index];
  }
  return { date, key: dateKey(date), isWeekend: weekend, cook, saturdayHost: saturdayHostFor(date) };
}

export function buildMonthCalendar(month, members) {
  const first = startOfMonth(month);
  const startDay = 1 - first.getDay();
  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(first.getFullYear(), first.getMonth(), startDay + index);
    return { ...getCookingDay(date, members), isCurrentMonth: date.getMonth() === first.getMonth() };
  });
}

export function nextCookingDay(from, members) {
  const date = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  while (isWeekend(date) && !saturdayHostFor(date)) date.setDate(date.getDate() + 1);
  return getCookingDay(date, members);
}

export function nextSaturdayDinner(from) {
  const daysUntilSaturday = (6 - from.getDay() + 7) % 7;
  const date = new Date(from.getFullYear(), from.getMonth(), from.getDate() + daysUntilSaturday);
  return getCookingDay(date < saturdayAnchor ? new Date(saturdayAnchor) : date, []);
}
