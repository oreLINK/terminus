// Généré par tools/build-timetable.mjs (npm run timetable). Ne pas modifier à la main.
// Horaires théoriques du soir, bus de jour (GTFS statique de TBM, version 07/12/2026-04:51) :
// courses qui passent après 17 h, 61 lignes, du 2026-12-07 au 2026-12-27.
// Lus par js/core/timetable.js. Heures en secondes depuis « midi moins 12 h » du jour de service
// (convention GTFS ; au-delà de 24 h, la nuit suivante).
//   days  : jour de service → type de jour, dont les courses sont dans day-<type>.js :
//     patterns : [route_id, sens, [quais…]] (ligne SIRI : bordeaux:Line:<route_id>:LOC)
//     profiles : écarts en secondes entre deux quais successifs
//     trips    : [trip_id, motif, profil, départ du premier quai] (course SIRI : bordeaux:ServiceJourney:<trip_id>:LOC)
// Quais : identifiants GTFS (ref SIRI : bordeaux:StopPoint:BP:<quai>:LOC) ; leurs noms viennent des
// arrêts du mode, déjà chargés.

export default {
  generatedAt: "2026-12-07",
  feedVersion: "07/12/2026-04:51",
  timeZone: "Europe/Paris",
  nextDay: false, // le soir a aussi besoin du lendemain (bus de nuit rangés sur le jour du matin)
  firstDay: "2026-12-07",
  lastDay: "2026-12-27",
  days: {"2026-12-07":0,"2026-12-08":1,"2026-12-09":2,"2026-12-10":3,"2026-12-11":4,"2026-12-12":5,"2026-12-13":6,"2026-12-14":7,"2026-12-15":8,"2026-12-16":9,"2026-12-17":10,"2026-12-18":11,"2026-12-19":12,"2026-12-20":13,"2026-12-21":14,"2026-12-22":14,"2026-12-23":14,"2026-12-24":15,"2026-12-25":16,"2026-12-26":17,"2026-12-27":18},
};
