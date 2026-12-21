// Généré par tools/build-timetable.mjs (npm run timetable). Ne pas modifier à la main.
// Horaires théoriques du soir, bus de jour (GTFS statique de TBM, version 21/12/2026-04:51) :
// courses qui passent après 17 h, 61 lignes, du 2026-12-21 au 2027-01-10.
// Lus par js/core/timetable.js. Heures en secondes depuis « midi moins 12 h » du jour de service
// (convention GTFS ; au-delà de 24 h, la nuit suivante).
//   days  : jour de service → type de jour, dont les courses sont dans day-<type>.js :
//     patterns : [route_id, sens, [quais…]] (ligne SIRI : bordeaux:Line:<route_id>:LOC)
//     profiles : écarts en secondes entre deux quais successifs
//     trips    : [trip_id, motif, profil, départ du premier quai] (course SIRI : bordeaux:ServiceJourney:<trip_id>:LOC)
// Quais : identifiants GTFS (ref SIRI : bordeaux:StopPoint:BP:<quai>:LOC) ; leurs noms viennent des
// arrêts du mode, déjà chargés.

export default {
  generatedAt: "2026-12-21",
  feedVersion: "21/12/2026-04:51",
  timeZone: "Europe/Paris",
  nextDay: false, // le soir a aussi besoin du lendemain (bus de nuit rangés sur le jour du matin)
  firstDay: "2026-12-21",
  lastDay: "2027-01-10",
  days: {"2026-12-21":0,"2026-12-22":1,"2026-12-23":2,"2026-12-24":3,"2026-12-25":4,"2026-12-26":5,"2026-12-27":6,"2026-12-28":7,"2026-12-29":8,"2026-12-30":7,"2026-12-31":9,"2027-01-01":10,"2027-01-02":11,"2027-01-03":12,"2027-01-04":13,"2027-01-05":14,"2027-01-06":15,"2027-01-07":16,"2027-01-08":17,"2027-01-09":18,"2027-01-10":19},
};
