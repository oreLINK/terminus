// Généré par tools/build-timetable.mjs (npm run timetable). Ne pas modifier à la main.
// Horaires théoriques du soir, tram (GTFS statique de TBM, version 07/12/2026-04:51) :
// courses qui passent après 17 h, 6 lignes, du 2026-12-07 au 2026-12-27.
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
  days: {"2026-12-07":0,"2026-12-08":1,"2026-12-09":1,"2026-12-10":2,"2026-12-11":2,"2026-12-12":3,"2026-12-13":4,"2026-12-14":5,"2026-12-15":5,"2026-12-16":5,"2026-12-17":6,"2026-12-18":6,"2026-12-19":3,"2026-12-20":4,"2026-12-21":7,"2026-12-22":7,"2026-12-23":7,"2026-12-24":8,"2026-12-25":4,"2026-12-26":3,"2026-12-27":4},
};
