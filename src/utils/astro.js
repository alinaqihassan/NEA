// Written based on https://aa.usno.navy.mil/faq/sun_approx

function j2000(jd) { // Convert Julian date to J2000 date based on the millenium epoch
    return jd-2451545.0
}

function rad(deg) {
    return deg / 180 * Math.PI
}

function deg(rad) {
    return rad / Math.PI * 180
}

function sun_ra_decl(D) { // Sun Right Ascension and Declination
    g = 357.529 + 0.98560028*D // Sun mean anomaly
    q = 280.459 + 0.98564736*D // Sun mean longitude
    L = q + 1.915*Math.sin(rad(g)) + 0.020*Math.sin(rad(2*g)) // Geocentric apparent ecliptic longitude of the Sun (adjusted for aberration)
    b = 0 // Approximate ecliptic latitude
    R = 1.00014 - 0.01671*Math.cos(rad(g)) - 0.00014*Math.cos(rad(2*g)) // The distance of the Sun from the Earth in astronomical units
    e = 23.439 - 0.00000036*D // Mean obliquity of the ecliptic in degrees
    RA = deg(Math.atan2(Math.cos(rad(e))*Math.sin(rad(L)),Math.cos(rad(L)))) // Right ascension in degrees
    d = deg(Math.asin(Math.sin(rad(e))*Math.sin(rad(L)))) // Declination in degrees
    return String(RA) + "  " + String(d)
}

console.log(sun_ra_decl(0))