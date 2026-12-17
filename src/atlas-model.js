(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.WordWaifuAtlasModel = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  const MOMENTS = Object.freeze({ chapter1: 1, chapter5: 5, chapter12: 12, now: 9999 });
  function timeOrder(value) {
    return Object.prototype.hasOwnProperty.call(MOMENTS, value) ? MOMENTS[value] : 9999;
  }
  function resolveLocation(locationId, locationsById, fallbackLocations) {
    if (locationsById) return locationsById.get(locationId) || null;
    return Array.isArray(fallbackLocations)
      ? fallbackLocations.find((location) => location && location.id === locationId) || null
      : null;
  }
  function characterLocationAt(character, time, locationsById = null, fallbackLocations = []) {
    if (!character || !Array.isArray(character.locationHistory)) return null;
    const moment = timeOrder(time);
    const match = character.locationHistory.reduce((best, entry) => {
      if (!entry || typeof entry !== "object" || typeof entry.locationId !== "string") return best;
      const from = timeOrder(entry.from);
      const to = entry.to === "now" ? 9999 : timeOrder(entry.to);
      if (moment < from || moment > to) return best;
      return !best || from >= timeOrder(best.from) ? entry : best;
    }, null);
    return match ? resolveLocation(match.locationId, locationsById, fallbackLocations) : null;
  }
  function charactersAt(characters, locationId, time = "now", locationsById = null, fallbackLocations = []) {
    if (!Array.isArray(characters)) return [];
    return characters.filter((character) =>
      characterLocationAt(character, time, locationsById, fallbackLocations)?.id === locationId);
  }
  function characterCountsByLocation(characters, time = "now", locationsById = null, fallbackLocations = []) {
    const counts = new Map();
    if (!Array.isArray(characters)) return counts;
    characters.forEach((character) => {
      const location = characterLocationAt(character, time, locationsById, fallbackLocations);
      if (location) counts.set(location.id, (counts.get(location.id) || 0) + 1);
    });
    return counts;
  }
  return Object.freeze({ timeOrder, characterLocationAt, charactersAt, characterCountsByLocation });
});
