/**
 * Gemeinsame Helfer für die Quiz-Fragen (reine Funktionen, keine UI).
 */

/** Marker mit dem `at`-Wert, der `value` am nächsten liegt. */
export function nearestMarker(markers, value) {
  return markers.reduce((a, b) => (Math.abs(a.at - value) < Math.abs(b.at - value) ? a : b))
}
