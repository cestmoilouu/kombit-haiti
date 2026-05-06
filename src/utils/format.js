// Formatting helpers

export const formatHTG = (amount) => {
  if (typeof amount !== 'number') return amount;
  return `${amount.toLocaleString('fr-HT')} HTG`;
};

export const greetingKey = (date = new Date()) => {
  const h = date.getHours();
  if (h < 12) return 'greetingMorning';
  if (h < 18) return 'greetingAfternoon';
  return 'greetingEvening';
};

export const haversineKm = (a, b) => {
  const R = 6371;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
};

export const estimateFare = (vehicleType, distanceKm) => {
  const minutes = Math.max(5, Math.round(distanceKm * 3));
  const fare = vehicleType.baseFare + vehicleType.perKm * distanceKm + vehicleType.perMin * minutes;
  return Math.max(vehicleType.minFare, Math.round(fare));
};
