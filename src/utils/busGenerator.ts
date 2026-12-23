import { BusRouteSchedule, CoachClass, Seat, BoardingPoint, DroppingPoint, RestStop } from '../types';
import { OPERATOR_BRANDS, INDIA_STATES_AND_UTS } from '../data/indiaBusDirectory';
import { cleanCityName, findCityEntry, getCityCoords, haversineKm, interpolateLatLng } from '../data/cityCoordinates';
import { sanitizeId } from './validation';

export function generateSeatsForCoach(coachClass: CoachClass, basePrice: number): Seat[] {
  const seats: Seat[] = [];
  
  if (coachClass === 'AC_SLEEPER_2_1' || coachClass === 'VOLVO_MULTI_AXLE_SLEEPER' || coachClass === 'EV_LUXURY_COACH') {
    // 2 decks: Lower & Upper
    // Lower Deck: 6 rows (Single Right window/aisle: L1..L6, Double Left: L7..L18)
    // Upper Deck: 6 rows (Single Right window/aisle: U1..U6, Double Left: U7..U18)
    const decks: ('lower' | 'upper')[] = ['lower', 'upper'];

    decks.forEach((deck) => {
      const prefix = deck === 'lower' ? 'L' : 'U';
      const deckMultiplier = deck === 'lower' ? 1.05 : 1.0; // Lower deck slightly preferred

      // Single Berth Column (Right Side - Window)
      for (let r = 1; r <= 6; r++) {
        const seatNum = `${prefix}-S${r}`;
        const isBooked = Math.random() < 0.45;
        const bookedGender = isBooked ? (Math.random() < 0.35 ? 'female' : 'male') : undefined;
        const isFemaleOnly = !isBooked && r === 2; // Row 2 single reserved for ladies
        const seatPrice = Math.round(basePrice * deckMultiplier * 1.1); // Single sleeper premium

        seats.push({
          id: seatNum,
          number: `${prefix}${r} (Single)`,
          deck,
          row: r,
          col: 3, // Right single
          type: 'sleeper',
          position: 'single',
          basePrice: seatPrice,
          price: seatPrice,
          isBooked,
          bookedGender,
          isFemaleOnly,
          isAvailable: !isBooked,
        });
      }

      // Double Berth Columns (Left Side - Window and Aisle)
      for (let r = 1; r <= 6; r++) {
        // Window Left
        const leftWindowNum = `${prefix}-W${r}`;
        const isBookedW = Math.random() < 0.5;
        const bookedGenderW = isBookedW ? (Math.random() < 0.4 ? 'female' : 'male') : undefined;
        const isFemaleOnlyW = !isBookedW && (r === 1 || r === 2);
        const priceW = Math.round(basePrice * deckMultiplier * 1.05);

        seats.push({
          id: leftWindowNum,
          number: `${prefix}${r}A (Win)`,
          deck,
          row: r,
          col: 1, // Window
          type: 'sleeper',
          position: 'window',
          basePrice: priceW,
          price: priceW,
          isBooked: isBookedW,
          bookedGender: bookedGenderW,
          isFemaleOnly: isFemaleOnlyW,
          isAvailable: !isBookedW,
        });

        // Aisle Left
        const leftAisleNum = `${prefix}-A${r}`;
        const isBookedA = Math.random() < 0.48;
        const bookedGenderA = isBookedA ? (bookedGenderW === 'female' ? 'female' : (Math.random() < 0.3 ? 'female' : 'male')) : undefined;
        const isFemaleOnlyA = !isBookedA && (r === 1 || r === 2);
        const priceA = Math.round(basePrice * deckMultiplier);

        seats.push({
          id: leftAisleNum,
          number: `${prefix}${r}B (Aisle)`,
          deck,
          row: r,
          col: 2, // Aisle
          type: 'sleeper',
          position: 'aisle',
          basePrice: priceA,
          price: priceA,
          isBooked: isBookedA,
          bookedGender: bookedGenderA,
          isFemaleOnly: isFemaleOnlyA,
          isAvailable: !isBookedA,
        });
      }
    });
  } else {
    // 2+2 Luxury Seater or RTC Express (Single lower deck, 10 rows of 4 seats = 40 seats)
    for (let r = 1; r <= 10; r++) {
      // Left 2 seats (A: Window, B: Aisle)
      ['A', 'B', 'C', 'D'].forEach((colLetter, colIdx) => {
        const seatNum = `${r}${colLetter}`;
        const isBooked = Math.random() < 0.52;
        const isWindow = colLetter === 'A' || colLetter === 'D';
        const position = isWindow ? 'window' : 'aisle';
        const price = isWindow ? Math.round(basePrice * 1.05) : basePrice;
        const isFemaleOnly = !isBooked && (r <= 2 && (colLetter === 'A' || colLetter === 'B'));

        seats.push({
          id: seatNum,
          number: `${r}${colLetter}`,
          deck: 'lower',
          row: r,
          col: colIdx + 1,
          type: 'seater',
          position,
          basePrice: price,
          price,
          isBooked,
          bookedGender: isBooked ? (Math.random() < 0.4 ? 'female' : 'male') : undefined,
          isFemaleOnly,
          isAvailable: !isBooked,
        });
      });
    }
  }

  return seats;
}

// Generate dynamic pricing updates based on real-time factors
export function calculateDynamicFare(basePrice: number, bookedRatio: number, isWeekend: boolean, hourOfDay: number): {
  currentFare: number;
  surgeMultiplier: number;
  surgeReason: string;
} {
  let multiplier = 1.0;
  let reason = 'Standard Base Fare';

  if (bookedRatio > 0.85) {
    multiplier += 0.22;
    reason = '⚡ High Demand Surge (>85% Booked)';
  } else if (bookedRatio > 0.70) {
    multiplier += 0.12;
    reason = '📈 Peak Filling Surge';
  } else if (bookedRatio < 0.30) {
    multiplier -= 0.08;
    reason = '🎁 Early Bird Saver Discount';
  }

  if (isWeekend) {
    multiplier += 0.08;
    if (reason === 'Standard Base Fare') reason = '🌴 Weekend Rush Rate';
  }

  // Evening overnight bus surge (departure between 19:00 - 23:00)
  if (hourOfDay >= 19 && hourOfDay <= 23) {
    multiplier += 0.05;
  }

  const roundedFare = Math.round((basePrice * multiplier) / 10) * 10;
  return {
    currentFare: roundedFare,
    surgeMultiplier: Number(multiplier.toFixed(2)),
    surgeReason: reason,
  };
}

export function generateSchedules(
  sourceCityRaw: string,
  destCityRaw: string,
  travelDate: string
): BusRouteSchedule[] {
  const sourceCity = cleanCityName(sourceCityRaw) || 'Ranchi';
  const destCity = cleanCityName(destCityRaw) || 'Jamshedpur';

  const srcEntry = findCityEntry(sourceCity);
  const dstEntry = findCityEntry(destCity);

  let sourceState = srcEntry?.state || 'India';
  let sourceStand = `${sourceCity} Central Bus Stand`;
  let destState = dstEntry?.state || 'India';
  let destStand = `${destCity} Central Bus Stand`;
  let sourceEnquiry = '1800-180-2025';

  const srcLow = sourceCity.toLowerCase();
  const dstLow = destCity.toLowerCase();
  let foundSrc = false;
  let foundDst = false;

  for (const st of INDIA_STATES_AND_UTS) {
    for (const b of st.majorBusStands) {
      const bCity = b.city.toLowerCase();
      if (!foundSrc && (bCity === srcLow || b.name.toLowerCase().includes(srcLow))) {
        sourceState = st.state;
        sourceStand = b.name;
        sourceEnquiry = b.enquiryPhone || sourceEnquiry;
        foundSrc = true;
      }
      if (!foundDst && (bCity === dstLow || b.name.toLowerCase().includes(dstLow))) {
        destState = st.state;
        destStand = b.name;
        foundDst = true;
      }
    }
  }

  // Real Haversine road distance estimate (1.24x road curvature factor)
  const srcCoord = getCityCoords(sourceCity);
  const dstCoord = getCityCoords(destCity);
  const nameHash = (sourceCity + destCity).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const airKm = haversineKm(srcCoord, dstCoord);
  const distanceKm = airKm > 5 ? Math.max(35, Math.round(airKm * 1.24)) : 120 + (nameHash % 240);
  const approxHours = Math.max(2, Math.round(distanceKm / 55) + (distanceKm > 180 ? 1 : 0));

  const schedules: BusRouteSchedule[] = [];

  const coachTypes: { class: CoachClass; name: string; base: number; amenities: string[] }[] = [
    {
      class: 'VOLVO_MULTI_AXLE_SLEEPER',
      name: 'Volvo 9600 Multi-Axle Premium Sleeper (2+1)',
      base: 850 + Math.round(distanceKm * 1.6),
      amenities: ['Individual 10" TV Screen', '220V Charging', 'Live GPS Tracking', 'WiFi', 'Snack Box', 'Blanket & Pillow', 'CCTV Security', 'Emergency Hammer'],
    },
    {
      class: 'EV_LUXURY_COACH',
      name: 'NueGo 100% Electric Ultra Silent AC Sleeper (2+1)',
      base: 799 + Math.round(distanceKm * 1.45),
      amenities: ['Zero Emission EV', 'Quiet Cabin', 'Air Purifier', 'USB-C Fast Charging', 'Emergency SOS', 'Reclining Berths', 'Bottled Mineral Water'],
    },
    {
      class: 'AC_SLEEPER_2_1',
      name: 'BharatBenz Luxury AC Sleeper (2+1)',
      base: 720 + Math.round(distanceKm * 1.35),
      amenities: ['Individual AC Vents', 'Reading Lamp', 'Charging Port', 'Spacious Luggage Boot', 'Air Suspension'],
    },
    {
      class: 'AC_SEATER_2_2',
      name: 'Scania Metrolink AC Semi-Sleeper Recliner (2+2)',
      base: 550 + Math.round(distanceKm * 1.15),
      amenities: ['Ergonomic Pushback Seats', 'Individual Footrest', 'AC Vents', 'Charging Sockets', 'Music System'],
    },
    {
      class: 'RTC_EXPRESS',
      name: 'State Superfast Non-Stop Express',
      base: 380 + Math.round(distanceKm * 0.85),
      amenities: ['Punctual Departure', 'Luggage Rack', 'Emergency Windows', 'Conductor Assistance'],
    },
  ];

  const departureSlots = [
    { dep: '06:30', arrPlus: approxHours, tag: 'Morning Express' },
    { dep: '11:00', arrPlus: approxHours + 1, tag: 'Daytime Non-Stop' },
    { dep: '17:30', arrPlus: approxHours, tag: 'Sunset Superfast' },
    { dep: '19:45', arrPlus: approxHours - 1, tag: 'Prime Night Sleeper' },
    { dep: '21:15', arrPlus: approxHours, tag: 'Overnight Luxury' },
    { dep: '22:30', arrPlus: approxHours, tag: 'Late Night Express' },
    { dep: '23:45', arrPlus: approxHours + 1, tag: 'Red-Eye Swift' },
  ];

  departureSlots.forEach((slot, idx) => {
    const coach = coachTypes[idx % coachTypes.length];
    const operator = OPERATOR_BRANDS[(nameHash + idx) % OPERATOR_BRANDS.length];
    
    // Calculate arrival time
    const [depH, depM] = slot.dep.split(':').map(Number);
    const extraMins = (idx * 15) % 45;
    const durHours = Math.max(1, slot.arrPlus);
    const arrTotalMinutes = depH * 60 + depM + durHours * 60 + extraMins;
    const arrH = Math.floor(arrTotalMinutes / 60) % 24;
    const arrM = arrTotalMinutes % 60;
    const arrTimeStr = `${String(arrH).padStart(2, '0')}:${String(arrM).padStart(2, '0')}`;
    const durationStr = `${durHours}h ${extraMins}m`;

    const seats = generateSeatsForCoach(coach.class, coach.base);
    const bookedCount = seats.filter(s => s.isBooked).length;
    const totalCount = seats.length;
    const bookedRatio = bookedCount / totalCount;

    const dateObj = new Date(travelDate);
    const isWeekend = dateObj.getDay() === 0 || dateObj.getDay() === 6;
    const dynamicPricing = calculateDynamicFare(coach.base, bookedRatio, isWeekend, depH);

    // Update seat prices to match dynamic fare
    seats.forEach(s => {
      s.price = Math.round(s.basePrice * dynamicPricing.surgeMultiplier);
    });

    const boardingPoints: BoardingPoint[] = [
      {
        id: `bp-1-${idx}`,
        name: `${sourceStand} (Bay #${(idx % 12) + 1})`,
        landmark: 'Main Concourse Platform',
        time: slot.dep,
        address: `${sourceStand}, ${sourceCity}`,
        contactNumber: sourceEnquiry,
      },
      {
        id: `bp-2-${idx}`,
        name: `${sourceCity} Toll Plaza / Ring Road Bypass`,
        landmark: 'Near Highway Flyover Exit',
        time: `${String((depH + (depM + 35 >= 60 ? 1 : 0)) % 24).padStart(2, '0')}:${String((depM + 35) % 60).padStart(2, '0')}`,
        address: `National Highway Bypass, ${sourceCity}`,
      },
      {
        id: `bp-3-${idx}`,
        name: `${sourceCity} Metro / Outer Ring Junction`,
        landmark: 'Opposite Metro Pillar #42',
        time: `${String((depH + (depM + 55 >= 60 ? 1 : 0)) % 24).padStart(2, '0')}:${String((depM + 55) % 60).padStart(2, '0')}`,
        address: `Outer Ring Rd, ${sourceCity}`,
      },
    ];

    const droppingPoints: DroppingPoint[] = [
      {
        id: `dp-1-${idx}`,
        name: `${destCity} Highway Toll / Outer Bypass`,
        landmark: 'Before City Entrance Toll Plaza',
        time: `${String((arrH - 1 + 24) % 24).padStart(2, '0')}:${String(arrM).padStart(2, '0')}`,
        address: `NH Express Junction, ${destCity}`,
      },
      {
        id: `dp-2-${idx}`,
        name: `${destStand} (Terminal Bay #${(idx % 8) + 1})`,
        landmark: 'Central Arrival Bay',
        time: arrTimeStr,
        address: `${destStand}, ${destCity}`,
      },
    ];

    const restStops: RestStop[] = [
      {
        name: 'Grand Highway Plaza Food Court & Rest Area',
        type: 'Dinner',
        durationMinutes: 30,
        time: `${String((depH + 3) % 24).padStart(2, '0')}:15`,
        amenities: ['Hygienic Washrooms', 'Pure Veg & Non-Veg Multi-Cuisine', 'Tea & Coffee Stalls', 'Medical First Aid'],
      },
      {
        name: 'Morning Express Highway Refreshment Halt',
        type: 'Tea & Snacks',
        durationMinutes: 15,
        time: `${String((depH + 7) % 24).padStart(2, '0')}:45`,
        amenities: ['Fresh Tea', 'Clean Restrooms', 'Packaged Snacks'],
      },
    ];

    const statePrefix =
      INDIA_STATES_AND_UTS.find((s) => s.state === sourceState)?.code?.slice(0, 2).toUpperCase() ||
      sourceState.slice(0, 2).toUpperCase();
    const busNumber = `${statePrefix}-${Math.floor(10 + Math.random() * 89)}-${String.fromCharCode(65 + (idx % 26))}${String.fromCharCode(66 + (idx % 26))}-${Math.floor(1000 + Math.random() * 8999)}`;
    const liveProgress = Math.min(0.82, Math.max(0.18, 0.28 + idx * 0.08));
    const livePos = interpolateLatLng(srcCoord, dstCoord, liveProgress);
    const routeKey = sanitizeId(`bus-sch-${idx}-${sourceCity.toLowerCase()}-${destCity.toLowerCase()}`);

    schedules.push({
      id: routeKey,
      busNumber,
      operator: {
        id: `op-${operator.name.replace(/\s+/g, '-').toLowerCase()}`,
        name: operator.name,
        type: operator.type,
        rating: operator.rating,
        totalRatings: operator.totalRatings,
        isVerified: operator.isVerified,
        stateCode: operator.stateCode,
      },
      coachName: coach.name,
      coachClass: coach.class,
      sourceCity,
      sourceState,
      sourceStand,
      destCity,
      destState,
      destStand,
      departureTime: slot.dep,
      arrivalTime: arrTimeStr,
      duration: durationStr,
      distanceKm,
      baseFare: coach.base,
      currentFare: dynamicPricing.currentFare,
      surgeMultiplier: dynamicPricing.surgeMultiplier,
      surgeReason: dynamicPricing.surgeReason,
      availableSeatsCount: totalCount - bookedCount,
      totalSeatsCount: totalCount,
      isFastFilling: bookedRatio > 0.75,
      amenities: coach.amenities,
      boardingPoints,
      droppingPoints,
      restStops,
      seats,
      liveStatus: {
        currentLocation: `NH Corridor, ${(distanceKm * liveProgress).toFixed(0)} km from ${sourceCity}`,
        latitude: livePos.lat,
        longitude: livePos.lng,
        speedKmph: 68 + (idx % 4) * 4,
        delayMinutes: idx % 3 === 0 ? 0 : (idx * 4),
        status: idx % 3 === 0 ? 'On Time' : 'Delayed',
        lastUpdated: '2 mins ago (GPS Live)',
        nextStop: `${destCity} Highway Approach Plaza`,
        nextStopEta: `${Math.max(12, Math.round(distanceKm * (1 - liveProgress) * 0.4))} mins`,
        driverName: ['Rajesh Kumar', 'Suresh Sharma', 'Vikram Singh', 'Manoj Gowda', 'Anand Patel'][idx % 5],
        driverPhone: '+91 98765 43210',
      },
    });
  });

  return schedules;
}
