import { nearestRegion } from './geo.js'

const OVERHEAD = 50 // darunter: mehr Overhead als Polylux → Wessi, sonst Ossi
const WEST_REGIONS = new Set([
  'Hamburg & Norddeutschland',
  'Nordwesten (Bremen/Hannover)',
  'Nordhessen & Südniedersachsen',
  'Rheinland & Ruhrgebiet',
  'Rhein-Main & Südwest',
  'Franken',
  'Baden-Württemberg',
  'München & Oberbayern',
])

const TEMPLATES = {
  'Sugar-Wessi': "Du bist im Westen zu Hause, hast vielleicht nicht allzu viel Berührung mit dem Osten, aber dafür ein großes Herz und ein noch größeres Solidaritätsgefühl. Du weißt, dass die Lebensrealitäten zwischen Elbe und Oder manchmal etwas anders aussehen als in deinem gut sanierten Altbau in Frankfurt/Main oder München und dich beschleicht manchmal das Gefühl, dass es im Osten noch ein bisschen mehr Unterstützung braucht. Du weißt vielleicht nicht genau, wo Sachsen-Anhalt liegt oder was ein Polylux ist, aber eins weißt du sicher: Antifaschistische Strukturen brauchen Rückhalt und manchmal eben auch ein bisschen Kleingeld und Aufmerksamkeit. Ob aus Solidarität oder Verbundenheit: Mit deinem Geld oder anderweitigem Einsatz kannst du jetzt Projekte unterstützen, die vor Ort etwas bewegen. Support your favourite Ost-Antifa! ❤️",
  'Soli-Ossi': "Dein Herz schlägt im Osten. Egal ob zugezogen oder hier geboren und geblieben: Du packst fleißig mit an beim Aufbau und Erhalt antifaschistischer Strukturen im Osten. Ob Quedlinburg, Glauchau oder Strausberg: In der ehemaligen Zone fühlst du dich einfach am wohlsten. Du schwelgst mit deinen Genoss*innen in alten Zeiten, erzählst die wildesten Jugendweihe-Geschichten und weißt genau, dass Vita Cola am besten schmeckt und in welchen Kneipen es den guten Soplica gibt. Egal woher das Geld kommt, zufällig auf der Straße gefunden, von den Wessi-Freund*innen zugesteckt oder beim ein oder anderen wirtschaftlichen Aufschwung doch irgendwie verdient: Du kannst es jetzt in die Projekte stecken, die direkt vor deiner Haustür liegen. Support your local Antifa! ❤️",
  'Süßmaus-Wossi': "Es wohnen zwei Seelen in deiner Brust: ein bisschen Wessi, ein bisschen Ossi und auf jeden Fall eine süße Maus mit einem großen Herz für Antifas. Vielleicht bist du irgendwann in den Osten gezogen und hast hier deine neue Heimat gefunden, vielleicht bist du regelmäßig zwischen Ost und West unterwegs oder hast einfach verstanden, dass Solidarität keine Postleitzahl kennt. Du fühlst dich überall ein bisschen zu Hause und weißt: Antifaschistische Strukturen brauchen überall Unterstützung, egal ob mit Zeit, Tatkraft oder ein paar Euro. Support all Antifas, du Süßmaus! ❤️"
}

/** Wohin zeigt der Karten-Klick: West-Region oder nicht? */
function clicksWest(answers) {
  if (!answers.location) return false
  return WEST_REGIONS.has(nearestRegion(answers.location).name)
}

export function generateProfile(answers) {
  const west = clicksWest(answers)
  const overhead = answers.selfLoc < OVERHEAD // mehr Overhead als Polylux

  let label
  if (overhead && west) {
    label = 'Sugar-Wessi'
  } else if (!overhead && !west) {
    label = 'Soli-Ossi'
  } else {
    label = 'Süßmaus-Wossi'
  }

  const bio = TEMPLATES[label];

  return { label, bio }
}
