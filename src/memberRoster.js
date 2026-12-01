const rosterKeys = ["weekday", "group1", "group2"];
const emptyRosters = { weekday: [], group1: [], group2: [] };

function readMembers(value) {
  const members = [];
  if (!Array.isArray(value)) return { members, invalid: value !== undefined };

  const ids = new Set();
  let invalid = false;
  for (const entry of value) {
    const id = typeof entry?.id === "string" || typeof entry?.id === "number"
      ? String(entry.id).trim()
      : "";
    const name = [entry?.displayName, entry?.shortName, entry?.name]
      .find((candidate) => typeof candidate === "string" && candidate.trim())?.trim();
    if (!id || !name || ids.has(id)) {
      invalid = true;
      continue;
    }
    ids.add(id);
    members.push({ id, name });
  }
  return { members, invalid };
}

export function parseMemberRoster(source) {
  let data;
  try {
    data = JSON.parse(source.trim());
  } catch {
    return { ...emptyRosters, error: "invalidRosterJson" };
  }

  if (Array.isArray(data)) data = { weekday: data };
  if (!data || typeof data !== "object" || !rosterKeys.some((key) => Object.hasOwn(data, key))) {
    return { ...emptyRosters, error: "invalidRosterEntries" };
  }

  const roster = {};
  let error;
  for (const key of rosterKeys) {
    const { members, invalid } = readMembers(data[key]);
    roster[key] = members;
    if (invalid) error = "invalidRosterEntries";
  }
  return { ...roster, error };
}
