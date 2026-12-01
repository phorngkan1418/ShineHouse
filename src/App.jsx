import { useEffect, useMemo, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, Globe, Moon, Sun, Utensils } from "lucide-react";
import memberSource from "../member.json?raw";
import { formatCalendarDate, formatCalendarMonth, formatNumber, getWeekdayLabels } from "./calendarFormatting";
import { buildMonthCalendar, dateKey, getCookingDay, nextCookingDay, nextSaturdayDinner, startOfMonth } from "./cookingSchedule";
import MealSuggestionModal from "./MealSuggestionModal";
import { parseMemberRoster } from "./memberRoster";
import { translations } from "./translations";
const LANGUAGE_STORAGE_KEY = "cooking-calendar-language";
const languageLabels = { en: "English", km: "ខ្មែរ" };
const developmentRoster = import.meta.env.DEV ? parseMemberRoster(memberSource) : null;
const emptyMembers = [];

function turnName(turn, copy) {
  if (turn.saturdayHost === "vision") return copy.vision;
  if (turn.saturdayHost) return `${copy.shineHouse} · ${copy[turn.saturdayHost]}`;
  return turn.cook?.name ?? "";
}

export default function CookingCalendar() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [publishedRoster, setPublishedRoster] = useState(null);
  const roster = developmentRoster ?? publishedRoster;
  const members = roster?.weekday ?? emptyMembers;
  const [language, setLanguage] = useState(() =>
    localStorage.getItem(LANGUAGE_STORAGE_KEY) === "km" ? "km" : "en"
  );
  const copy = translations[language];
  const [now, setNow] = useState(() => new Date());
  const [isDarkMode, setIsDarkMode] = useState(() =>
    localStorage.getItem("cooking-calendar-theme") === "dark"
  );
  const [month, setMonth] = useState(() => startOfMonth(now));
  const monthLabel = formatCalendarMonth(month, language);

  useEffect(() => {
    if (import.meta.env.DEV) return;

    let pendingRequest;
    async function refreshRoster() {
      pendingRequest?.abort();
      const request = new AbortController();
      pendingRequest = request;

      try {
        const response = await fetch(`${import.meta.env.BASE_URL}member.json`, {
          cache: "no-cache",
          signal: request.signal,
        });
        if (!response.ok) throw new Error("Roster request failed");
        const nextRoster = parseMemberRoster(await response.text());
        if (!request.signal.aborted) setPublishedRoster(nextRoster);
      } catch {
        if (!request.signal.aborted) {
          setPublishedRoster((current) => ({ ...current, error: "rosterUnavailable" }));
        }
      }
    }

    refreshRoster();
    const interval = setInterval(refreshRoster, 60_000);
    window.addEventListener("focus", refreshRoster);
    return () => {
      pendingRequest?.abort();
      clearInterval(interval);
      window.removeEventListener("focus", refreshRoster);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    document.documentElement.lang = language;
    document.title = translations[language].schedule;
  }, [language]);
  useEffect(() => {
    const updateToday = () => setNow(new Date());
    const intervalId = setInterval(updateToday, 60_000);
    window.addEventListener("focus", updateToday);
    return () => {
      clearInterval(intervalId);
      window.removeEventListener("focus", updateToday);
    };
  }, []);
  useEffect(() => {
    localStorage.setItem(
      "cooking-calendar-theme",
      isDarkMode ? "dark" : "light"
    );
  }, [isDarkMode]);
  const todayKey = dateKey(now);
  const calendarCells = useMemo(() => buildMonthCalendar(month, members), [month, members]);
  const upcomingTurn = nextCookingDay(now, members);
  const saturdayDinner = nextSaturdayDinner(now);
  const selectedCell = selectedDate && getCookingDay(selectedDate, members);
  const highlightedTurns = upcomingTurn.key === saturdayDinner.key
    ? [upcomingTurn]
    : [upcomingTurn, saturdayDinner];
  const isViewingCurrentMonth =
    month.getFullYear() === now.getFullYear() && month.getMonth() === now.getMonth();

  function goToToday() {
    const today = new Date();
    setNow(today);
    setMonth(startOfMonth(today));
  }
  function toggleDarkMode() {
    setIsDarkMode((current) => !current);
  }
  const themeLabel = isDarkMode ? copy.lightMode : copy.darkMode;
  const ThemeIcon = isDarkMode ? Sun : Moon;

  return (
    <main className="calendar-app min-h-dvh px-3 py-5 sm:px-6 sm:py-8" data-theme={isDarkMode ? "dark" : "light"}>
      <section className="mx-auto max-w-6xl">
        <header className="mb-5 flex flex-wrap items-center justify-between gap-x-5 gap-y-3 sm:mb-7">
          <div className="flex items-center gap-3">
            <span className="accent-soft grid size-10 shrink-0 place-items-center rounded-xl">
              <Utensils size={19} aria-hidden="true" />
            </span>
            <p className="text-sm font-semibold leading-snug sm:text-base">{copy.schedule}</p>
          </div>

          <div className="flex items-center gap-2">
            <fieldset className="language-switch flex min-w-0 items-center gap-0.5 rounded-xl border p-0.5">
              <legend className="sr-only">{copy.language}</legend>
              <Globe className="muted mx-2" size={16} aria-hidden="true" />
              {Object.entries(languageLabels).map(([value, label]) => (
                <label key={value} className="cursor-pointer">
                  <input
                    className="peer sr-only"
                    type="radio"
                    name="language"
                    value={value}
                    checked={language === value}
                    onChange={() => setLanguage(value)}
                  />
                  <span lang={value} className="language-option block rounded-lg px-3 py-2 text-xs font-semibold sm:text-sm">
                    {label}
                  </span>
                </label>
              ))}
            </fieldset>
            <button
              type="button"
              onClick={toggleDarkMode}
              className="control grid size-10 place-items-center rounded-xl border"
              aria-label={themeLabel}
              title={themeLabel}
            >
              <ThemeIcon size={17} aria-hidden="true" />
            </button>
          </div>
        </header>

        {roster?.error && (
          <p role="alert" className="calendar-panel mb-4 rounded-xl border p-3 text-sm leading-relaxed">
            {copy[roster.error]}
          </p>
        )}

        <div className={`mb-4 grid gap-3 sm:mb-5 ${highlightedTurns.length > 1 ? "sm:grid-cols-2" : ""}`}>
          {highlightedTurns.map((turn) => {
            const title = turn.saturdayHost
              ? copy.saturdayDinner
              : turn.key === todayKey ? copy.todaysCook : copy.nextTurn;
            const name = turnName(turn, copy);
            const titleId = `turn-${turn.key}`;
            const dateLabel = formatCalendarDate(turn.date, language);
            return (
              <section
                key={turn.key}
                className="accent-soft flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3.5 sm:px-5"
                aria-labelledby={titleId}
              >
                <div>
                  <h2 id={titleId} className="text-xs font-semibold leading-relaxed sm:text-sm">{title}</h2>
                  {name ? (
                    <p className="mt-1 text-sm leading-relaxed">
                      <strong className="font-semibold">{name}</strong>
                      {" · "}{dateLabel}
                    </p>
                  ) : (
                    <p className="mt-1 text-sm">{roster ? copy.noTurns : copy.loadingRoster}</p>
                  )}
                </div>
                {name && (
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-label={copy.openIdeas(name, dateLabel)}
                    onClick={() => setSelectedDate(turn.date)}
                    className="primary-control inline-flex min-h-10 items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold"
                  >
                    <Utensils size={15} aria-hidden="true" />
                    {copy.suggestions}
                  </button>
                )}
              </section>
            );
          })}
        </div>

        <section className="calendar-panel overflow-hidden rounded-2xl border shadow-sm sm:rounded-3xl">
          <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-4 sm:px-6 sm:py-5">
            <h1 className="text-2xl font-semibold leading-snug sm:text-4xl" aria-live="polite">{monthLabel}</h1>
            <div className="flex items-center gap-1 sm:gap-2">
              <button
                type="button"
                onClick={goToToday}
                className="control mr-1 inline-flex min-h-9 items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-semibold sm:min-h-10 sm:px-3 sm:text-sm"
              >
                <CalendarDays size={15} aria-hidden="true" />
                {copy.goToToday}
              </button>
              <button
                type="button"
                onClick={() => setMonth((current) => startOfMonth(current, -1))}
                className="control grid size-9 place-items-center rounded-xl border sm:size-10"
                aria-label={copy.previousMonth}
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setMonth((current) => startOfMonth(current, 1))}
                className="control grid size-9 place-items-center rounded-xl border sm:size-10"
                aria-label={copy.nextMonth}
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="weekdays grid grid-cols-7 border-y">
            {getWeekdayLabels(language).map((day, index) => (
              <span
                key={day}
                className="weekday py-2 text-center text-[10px] font-semibold uppercase leading-relaxed sm:py-3 sm:text-xs"
                data-today={isViewingCurrentMonth && index === now.getDay()}
              >
                {day}
              </span>
            ))}
          </div>

          <div className="calendar-grid grid grid-cols-7">
            {calendarCells.map((cell) => {
              const isToday = cell.key === todayKey;
              const hasTurn = cell.isCurrentMonth && Boolean(cell.cook || cell.saturdayHost);
              const isOff = cell.isWeekend && !cell.saturdayHost;
              const name = turnName(cell, copy);
              const Cell = hasTurn ? "button" : "div";
              const buttonProps = hasTurn ? {
                type: "button",
                onClick: () => setSelectedDate(cell.date),
                "aria-haspopup": "dialog",
                "aria-label": copy.openIdeas(name, formatCalendarDate(cell.date, language, true)),
              } : {};

              return (
                <Cell
                  key={cell.key}
                  {...buttonProps}
                  aria-current={isToday ? "date" : undefined}
                  className="calendar-cell relative flex min-h-[64px] min-w-0 flex-col gap-1 border-r border-b p-1.5 text-start sm:min-h-24 sm:gap-2 sm:p-3"
                  data-outside={!cell.isCurrentMonth}
                  data-off={isOff}
                  data-saturday={cell.isCurrentMonth && Boolean(cell.saturdayHost)}
                  data-today={isToday}
                >
                  <span className="day-number grid size-5 shrink-0 place-items-center rounded-full text-[11px] font-semibold sm:size-7 sm:text-sm">
                    {formatNumber(cell.date.getDate(), language)}
                  </span>
                  {hasTurn && (
                    <span className="w-full text-center text-[10px] font-semibold leading-tight wrap-anywhere sm:text-sm lg:text-base">
                      {cell.saturdayHost && cell.saturdayHost !== "vision" ? (
                        <>
                          {copy[cell.saturdayHost]}
                          <span className="mt-0.5 block text-[9px] font-medium sm:text-xs">{copy.shineHouse}</span>
                        </>
                      ) : name}
                    </span>
                  )}
                  {cell.isCurrentMonth && isOff && (
                    <span className="muted w-full text-center text-[9px] leading-relaxed sm:text-xs">{copy.off}</span>
                  )}
                </Cell>
              );
            })}
          </div>
        </section>

        <footer className="calendar-panel mt-4 grid gap-4 rounded-2xl border p-4 shadow-sm sm:mt-5 sm:grid-cols-2 sm:gap-6 sm:p-6">
          <div>
            <h2 className="mb-1.5 text-sm font-semibold">{copy.rules}</h2>
            <p className="muted text-sm leading-relaxed">{copy.ruleIntro}</p>
            <p className="muted mt-1.5 text-sm leading-relaxed">{copy.ruleDetails}</p>
          </div>
          <div>
            <h2 className="mb-1.5 text-sm font-semibold">{copy.rotation}</h2>
            <p className="text-sm leading-relaxed">{members.map((member) => member.name).join(" → ") || (roster && copy.noTurns)}</p>
            <p className="muted mt-1.5 text-sm leading-relaxed">{copy.weekendSchedule}</p>
          </div>
        </footer>
      </section>

      {selectedCell && (selectedCell.cook || selectedCell.saturdayHost) && (
        <MealSuggestionModal
          key={selectedCell.key}
          language={language}
          cookName={turnName(selectedCell, copy)}
          dateKey={selectedCell.key}
          dateLabel={formatCalendarDate(selectedCell.date, language, true)}
          householdSize={selectedCell.cook ? members.length : undefined}
          groupMembers={roster?.[selectedCell.saturdayHost]}
          onClose={() => setSelectedDate(null)}
        />
      )}
    </main>
  );
}
