// Venue dataset – these are real proposed Brisbane 2032 venues
const venues = [
  {
    id: 1,
    name: 'Victoria Park Stadium',
    sport: 'Athletics, Opening & Closing Ceremonies',
    lat: -27.455,
    lng: 153.025,
    accessible: true,
    description: 'New 63,000-seat Olympic stadium in Victoria Park.'
  },
  {
    id: 2,
    name: 'National Aquatic Centre',
    sport: 'Swimming, Diving, Water Polo',
    lat: -27.453,
    lng: 153.028,
    accessible: true,
    description: 'New 25,000-seat aquatic centre.'
  },
  {
    id: 3,
    name: 'Queensland Tennis Centre',
    sport: 'Tennis',
    lat: -27.525,
    lng: 153.011,
    accessible: true,
    description: 'Existing facility, upgraded for 2032.'
  },
  {
    id: 4,
    name: 'RNA Showgrounds',
    sport: 'Equestrian, Basketball',
    lat: -27.449,
    lng: 153.035,
    accessible: false,
    description: 'Historic showgrounds, hosting multiple sports.'
  },
  {
    id: 5,
    name: 'Logan Indoor Sports Centre',
    sport: 'Badminton, Table Tennis',
    lat: -27.643,
    lng: 153.108,
    accessible: true,
    description: 'New indoor arena in Logan.'
  },
  {
    id: 6,
    name: 'Gold Coast Convention Centre',
    sport: 'Weightlifting, Fencing',
    lat: -28.016,
    lng: 153.399,
    accessible: true,
    description: 'Existing venue, upgraded for Olympic use.'
  },
  {
    id: 7,
    name: 'Sunshine Coast Stadium',
    sport: 'Football Preliminaries',
    lat: -26.680,
    lng: 153.102,
    accessible: false,
    description: 'Outdoor stadium hosting football matches.'
  }
];

// Get a random crowd level
function getCrowdLevel() {
  const levels = ['Low', 'Medium', 'High'];
  return levels[Math.floor(Math.random() * levels.length)];
}