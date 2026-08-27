import { StateBusStandInfo } from '../types';

export const INDIA_STATES_AND_UTS: StateBusStandInfo[] = [
  // 28 STATES
  {
    state: 'Andhra Pradesh',
    type: 'STATE',
    code: 'AP',
    capital: 'Amaravati / Vijayawada',
    rtcName: 'APSRTC',
    rtcFullName: 'Andhra Pradesh State Road Transport Corporation',
    majorBusStands: [
      { name: 'Pandit Nehru Bus Station (PNBS)', city: 'Vijayawada', code: 'PNBS', enquiryPhone: '0866-2570005', platforms: 62, amenities: ['AC Waiting Hall', 'Dormitory', 'Food Court', 'Free WiFi', 'Cloak Room'], connectingStates: ['Telangana', 'Tamil Nadu', 'Karnataka', 'Odisha'] },
      { name: 'Dwaraka Bus Station (RTC Complex)', city: 'Visakhapatnam', code: 'VSPB', enquiryPhone: '0891-2746400', platforms: 45, amenities: ['Rest Area', 'Cafeteria', 'Digital Display', 'Cloak Room'], connectingStates: ['Odisha', 'West Bengal', 'Telangana'] },
      { name: 'Tirupati Central Bus Station (CBS)', city: 'Tirupati', code: 'TPTY', enquiryPhone: '0877-2225333', platforms: 50, amenities: ['24x7 Information Counter', 'Pilgrim Locker Room', 'Canteen'], connectingStates: ['Tamil Nadu', 'Karnataka', 'Telangana'] },
      { name: 'NTR Bus Station', city: 'Guntur', code: 'GNT', enquiryPhone: '0863-2234050', platforms: 36, amenities: ['Waiting Room', 'Tea Stalls', 'Medical Aid'], connectingStates: ['Telangana', 'Tamil Nadu'] },
    ]
  },
  {
    state: 'Arunachal Pradesh',
    type: 'STATE',
    code: 'AR',
    capital: 'Itanagar',
    rtcName: 'APSTS',
    rtcFullName: 'Arunachal Pradesh State Transport Services',
    majorBusStands: [
      { name: 'Itanagar ISBT Complex', city: 'Itanagar', code: 'ITA', enquiryPhone: '0360-2212263', platforms: 14, amenities: ['Waiting Hall', 'Information Desk', 'Mountain Gear Storage'], connectingStates: ['Assam', 'Meghalaya'] },
      { name: 'Naharlagun Bus Terminal', city: 'Naharlagun', code: 'NHLN', enquiryPhone: '0360-2244243', platforms: 12, amenities: ['Ticket Counter', 'Tea Stall', 'CCTV'], connectingStates: ['Assam'] },
      { name: 'Pasighat Bus Station', city: 'Pasighat', code: 'PSG', enquiryPhone: '0368-2222241', platforms: 10, amenities: ['Waiting Area', 'Local Transit Desk'], connectingStates: ['Assam'] },
    ]
  },
  {
    state: 'Assam',
    type: 'STATE',
    code: 'AS',
    capital: 'Dispur / Guwahati',
    rtcName: 'ASTC',
    rtcFullName: 'Assam State Transport Corporation',
    majorBusStands: [
      { name: 'Inter-State Bus Terminal (ISBT) Betkuchi', city: 'Guwahati', code: 'GHY-ISBT', enquiryPhone: '0361-2270057', platforms: 48, amenities: ['AC Lounges', 'Multi-cuisine Food Court', '24x7 Security', 'Luggage Cloakroom'], connectingStates: ['Meghalaya', 'Arunachal Pradesh', 'Nagaland', 'Tripura', 'West Bengal'] },
      { name: 'Paltan Bazar ASTC Station', city: 'Guwahati', code: 'PLTN', enquiryPhone: '0361-2730561', platforms: 22, amenities: ['Direct Railway Connectivity', 'Ticket Reservation Hub'], connectingStates: ['Meghalaya', 'West Bengal'] },
      { name: 'Silchar ASTC Bus Terminus', city: 'Silchar', code: 'SLC', enquiryPhone: '03842-262100', platforms: 20, amenities: ['Waiting Room', 'Tea stalls'], connectingStates: ['Tripura', 'Mizoram', 'Manipur'] },
      { name: 'Dibrugarh Chowkidinghee Bus Stand', city: 'Dibrugarh', code: 'DBR', enquiryPhone: '0373-2320144', platforms: 18, amenities: ['Waiting Hall', 'Express Counter'], connectingStates: ['Arunachal Pradesh'] },
    ]
  },
  {
    state: 'Bihar',
    type: 'STATE',
    code: 'BR',
    capital: 'Patna',
    rtcName: 'BSRTC',
    rtcFullName: 'Bihar State Road Transport Corporation',
    majorBusStands: [
      { name: 'Pataliputra Bus Terminal (ISBT Bairiya)', city: 'Patna', code: 'PAT-ISBT', enquiryPhone: '0612-2222253', platforms: 60, amenities: ['Modern AC Concourse', 'Food Plaza', 'Luggage Trolleys', 'EV Charging Bays'], connectingStates: ['Uttar Pradesh', 'Jharkhand', 'West Bengal', 'Nepal Border'] },
      { name: 'Bankipore Bus Stand (Gandhi Maidan)', city: 'Patna', code: 'BNKP', enquiryPhone: '0612-2223842', platforms: 30, amenities: ['City Bus Hub', 'Inter-district Counters'], connectingStates: ['Jharkhand', 'Uttar Pradesh'] },
      { name: 'Muzaffarpur Bairia Bus Stand', city: 'Muzaffarpur', code: 'MZP', enquiryPhone: '0621-2242135', platforms: 28, amenities: ['Waiting Hall', 'Cloakroom', 'Snack Corners'], connectingStates: ['Nepal', 'West Bengal', 'Uttar Pradesh'] },
      { name: 'Gaya Government Bus Stand', city: 'Gaya', code: 'GAY', enquiryPhone: '0631-2220455', platforms: 24, amenities: ['Pilgrim Rest Hall', 'Tourist Info Hub'], connectingStates: ['Jharkhand', 'Uttar Pradesh'] },
    ]
  },
  {
    state: 'Chhattisgarh',
    type: 'STATE',
    code: 'CG',
    capital: 'Raipur',
    rtcName: 'CGSTRC',
    rtcFullName: 'Chhattisgarh State Transport Services',
    majorBusStands: [
      { name: 'Sri Balaji Hi-Tech ISBT Bhatagaon', city: 'Raipur', code: 'RPR-ISBT', enquiryPhone: '0771-2423321', platforms: 42, amenities: ['Executive Lounge', 'Shopping Arcade', 'Food Court', 'Medical Aid'], connectingStates: ['Maharashtra', 'Odisha', 'Madhya Pradesh', 'Jharkhand'] },
      { name: 'Bilaspur Hi-Tech Bus Stand (Tifra)', city: 'Bilaspur', code: 'BSP', enquiryPhone: '07752-224411', platforms: 32, amenities: ['Waiting Room', 'CCTV', 'Canteen'], connectingStates: ['Madhya Pradesh', 'Odisha'] },
      { name: 'Durg-Bhilai Central Bus Terminal', city: 'Durg', code: 'DRG', enquiryPhone: '0788-2322300', platforms: 25, amenities: ['Passenger Lounge', 'Parking'], connectingStates: ['Maharashtra', 'Madhya Pradesh'] },
    ]
  },
  {
    state: 'Goa',
    type: 'STATE',
    code: 'GA',
    capital: 'Panaji',
    rtcName: 'KTC',
    rtcFullName: 'Kadamba Transport Corporation Ltd',
    majorBusStands: [
      { name: 'Kadamba Bus Terminus (KTC Panjim)', city: 'Panaji', code: 'PNJ-KTC', enquiryPhone: '0832-2438034', platforms: 35, amenities: ['Tourist Help Desk', 'AC Waiting Area', 'Cloakroom', 'Taxi Stand'], connectingStates: ['Maharashtra', 'Karnataka', 'Telangana'] },
      { name: 'Margao KTC Bus Stand', city: 'Margao', code: 'MRG-KTC', enquiryPhone: '0832-2714660', platforms: 30, amenities: ['Express Counter', 'Luggage Desk', 'Café'], connectingStates: ['Karnataka', 'Maharashtra'] },
      { name: 'Mapusa Bus Stand', city: 'Mapusa', code: 'MPS', enquiryPhone: '0832-2250220', platforms: 20, amenities: ['North Goa Beach Connectivity', 'Information Board'], connectingStates: ['Maharashtra'] },
    ]
  },
  {
    state: 'Gujarat',
    type: 'STATE',
    code: 'GJ',
    capital: 'Gandhinagar / Ahmedabad',
    rtcName: 'GSRTC',
    rtcFullName: 'Gujarat State Road Transport Corporation',
    majorBusStands: [
      { name: 'Gita Mandir Central Bus Station (GSRTC Hub)', city: 'Ahmedabad', code: 'ADI-GTR', enquiryPhone: '1800-233-6655', platforms: 55, amenities: ['Airport-like Lounges', 'Multiplex & Mall', 'EV Charging Hub', 'Dormitories'], connectingStates: ['Rajasthan', 'Maharashtra', 'Madhya Pradesh', 'Delhi'] },
      { name: 'Vadodara Central Bus Station (Ved Transcube)', city: 'Vadodara', code: 'BRC-CBS', enquiryPhone: '0265-2423321', platforms: 45, amenities: ['5-Star AC Lounge', 'Retail Mall', 'Food Mall', '24x7 Medical Room'], connectingStates: ['Maharashtra', 'Rajasthan', 'Madhya Pradesh'] },
      { name: 'Surat Central Bus Station', city: 'Surat', code: 'ST-CBS', enquiryPhone: '0261-2422020', platforms: 40, amenities: ['Modern Waiting Hall', 'Cloak Room', 'Ticket Vending Kiosks'], connectingStates: ['Maharashtra', 'Rajasthan', 'Goa'] },
      { name: 'Rajkot GSRTC Bus Port', city: 'Rajkot', code: 'RJT-CBS', enquiryPhone: '0281-2224151', platforms: 38, amenities: ['Commercial Hub', 'AC Lounges', 'Canteen'], connectingStates: ['Rajasthan', 'Maharashtra'] },
    ]
  },
  {
    state: 'Haryana',
    type: 'STATE',
    code: 'HR',
    capital: 'Chandigarh',
    rtcName: 'Haryana Roadways',
    rtcFullName: 'Haryana State Transport',
    majorBusStands: [
      { name: 'Gurugram Rajiv Chowk & ISBT', city: 'Gurugram', code: 'GGN-ISBT', enquiryPhone: '0124-2320222', platforms: 35, amenities: ['Metro Interconnect', 'AC Waiting Area', 'Cloak Room'], connectingStates: ['Delhi', 'Rajasthan', 'Punjab', 'Uttar Pradesh'] },
      { name: 'Faridabad NIT Bus Stand', city: 'Faridabad', code: 'FBD', enquiryPhone: '0129-2415678', platforms: 25, amenities: ['Waiting Rooms', 'Food stalls'], connectingStates: ['Delhi', 'Uttar Pradesh', 'Rajasthan'] },
      { name: 'Ambala Cantt General Bus Stand', city: 'Ambala', code: 'UMB', enquiryPhone: '0171-2640248', platforms: 30, amenities: ['Grand Trunk Road Hub', '24x7 Canteen', 'Railway Transit'], connectingStates: ['Punjab', 'Himachal Pradesh', 'Chandigarh', 'Delhi', 'Jammu & Kashmir'] },
      { name: 'Panipat Bus Stand', city: 'Panipat', code: 'PNP', enquiryPhone: '0180-2640476', platforms: 22, amenities: ['Dhaba Plaza', 'Express Reservation Desk'], connectingStates: ['Delhi', 'Punjab', 'Himachal Pradesh'] },
    ]
  },
  {
    state: 'Himachal Pradesh',
    type: 'STATE',
    code: 'HP',
    capital: 'Shimla',
    rtcName: 'HRTC',
    rtcFullName: 'Himachal Road Transport Corporation (Himgaurav / Himsuta)',
    majorBusStands: [
      { name: 'Shimla ISBT Tutikandi', city: 'Shimla', code: 'SML-ISBT', enquiryPhone: '0177-2656326', platforms: 30, amenities: ['Heated Lounges', 'Multi-level Parking', 'Tourist Reception Centre', 'Himachali Emporium'], connectingStates: ['Delhi', 'Chandigarh', 'Punjab', 'Haryana', 'Uttarakhand'] },
      { name: 'Manali Private & HRTC Bus Stand', city: 'Manali', code: 'MNL-BS', enquiryPhone: '01902-252323', platforms: 20, amenities: ['Snow Route Gear Help', 'AC Volvo Bays', 'Overnight Luggage Room'], connectingStates: ['Delhi', 'Chandigarh', 'Punjab', 'Ladakh'] },
      { name: 'Dharamshala & Mcleodganj Bus Stand', city: 'Dharamshala', code: 'DHM-BS', enquiryPhone: '01892-224903', platforms: 18, amenities: ['Tourist Info Hub', 'Scenic Cafe', 'Cloakroom'], connectingStates: ['Delhi', 'Punjab', 'Chandigarh'] },
      { name: 'Mandi HRTC Bus Terminal', city: 'Mandi', code: 'MND', enquiryPhone: '01905-235538', platforms: 22, amenities: ['Highland transit hub', 'Food Court'], connectingStates: ['Delhi', 'Chandigarh', 'Punjab'] },
    ]
  },
  {
    state: 'Jharkhand',
    type: 'STATE',
    code: 'JH',
    capital: 'Ranchi',
    rtcName: 'JSRTC',
    rtcFullName: 'Jharkhand State Transport Corporation',
    majorBusStands: [
      { name: 'Birsa Munda Bus Terminal (Khadgarha)', city: 'Ranchi', code: 'RNC-KHAD', enquiryPhone: '0651-2460023', platforms: 40, amenities: ['AC Waiting Hall', 'Passenger Security Desk', 'Cafeteria'], connectingStates: ['Bihar', 'West Bengal', 'Odisha', 'Chhattisgarh', 'Uttar Pradesh'] },
      { name: 'Jamshedpur Mango Bus Terminus', city: 'Jamshedpur', code: 'JSR', enquiryPhone: '0657-2361005', platforms: 28, amenities: ['Steel City Transit Desk', 'Luggage Room'], connectingStates: ['West Bengal', 'Odisha', 'Bihar'] },
      { name: 'Dhanbad Bartand Bus Stand', city: 'Dhanbad', code: 'DHN', enquiryPhone: '0326-2311200', platforms: 24, amenities: ['Waiting Room', 'Express Counters'], connectingStates: ['West Bengal', 'Bihar'] },
    ]
  },
  {
    state: 'Karnataka',
    type: 'STATE',
    code: 'KA',
    capital: 'Bengaluru',
    rtcName: 'KSRTC',
    rtcFullName: 'Karnataka State Road Transport Corporation (Airavat Club Class / Flybus)',
    majorBusStands: [
      { name: 'Kempegowda Bus Station (Majestic Terminal 1 & 2)', city: 'Bengaluru', code: 'BLR-MAJ', enquiryPhone: '080-22221321', platforms: 80, amenities: ['Premier AC Lounges', 'Metro Interchange', 'Subway Access', 'Food Plaza', 'Dormitories'], connectingStates: ['Tamil Nadu', 'Kerala', 'Andhra Pradesh', 'Telangana', 'Goa', 'Maharashtra'] },
      { name: 'Shantinagar Bus Station (BMTC/KSRTC Hub)', city: 'Bengaluru', code: 'BLR-SNT', enquiryPhone: '080-22221322', platforms: 35, amenities: ['Tamil Nadu / Kerala Express Bays', 'Airport Vayu Vajra Lounge'], connectingStates: ['Tamil Nadu', 'Kerala', 'Andhra Pradesh'] },
      { name: 'Satellite Bus Station (Mysore Road MCTC)', city: 'Bengaluru', code: 'BLR-MCTC', enquiryPhone: '080-26756666', platforms: 32, amenities: ['Interstate Mysore & Kerala Terminal', 'AC Rest Area'], connectingStates: ['Kerala', 'Tamil Nadu'] },
      { name: 'Mysuru KSRTC Sub-Urban Bus Stand', city: 'Mysuru', code: 'MYS-SBS', enquiryPhone: '0821-2443602', platforms: 45, amenities: ['Palace Heritage Design', 'Tourist Info Hub', 'Food Court'], connectingStates: ['Kerala', 'Tamil Nadu', 'Goa'] },
      { name: 'Mangaluru KSRTC Bus Stand (Bejai)', city: 'Mangaluru', code: 'IXE-BEJ', enquiryPhone: '0824-2211243', platforms: 38, amenities: ['Coastal Route Express Hub', 'Cloakroom', 'AC Lounge'], connectingStates: ['Kerala', 'Goa', 'Maharashtra'] },
      { name: 'Hubballi New Bus Stand (NWKRTC HQ)', city: 'Hubballi', code: 'HBX', enquiryPhone: '0836-2237210', platforms: 40, amenities: ['North Karnataka Hub', '24x7 Canteen'], connectingStates: ['Maharashtra', 'Goa', 'Telangana'] },
    ]
  },
  {
    state: 'Kerala',
    type: 'STATE',
    code: 'KL',
    capital: 'Thiruvananthapuram',
    rtcName: 'KSRTC (Kerala)',
    rtcFullName: 'Kerala State Road Transport Corporation (SWIFT / Garuda Maharaja)',
    majorBusStands: [
      { name: 'Thampanoor Central Bus Station', city: 'Thiruvananthapuram', code: 'TRV-THMP', enquiryPhone: '0471-2323886', platforms: 45, amenities: ['Commercial Complex', 'AC SWIFT Lounges', 'Direct Railway Access', 'Luggage Lockers'], connectingStates: ['Tamil Nadu', 'Karnataka'] },
      { name: 'KSRTC Bus Terminal Complex (Vyttila Mobility Hub)', city: 'Kochi', code: 'COK-VYTL', enquiryPhone: '0484-2372033', platforms: 55, amenities: ['Integrated Metro, Water Metro & Bus Hub', 'Luxury Waiting Lounge', 'Food Courts'], connectingStates: ['Tamil Nadu', 'Karnataka', 'Goa'] },
      { name: 'Kozhikode KSRTC Terminal (Mavoor Road)', city: 'Kozhikode', code: 'CCJ-MVR', enquiryPhone: '0495-2723796', platforms: 36, amenities: ['Malabar Interstate Hub', 'Shopping Arcade', 'AC Lounges'], connectingStates: ['Karnataka', 'Tamil Nadu'] },
      { name: 'Thrissur KSRTC Bus Stand', city: 'Thrissur', code: 'TCR', enquiryPhone: '0487-2421150', platforms: 28, amenities: ['Cultural Capital Hub', 'Waiting Hall'], connectingStates: ['Tamil Nadu', 'Karnataka'] },
    ]
  },
  {
    state: 'Madhya Pradesh',
    type: 'STATE',
    code: 'MP',
    capital: 'Bhopal',
    rtcName: 'MP Tourism & Chartered Bus',
    rtcFullName: 'Madhya Pradesh Transport & Atal City Fleet',
    majorBusStands: [
      { name: 'Kushabhau Thakre ISBT', city: 'Bhopal', code: 'BHO-ISBT', enquiryPhone: '0755-2550100', platforms: 42, amenities: ['AC Executive Lounge', 'BRTS Connector', 'Food Court', 'Cloakroom'], connectingStates: ['Maharashtra', 'Rajasthan', 'Uttar Pradesh', 'Gujarat', 'Chhattisgarh'] },
      { name: 'Sarwate Bus Stand & AICTSL Hub', city: 'Indore', code: 'IDR-SRW', enquiryPhone: '0731-2533333', platforms: 40, amenities: ['Direct Metro Connectivity', 'i-Bus Hub', 'Digital Passenger Info'], connectingStates: ['Maharashtra', 'Gujarat', 'Rajasthan', 'Uttar Pradesh'] },
      { name: 'Gwalior ISBT (Gola Ka Mandir)', city: 'Gwalior', code: 'GWL-ISBT', enquiryPhone: '0751-2480034', platforms: 32, amenities: ['Chambal Interstate Gateway', 'Waiting Hall'], connectingStates: ['Uttar Pradesh', 'Rajasthan', 'Delhi', 'Haryana'] },
      { name: 'Jabalpur Damoh Naka ISBT', city: 'Jabalpur', code: 'JBP-ISBT', enquiryPhone: '0761-2400100', platforms: 30, amenities: ['Mahakaushal Hub', 'Tourist Desk'], connectingStates: ['Chhattisgarh', 'Maharashtra', 'Uttar Pradesh'] },
    ]
  },
  {
    state: 'Maharashtra',
    type: 'STATE',
    code: 'MH',
    capital: 'Mumbai',
    rtcName: 'MSRTC',
    rtcFullName: 'Maharashtra State Road Transport Corporation (Shivneri / Shivshahi / Ashwamedh)',
    majorBusStands: [
      { name: 'Mumbai Central ST Depot (MSRTC HQ)', city: 'Mumbai', code: 'BOM-CEN', enquiryPhone: '022-23074272', platforms: 45, amenities: ['AC Shivneri Lounge', '24x7 Canteen', 'Railway Transit', 'Cloakroom'], connectingStates: ['Gujarat', 'Goa', 'Karnataka', 'Madhya Pradesh', 'Rajasthan'] },
      { name: 'Borivali ST Bus Stand (Nancy Colony)', city: 'Mumbai', code: 'BOM-BVI', enquiryPhone: '022-28921828', platforms: 25, amenities: ['Western Express Highway Hub', 'Gujarat/Saurashtra Departure Bay'], connectingStates: ['Gujarat', 'Rajasthan', 'Goa'] },
      { name: 'Shivaji Nagar & Swargate Bus Stand', city: 'Pune', code: 'PNQ-SWR', enquiryPhone: '020-24440084', platforms: 60, amenities: ['Shivneri Express Hub', 'Metro Direct Gate', 'Luggage Counters', 'Food Plaza'], connectingStates: ['Karnataka', 'Goa', 'Gujarat', 'Telangana', 'Andhra Pradesh'] },
      { name: 'Nagpur Ganeshpeth Central Bus Station', city: 'Nagpur', code: 'NAG-GNS', enquiryPhone: '0712-2726221', platforms: 48, amenities: ['Zero Mile Landmark Terminal', 'AC Lounges', 'Multi-state Connectivity'], connectingStates: ['Madhya Pradesh', 'Chhattisgarh', 'Telangana', 'Andhra Pradesh'] },
      { name: 'Nashik CBS (Thakkar Bazaar)', city: 'Nashik', code: 'NSK-CBS', enquiryPhone: '0253-2591666', platforms: 35, amenities: ['Pilgrim & Tourist Hub', 'AC Rest Hall'], connectingStates: ['Gujarat', 'Madhya Pradesh'] },
      { name: 'Aurangabad Central Bus Stand', city: 'Chhatrapati Sambhajinagar', code: 'IXU-CBS', enquiryPhone: '0240-2331115', platforms: 32, amenities: ['Ajanta-Ellora Tourist Desk', 'Waiting Hall'], connectingStates: ['Gujarat', 'Karnataka', 'Madhya Pradesh'] },
    ]
  },
  {
    state: 'Manipur',
    type: 'STATE',
    code: 'MN',
    capital: 'Imphal',
    rtcName: 'MSRTC (Manipur)',
    rtcFullName: 'Manipur State Transport',
    majorBusStands: [
      { name: 'Imphal ISBT Khuman Lampak', city: 'Imphal', code: 'IMF-ISBT', enquiryPhone: '0385-2421388', platforms: 20, amenities: ['Interstate Border Express Desk', 'Waiting Lounge'], connectingStates: ['Assam', 'Nagaland', 'Mizoram'] },
      { name: 'North AOC Bus Terminus', city: 'Imphal', code: 'IMF-AOC', enquiryPhone: '0385-2422001', platforms: 15, amenities: ['Highway express point'], connectingStates: ['Nagaland', 'Assam'] },
    ]
  },
  {
    state: 'Meghalaya',
    type: 'STATE',
    code: 'ML',
    capital: 'Shillong',
    rtcName: 'MTC',
    rtcFullName: 'Meghalaya Transport Corporation',
    majorBusStands: [
      { name: 'Shillong ISBT Mawiong', city: 'Shillong', code: 'SHL-ISBT', enquiryPhone: '0364-2223200', platforms: 24, amenities: ['Hill Station Transit Hub', 'Highland Cafe', 'Luggage Lockers'], connectingStates: ['Assam', 'Tripura', 'Mizoram'] },
      { name: 'Police Bazar Sumocart & Bus Stand', city: 'Shillong', code: 'SHL-PB', enquiryPhone: '0364-2224500', platforms: 14, amenities: ['Tourist center', 'City transit'], connectingStates: ['Assam'] },
      { name: 'Tura ASTC & MTC Bus Station', city: 'Tura', code: 'TURA', enquiryPhone: '03651-222300', platforms: 12, amenities: ['Garo Hills Express Desk'], connectingStates: ['Assam'] },
    ]
  },
  {
    state: 'Mizoram',
    type: 'STATE',
    code: 'MZ',
    capital: 'Aizawl',
    rtcName: 'MST',
    rtcFullName: 'Mizoram State Transport',
    majorBusStands: [
      { name: 'Aizawl ISBT Chaltlang / Thuampui', city: 'Aizawl', code: 'AJL-ISBT', enquiryPhone: '0389-2322226', platforms: 18, amenities: ['Hill Lounge', 'Ticket Counter', 'Emergency Rest'], connectingStates: ['Assam', 'Tripura', 'Manipur'] },
      { name: 'Bawngkawn Bus Terminus', city: 'Aizawl', code: 'AJL-BWN', enquiryPhone: '0389-2351234', platforms: 12, amenities: ['Local & Interstate Sumo/Bus hub'], connectingStates: ['Assam'] },
    ]
  },
  {
    state: 'Nagaland',
    type: 'STATE',
    code: 'NL',
    capital: 'Kohima',
    rtcName: 'NST',
    rtcFullName: 'Nagaland State Transport',
    majorBusStands: [
      { name: 'NST Central Bus Station Kohima', city: 'Kohima', code: 'KHM-NST', enquiryPhone: '0370-2222269', platforms: 16, amenities: ['High Altitude Lounge', 'Information Kiosk'], connectingStates: ['Assam', 'Manipur'] },
      { name: 'Dimapur ISBT Purana Bazar', city: 'Dimapur', code: 'DMU-ISBT', enquiryPhone: '03862-227845', platforms: 24, amenities: ['Railway Gate Connectivity', 'Commercial Counters'], connectingStates: ['Assam', 'Manipur', 'Meghalaya'] },
    ]
  },
  {
    state: 'Odisha',
    type: 'STATE',
    code: 'OD',
    capital: 'Bhubaneswar',
    rtcName: 'OSRTC',
    rtcFullName: 'Odisha State Road Transport Corporation',
    majorBusStands: [
      { name: 'Baramunda ISBT (Babasaheb Bhimrao Ambedkar Bus Terminal)', city: 'Bhubaneswar', code: 'BBI-ISBT', enquiryPhone: '0674-2354760', platforms: 55, amenities: ['Ultra-modern Terminal', 'Airport Style Lounges', 'Commercial Mall', 'EV Charging', '24x7 Canteen'], connectingStates: ['Andhra Pradesh', 'West Bengal', 'Jharkhand', 'Chhattisgarh'] },
      { name: 'Badambadi Bus Stand', city: 'Cuttack', code: 'CTC-BDM', enquiryPhone: '0671-2321155', platforms: 38, amenities: ['Millennium City Hub', 'Waiting Hall', 'Cloakroom'], connectingStates: ['West Bengal', 'Andhra Pradesh'] },
      { name: 'Puri Jagannath Bus Stand', city: 'Puri', code: 'PURI', enquiryPhone: '06752-222045', platforms: 28, amenities: ['Pilgrim Rest Sheds', 'Temple Transit Helpdesk'], connectingStates: ['West Bengal', 'Andhra Pradesh'] },
      { name: 'Rourkela Sector-2 Bus Terminal', city: 'Rourkela', code: 'RRK', enquiryPhone: '0661-2500120', platforms: 25, amenities: ['Steel City Express Hub', 'Catering'], connectingStates: ['Jharkhand', 'Chhattisgarh'] },
    ]
  },
  {
    state: 'Punjab',
    type: 'STATE',
    code: 'PB',
    capital: 'Chandigarh',
    rtcName: 'PUNBUS / PRTC',
    rtcFullName: 'Punjab Roadways & Pepsu Road Transport Corporation',
    majorBusStands: [
      { name: 'Shaheed-e-Azam Bhagat Singh ISBT', city: 'Amritsar', code: 'ASR-ISBT', enquiryPhone: '0183-2551734', platforms: 45, amenities: ['Golden Temple Free Shuttle', 'AC Lounges', 'Dormitories', 'Luggage Lockers'], connectingStates: ['Delhi', 'Haryana', 'Himachal Pradesh', 'Jammu & Kashmir', 'Rajasthan'] },
      { name: 'Amar Shaheed Sukhdev ISBT', city: 'Ludhiana', code: 'LDH-ISBT', enquiryPhone: '0161-2447025', platforms: 42, amenities: ['Industrial City Express Hub', 'Food Court', 'Metro Transit'], connectingStates: ['Delhi', 'Haryana', 'Himachal Pradesh', 'Jammu & Kashmir'] },
      { name: 'Jalandhar Shaheed Bhagat Singh ISBT', city: 'Jalandhar', code: 'JUC-ISBT', enquiryPhone: '0181-2223840', platforms: 36, amenities: ['Doaba Transit Concourse', 'Cloakroom'], connectingStates: ['Delhi', 'Himachal Pradesh', 'Jammu & Kashmir'] },
      { name: 'PRTC Central Bus Stand Patiala', city: 'Patiala', code: 'PTA-PRTC', enquiryPhone: '0175-2311718', platforms: 32, amenities: ['Royal City Hub', 'AC Waiting Area'], connectingStates: ['Haryana', 'Delhi', 'Rajasthan'] },
    ]
  },
  {
    state: 'Rajasthan',
    type: 'STATE',
    code: 'RJ',
    capital: 'Jaipur',
    rtcName: 'RSRTC',
    rtcFullName: 'Rajasthan State Road Transport Corporation (Goldline / Super Platinum)',
    majorBusStands: [
      { name: 'Sindhi Camp Central Bus Terminal', city: 'Jaipur', code: 'JAI-SND', enquiryPhone: '0141-2207902', platforms: 60, amenities: ['Metro Station Direct Entrance', 'AC Deluxe Lounge', 'Rajasthan Tourism Counter', '24x7 Canteen'], connectingStates: ['Delhi', 'Haryana', 'Uttar Pradesh', 'Gujarat', 'Madhya Pradesh', 'Punjab'] },
      { name: 'Jodhpur Paota & Rai Ka Bagh Bus Stand', city: 'Jodhpur', code: 'JDH-CBS', enquiryPhone: '0291-2544686', platforms: 35, amenities: ['Sun City Express Hub', 'Heritage Waiting Room'], connectingStates: ['Gujarat', 'Delhi', 'Haryana'] },
      { name: 'Udaipur Udiapole Central Bus Stand', city: 'Udaipur', code: 'UDR-CBS', enquiryPhone: '0294-2484191', platforms: 32, amenities: ['Lakes City Tourist Gateway', 'AC Volvo Bays'], connectingStates: ['Gujarat', 'Madhya Pradesh', 'Maharashtra'] },
      { name: 'Ajmer Central Bus Stand (Near Railway Station)', city: 'Ajmer', code: 'AII-CBS', enquiryPhone: '0145-2429398', platforms: 30, amenities: ['Dargah & Pushkar Pilgrim Hub', 'Rest Area'], connectingStates: ['Delhi', 'Gujarat', 'Haryana'] },
      { name: 'Kota Nayapura Bus Stand', city: 'Kota', code: 'KOTA', enquiryPhone: '0744-2321456', platforms: 28, amenities: ['Student Transit Helpdesk', 'Luggage Lockers'], connectingStates: ['Madhya Pradesh', 'Delhi'] },
    ]
  },
  {
    state: 'Sikkim',
    type: 'STATE',
    code: 'SK',
    capital: 'Gangtok',
    rtcName: 'SNT',
    rtcFullName: 'Sikkim Nationalised Transport',
    majorBusStands: [
      { name: 'SNT Bus Terminus (Deorali)', city: 'Gangtok', code: 'GTK-SNT', enquiryPhone: '03592-281028', platforms: 16, amenities: ['Mountain Road Pass Permits Counter', 'Warm Rest Area', 'Luggage Bay'], connectingStates: ['West Bengal'] },
      { name: 'Siliguri SNT Bus Terminus (West Bengal Hub)', city: 'Siliguri / Gangtok Route', code: 'SNT-SLG', enquiryPhone: '0353-2511494', platforms: 14, amenities: ['Gateway to Sikkim', 'Ticket Booking Counter'], connectingStates: ['West Bengal', 'Assam'] },
    ]
  },
  {
    state: 'Tamil Nadu',
    type: 'STATE',
    code: 'TN',
    capital: 'Chennai',
    rtcName: 'TNSTC / SETC',
    rtcFullName: 'State Express Transport Corporation & Tamil Nadu State Transport',
    majorBusStands: [
      { name: 'Kalaignar Centenary Bus Terminus (KCBT Kilambakkam)', city: 'Chennai', code: 'MAA-KCBT', enquiryPhone: '044-22200360', platforms: 85, amenities: ['Asia’s Largest Bus Port', 'Airport Style AC Concourse', 'EV Charging Hub', 'Dormitories', 'Direct Sub-Urban Railway Bridge'], connectingStates: ['Kerala', 'Karnataka', 'Andhra Pradesh', 'Puducherry'] },
      { name: 'Chennai Mofussil Bus Terminus (CMBT Koyambedu)', city: 'Chennai', code: 'MAA-CMBT', enquiryPhone: '044-24794707', platforms: 64, amenities: ['Metro Station Direct Connect', 'AC Lounges', 'Cloakroom', 'Multi-level Food Court'], connectingStates: ['Andhra Pradesh', 'Karnataka', 'Puducherry'] },
      { name: 'Madurai Mattuthavani Integrated Bus Stand (MIBT)', city: 'Madurai', code: 'IXM-MIBT', enquiryPhone: '0452-2562205', platforms: 50, amenities: ['South Tamil Nadu Hub', 'AC Rest Lounges', '24x7 Canteen'], connectingStates: ['Kerala', 'Karnataka', 'Puducherry'] },
      { name: 'Coimbatore Gandhipuram & Singanallur Bus Stand', city: 'Coimbatore', code: 'CJB-GND', enquiryPhone: '0422-2521101', platforms: 45, amenities: ['Western Ghats Gateway', 'AC Waiting Hall'], connectingStates: ['Kerala', 'Karnataka'] },
      { name: 'Salem Central New Bus Stand', city: 'Salem', code: 'SLM', enquiryPhone: '0427-2448333', platforms: 38, amenities: ['Highway Junction Concourse', 'Food Stalls'], connectingStates: ['Karnataka', 'Kerala'] },
    ]
  },
  {
    state: 'Telangana',
    type: 'STATE',
    code: 'TG',
    capital: 'Hyderabad',
    rtcName: 'TSRTC',
    rtcFullName: 'Telangana State Road Transport Corporation (Garuda Plus / Lahari Sleeper)',
    majorBusStands: [
      { name: 'Mahatma Gandhi Bus Station (MGBS Imlibun)', city: 'Hyderabad', code: 'HYD-MGBS', enquiryPhone: '040-23450033', platforms: 74, amenities: ['One of India’s Largest Bus Terminals', 'Metro Rail Overbridge', 'VIP AC Lounge', 'Dormitories', 'Multi-state Help Desk'], connectingStates: ['Andhra Pradesh', 'Karnataka', 'Maharashtra', 'Tamil Nadu', 'Chhattisgarh', 'Odisha'] },
      { name: 'Jubilee Bus Station (JBS Secunderabad)', city: 'Secunderabad / Hyderabad', code: 'HYD-JBS', enquiryPhone: '040-27802203', platforms: 40, amenities: ['Direct JBS Parade Ground Metro Hub', 'North Telangana Express Bays'], connectingStates: ['Maharashtra', 'Chhattisgarh', 'Andhra Pradesh'] },
      { name: 'Warangal Hanamkonda Bus Stand', city: 'Warangal', code: 'WGL-HNK', enquiryPhone: '0870-2577222', platforms: 32, amenities: ['Heritage City Concourse', 'Passenger Waiting Hall'], connectingStates: ['Andhra Pradesh', 'Maharashtra'] },
      { name: 'Nizamabad Central Bus Stand', city: 'Nizamabad', code: 'NZB', enquiryPhone: '08462-224422', platforms: 28, amenities: ['Maharashtra Border Transit Desk'], connectingStates: ['Maharashtra', 'Karnataka'] },
    ]
  },
  {
    state: 'Tripura',
    type: 'STATE',
    code: 'TR',
    capital: 'Agartala',
    rtcName: 'TRTC',
    rtcFullName: 'Tripura Road Transport Corporation',
    majorBusStands: [
      { name: 'Agartala ISBT Chandrapur', city: 'Agartala', code: 'IXA-ISBT', enquiryPhone: '0381-2325321', platforms: 22, amenities: ['Cross-Border & Interstate Desk', 'AC Waiting Room', 'Luggage Safety Desk'], connectingStates: ['Assam', 'Meghalaya', 'Mizoram', 'Bangladesh Transit'] },
      { name: 'Radhanagar Bus Terminal', city: 'Agartala', code: 'IXA-RDH', enquiryPhone: '0381-2311211', platforms: 14, amenities: ['Sub-divisional Transit'], connectingStates: ['Assam'] },
    ]
  },
  {
    state: 'Uttar Pradesh',
    type: 'STATE',
    code: 'UP',
    capital: 'Lucknow',
    rtcName: 'UPSRTC',
    rtcFullName: 'Uttar Pradesh State Road Transport Corporation (Janrath / Shatabdi / Scania Platinum)',
    majorBusStands: [
      { name: 'Alambagh Integrated Bus Terminal', city: 'Lucknow', code: 'LKO-ALM', enquiryPhone: '1800-180-2877', platforms: 55, amenities: ['Metro Station Direct Pier', 'Air-Conditioned Grand Concourse', 'Mall & Multiplex', 'Dormitories', 'EV Rapid Chargers'], connectingStates: ['Delhi', 'Uttarakhand', 'Bihar', 'Madhya Pradesh', 'Rajasthan'] },
      { name: 'Kaisarbagh & Charbagh Bus Station', city: 'Lucknow', code: 'LKO-KSB', enquiryPhone: '0522-2622325', platforms: 35, amenities: ['Direct Lucknow Junction Railway Gateway', 'Cloakroom'], connectingStates: ['Uttarakhand', 'Bihar', 'Nepal Border'] },
      { name: 'Varanasi Cantt Bus Station', city: 'Varanasi', code: 'VNS-CNT', enquiryPhone: '0542-2508044', platforms: 40, amenities: ['Pilgrim & International Tourist Helpdesk', 'Luggage Room', 'AC Lounge'], connectingStates: ['Bihar', 'Jharkhand', 'Madhya Pradesh', 'Delhi'] },
      { name: 'Noida Sector 35 Bus Depot / Pari Chowk Greater Noida', city: 'Noida', code: 'NOI-35', enquiryPhone: '0120-2500120', platforms: 30, amenities: ['Yamuna & Agra Expressway Hub', 'Metro Connectivity'], connectingStates: ['Delhi', 'Haryana', 'Rajasthan', 'Madhya Pradesh'] },
      { name: 'Agra ISBT (Transport Nagar / Idgah)', city: 'Agra', code: 'AGR-ISBT', enquiryPhone: '0562-2260222', platforms: 45, amenities: ['Taj Gateway Tourist Concourse', 'Expressway Transit Bays'], connectingStates: ['Delhi', 'Rajasthan', 'Madhya Pradesh', 'Haryana'] },
      { name: 'Prayagraj Civil Lines Bus Station', city: 'Prayagraj', code: 'PRG-CVL', enquiryPhone: '0532-2407222', platforms: 36, amenities: ['Sangam Pilgrim Concourse', 'Waiting Hall'], connectingStates: ['Madhya Pradesh', 'Bihar', 'Delhi'] },
      { name: 'Gorakhpur Railway Station & ISBT', city: 'Gorakhpur', code: 'GKP-ISBT', enquiryPhone: '0551-2200234', platforms: 38, amenities: ['Indo-Nepal Gateway', 'AC Waiting Lounges'], connectingStates: ['Bihar', 'Delhi', 'Nepal Transit'] },
    ]
  },
  {
    state: 'Uttarakhand',
    type: 'STATE',
    code: 'UK',
    capital: 'Dehradun',
    rtcName: 'UTC',
    rtcFullName: 'Uttarakhand Transport Corporation (Brahma Kamal / Himstar)',
    majorBusStands: [
      { name: 'Dehradun ISBT (Haridwar By-pass)', city: 'Dehradun', code: 'DED-ISBT', enquiryPhone: '0135-2641009', platforms: 45, amenities: ['Char Dham Yatra Information Desk', 'Commercial Complex', 'AC Lounges', 'Luggage Room'], connectingStates: ['Delhi', 'Uttar Pradesh', 'Haryana', 'Punjab', 'Himachal Pradesh', 'Rajasthan'] },
      { name: 'Haridwar GMOU & UTC Bus Stand', city: 'Haridwar', code: 'HW-UTC', enquiryPhone: '01334-227037', platforms: 35, amenities: ['Ganga Ghat Proximity', 'Pilgrim Transit Helpdesk', 'Canteen'], connectingStates: ['Delhi', 'Uttar Pradesh', 'Haryana', 'Punjab', 'Rajasthan'] },
      { name: 'Rishikesh ISBT (Natraj Chowk)', city: 'Rishikesh', code: 'RKSH-ISBT', enquiryPhone: '0135-2430066', platforms: 28, amenities: ['Yoga Capital Gateway', 'Adventure & Trekking Counters'], connectingStates: ['Delhi', 'Uttar Pradesh', 'Haryana'] },
      { name: 'Haldwani KMVN & UTC Bus Station', city: 'Haldwani', code: 'HDW-UTC', enquiryPhone: '05946-250100', platforms: 30, amenities: ['Kumaon Hills Gateway', 'Nainital Transit Bays'], connectingStates: ['Delhi', 'Uttar Pradesh'] },
    ]
  },
  {
    state: 'West Bengal',
    type: 'STATE',
    code: 'WB',
    capital: 'Kolkata',
    rtcName: 'WBTC / NBSTC / SBSTC',
    rtcFullName: 'West Bengal Transport Corporation & North/South Bengal State Transport',
    majorBusStands: [
      { name: 'Esplanade Central Bus Terminus (Dharmatala)', city: 'Kolkata', code: 'CCU-ESP', enquiryPhone: '033-22481916', platforms: 55, amenities: ['Direct Metro Hub', 'AC Volvo Lounges', 'Food Plaza', 'Luggage Cloakroom', 'Bangladesh Dhaka Direct Bus Bay'], connectingStates: ['Odisha', 'Jharkhand', 'Bihar', 'Assam', 'Sikkim', 'Bangladesh Transit'] },
      { name: 'Karunamoyee International Bus Terminus (Salt Lake)', city: 'Kolkata', code: 'CCU-KRN', enquiryPhone: '033-23371874', platforms: 32, amenities: ['International Maitree Express Bay', 'Modern Lounges', 'IT Sector Access'], connectingStates: ['Bangladesh', 'Odisha', 'Jharkhand'] },
      { name: 'Siliguri Tenzing Norgay Central Bus Terminus', city: 'Siliguri', code: 'IXB-TNB', enquiryPhone: '0353-2515037', platforms: 45, amenities: ['North-East Gateway', 'Hill Stations Transit', 'Cloakroom', 'Restaurant'], connectingStates: ['Sikkim', 'Assam', 'Bihar', 'Nepal Border', 'Bhutan Border'] },
      { name: 'Durgapur City Centre Bus Terminus (SBSTC HQ)', city: 'Durgapur', code: 'RDP-SBSTC', enquiryPhone: '0343-2545838', platforms: 30, amenities: ['Industrial Corridor Terminal', 'Express Waiting Hall'], connectingStates: ['Jharkhand', 'Bihar'] },
    ]
  },

  // 8 UNION TERRITORIES
  {
    state: 'Delhi (NCT)',
    type: 'UT',
    code: 'DL',
    capital: 'New Delhi',
    rtcName: 'DTC / Interstate Terminals (DIMTS)',
    rtcFullName: 'Delhi Transport Corporation & Maharana Pratap ISBT',
    majorBusStands: [
      { name: 'Maharana Pratap ISBT Kashmere Gate', city: 'Delhi', code: 'DEL-KG', enquiryPhone: '011-23860290', platforms: 68, amenities: ['Triple Metro Line Interchange (Red, Yellow, Violet)', '5-Star AC Lounge', 'Food Mall', '24x7 Medical Room', 'Luggage Lockers', 'Battery EV Chargers'], connectingStates: ['Haryana', 'Punjab', 'Himachal Pradesh', 'Jammu & Kashmir', 'Uttarakhand', 'Uttar Pradesh', 'Rajasthan', 'Chandigarh'] },
      { name: 'Swami Vivekanand ISBT Anand Vihar', city: 'Delhi', code: 'DEL-AV', enquiryPhone: '011-22152431', platforms: 52, amenities: ['Blue & Pink Metro Line Hub', 'Direct Anand Vihar Railway Terminal', 'AC Lounges', 'Food Plaza'], connectingStates: ['Uttar Pradesh', 'Uttarakhand', 'Bihar'] },
      { name: 'Sarai Kale Khan ISBT (Birsa Munda ISBT & RRTS Hub)', city: 'Delhi', code: 'DEL-SKK', enquiryPhone: '011-24358092', platforms: 48, amenities: ['Namo Bharat RRTS Terminal', 'Hazrat Nizamuddin Railway Direct Walkway', 'Pink Metro Direct Concourse'], connectingStates: ['Rajasthan', 'Haryana', 'Madhya Pradesh', 'Uttar Pradesh'] },
    ]
  },
  {
    state: 'Jammu & Kashmir',
    type: 'UT',
    code: 'JK',
    capital: 'Srinagar / Jammu',
    rtcName: 'JKSRTC',
    rtcFullName: 'Jammu and Kashmir Road Transport Corporation',
    majorBusStands: [
      { name: 'General Bus Stand Jammu (Trikuta Complex)', city: 'Jammu', code: 'JMU-GBS', enquiryPhone: '0191-2577455', platforms: 40, amenities: ['Multi-level Complex', 'Vaishno Devi Pilgrim Helpdesk', 'AC Lounges', 'Security Screening'], connectingStates: ['Punjab', 'Delhi', 'Himachal Pradesh', 'Haryana'] },
      { name: 'TRC Tourist Reception Centre & Batamaloo Bus Stand', city: 'Srinagar', code: 'SXR-TRC', enquiryPhone: '0194-2452690', platforms: 30, amenities: ['Valley Tourist Bureau', 'Heated Waiting Lounge', 'Luggage Lockers'], connectingStates: ['Jammu', 'Ladakh', 'Punjab', 'Delhi'] },
      { name: 'Katra Vaishno Devi Bus Stand', city: 'Katra', code: 'KAT-BS', enquiryPhone: '01991-232049', platforms: 25, amenities: ['24x7 Yatra Slip Counters', 'Dormitories', 'Prasad Stalls'], connectingStates: ['Punjab', 'Delhi', 'Haryana', 'Himachal Pradesh'] },
    ]
  },
  {
    state: 'Ladakh',
    type: 'UT',
    code: 'LA',
    capital: 'Leh',
    rtcName: 'Ladakh RTC / JKSRTC',
    rtcFullName: 'Ladakh Transport Corporation',
    majorBusStands: [
      { name: 'Leh General Bus Stand & Sumo Union Stand', city: 'Leh', code: 'IXL-GBS', enquiryPhone: '01982-252085', platforms: 15, amenities: ['High Altitude Oxygen Aid Station', 'Manali & Srinagar Route Helpdesk', 'Warm Rest Lounges'], connectingStates: ['Himachal Pradesh', 'Jammu & Kashmir'] },
      { name: 'Kargil Bus Station', city: 'Kargil', code: 'KRG-BS', enquiryPhone: '01985-232240', platforms: 12, amenities: ['Zojila Pass Route Desk', 'Passenger Shelters'], connectingStates: ['Jammu & Kashmir', 'Himachal Pradesh'] },
    ]
  },
  {
    state: 'Chandigarh',
    type: 'UT',
    code: 'CH',
    capital: 'Chandigarh',
    rtcName: 'CTU',
    rtcFullName: 'Chandigarh Transport Undertaking',
    majorBusStands: [
      { name: 'ISBT Sector 43 (Interstate Hub for HP, Punjab, J&K, Uttarakhand)', city: 'Chandigarh', code: 'IXC-43', enquiryPhone: '0172-2624813', platforms: 45, amenities: ['Modern AC Concourse', 'Pre-paid Taxi Kiosk', 'Food Court', 'Free High-speed WiFi', 'Cloakroom'], connectingStates: ['Himachal Pradesh', 'Punjab', 'Jammu & Kashmir', 'Uttarakhand', 'Haryana', 'Delhi'] },
      { name: 'ISBT Sector 17 (Heart of City Terminal)', city: 'Chandigarh', code: 'IXC-17', enquiryPhone: '0172-2704005', platforms: 32, amenities: ['City Center Direct', 'AC Lounges', 'Haryana & Delhi Express Bays'], connectingStates: ['Haryana', 'Delhi', 'Punjab'] },
    ]
  },
  {
    state: 'Puducherry',
    type: 'UT',
    code: 'PY',
    capital: 'Puducherry',
    rtcName: 'PRTC (Puducherry)',
    rtcFullName: 'Puducherry Road Transport Corporation',
    majorBusStands: [
      { name: 'New Bus Stand (Maraimalai Adigal Salai)', city: 'Puducherry', code: 'PNY-NBS', enquiryPhone: '0413-2201986', platforms: 28, amenities: ['French Quarter Transit Desk', 'AC Waiting Area', 'Cloakroom', 'Tourist Helpline'], connectingStates: ['Tamil Nadu', 'Kerala', 'Karnataka', 'Andhra Pradesh'] },
      { name: 'Karaikal Bus Stand', city: 'Karaikal', code: 'KRK-BS', enquiryPhone: '04368-222340', platforms: 16, amenities: ['Temple Town Express Desk'], connectingStates: ['Tamil Nadu'] },
    ]
  },
  {
    state: 'Andaman & Nicobar Islands',
    type: 'UT',
    code: 'AN',
    capital: 'Port Blair',
    rtcName: 'STS Andaman',
    rtcFullName: 'State Transport Services Andaman & Nicobar',
    majorBusStands: [
      { name: 'STS Central Bus Terminus Mohanpura', city: 'Port Blair', code: 'IXZ-MHP', enquiryPhone: '03192-232278', platforms: 14, amenities: ['Great Andaman Trunk Road Express Desk', 'Ferry Jetty Interconnect', 'Waiting Hall'], connectingStates: ['Island Inter-District (Diglipur, Rangat, Baratang)'] },
    ]
  },
  {
    state: 'Dadra & Nagar Haveli and Daman & Diu',
    type: 'UT',
    code: 'DNHDD',
    capital: 'Daman',
    rtcName: 'DNH&DD Transport',
    rtcFullName: 'Daman & Diu State Transport & GSRTC Hub',
    majorBusStands: [
      { name: 'Daman Bus Stand (Nani Daman)', city: 'Daman', code: 'DMN-BS', enquiryPhone: '0260-2254425', platforms: 16, amenities: ['Beach Tourism Desk', 'Waiting Hall', 'Cloakroom'], connectingStates: ['Gujarat', 'Maharashtra'] },
      { name: 'Silvassa Central Bus Station', city: 'Silvassa', code: 'SLV-CBS', enquiryPhone: '0260-2642100', platforms: 18, amenities: ['Industrial Corridor Terminal', 'Canteen'], connectingStates: ['Gujarat', 'Maharashtra'] },
      { name: 'Diu Bus Stand', city: 'Diu', code: 'DIU-BS', enquiryPhone: '02875-252125', platforms: 12, amenities: ['Island Coastal Gateway'], connectingStates: ['Gujarat'] },
    ]
  },
  {
    state: 'Lakshadweep',
    type: 'UT',
    code: 'LD',
    capital: 'Kavaratti',
    rtcName: 'LD State Services',
    rtcFullName: 'Lakshadweep Transport & Ferry Transit',
    majorBusStands: [
      { name: 'Kavaratti Central Island Transit Terminus', city: 'Kavaratti', code: 'KVT-TR', enquiryPhone: '04896-262222', platforms: 6, amenities: ['Island Shuttle & Jetty Terminal Info'], connectingStates: ['Island Hub'] },
    ]
  },
];

export const POPULAR_MAJOR_CITIES = [
  { city: 'Delhi', state: 'Delhi (NCT)', stand: 'Maharana Pratap ISBT Kashmere Gate' },
  { city: 'Bengaluru', state: 'Karnataka', stand: 'Kempegowda Bus Station (Majestic)' },
  { city: 'Mumbai', state: 'Maharashtra', stand: 'Mumbai Central ST Depot' },
  { city: 'Hyderabad', state: 'Telangana', stand: 'Mahatma Gandhi Bus Station (MGBS)' },
  { city: 'Chennai', state: 'Tamil Nadu', stand: 'Kalaignar Centenary Bus Terminus (KCBT)' },
  { city: 'Pune', state: 'Maharashtra', stand: 'Shivaji Nagar & Swargate Bus Stand' },
  { city: 'Ahmedabad', state: 'Gujarat', stand: 'Gita Mandir Central Bus Station' },
  { city: 'Jaipur', state: 'Rajasthan', stand: 'Sindhi Camp Central Bus Terminal' },
  { city: 'Lucknow', state: 'Uttar Pradesh', stand: 'Alambagh Integrated Bus Terminal' },
  { city: 'Kolkata', state: 'West Bengal', stand: 'Esplanade Central Bus Terminus' },
  { city: 'Chandigarh', state: 'Chandigarh', stand: 'ISBT Sector 43' },
  { city: 'Kochi', state: 'Kerala', stand: 'Vyttila Mobility Hub' },
  { city: 'Shimla', state: 'Himachal Pradesh', stand: 'Shimla ISBT Tutikandi' },
  { city: 'Dehradun', state: 'Uttarakhand', stand: 'Dehradun ISBT' },
  { city: 'Indore', state: 'Madhya Pradesh', stand: 'Sarwate Bus Stand & AICTSL Hub' },
  { city: 'Bhubaneswar', state: 'Odisha', stand: 'Baramunda ISBT' },
  { city: 'Patna', state: 'Bihar', stand: 'Pataliputra Bus Terminal (ISBT Bairiya)' },
  { city: 'Guwahati', state: 'Assam', stand: 'ISBT Betkuchi' },
  { city: 'Panaji', state: 'Goa', stand: 'Kadamba Bus Terminus (KTC)' },
  { city: 'Amritsar', state: 'Punjab', stand: 'Shaheed Bhagat Singh ISBT' },
  { city: 'Jammu', state: 'Jammu & Kashmir', stand: 'General Bus Stand Jammu' },
  { city: 'Vijayawada', state: 'Andhra Pradesh', stand: 'Pandit Nehru Bus Station (PNBS)' },
  { city: 'Varanasi', state: 'Uttar Pradesh', stand: 'Varanasi Cantt Bus Station' },
  { city: 'Madurai', state: 'Tamil Nadu', stand: 'Madurai Mattuthavani Integrated Bus Stand' },
  { city: 'Coimbatore', state: 'Tamil Nadu', stand: 'Coimbatore Gandhipuram Bus Stand' },
  { city: 'Mysuru', state: 'Karnataka', stand: 'Mysuru KSRTC Sub-Urban Bus Stand' },
  { city: 'Agra', state: 'Uttar Pradesh', stand: 'Agra ISBT' },
  { city: 'Manali', state: 'Himachal Pradesh', stand: 'Manali Private & HRTC Bus Stand' },
  { city: 'Gurugram', state: 'Haryana', stand: 'Gurugram Rajiv Chowk & ISBT' },
  { city: 'Surat', state: 'Gujarat', stand: 'Surat Central Bus Station' },
];

export const OPERATOR_BRANDS = [
  { name: 'NueGo Electric AC Lounge', type: 'EV_FLEET' as const, rating: 4.85, totalRatings: 18450, isVerified: true },
  { name: 'zingbus Plus Multi-Axle', type: 'PRIVATE' as const, rating: 4.75, totalRatings: 32400, isVerified: true },
  { name: 'IntrCity SmartBus Volvo 9600', type: 'PRIVATE' as const, rating: 4.80, totalRatings: 29800, isVerified: true },
  { name: 'KSRTC Airavat Club Class Diamond', type: 'RTC' as const, stateCode: 'KA', rating: 4.70, totalRatings: 84200, isVerified: true },
  { name: 'MSRTC Shivneri Scania AC', type: 'RTC' as const, stateCode: 'MH', rating: 4.65, totalRatings: 67100, isVerified: true },
  { name: 'TSRTC Garuda Plus Lahari Sleeper', type: 'RTC' as const, stateCode: 'TG', rating: 4.68, totalRatings: 51200, isVerified: true },
  { name: 'VRL Travels Multi-Axle I-Shift', type: 'PRIVATE' as const, rating: 4.62, totalRatings: 94000, isVerified: true },
  { name: 'SRS Travels Gold Class Sleeper', type: 'PRIVATE' as const, rating: 4.55, totalRatings: 78000, isVerified: true },
  { name: 'UPSRTC Janrath AC Express', type: 'RTC' as const, stateCode: 'UP', rating: 4.40, totalRatings: 49000, isVerified: true },
  { name: 'RSRTC Goldline Super Platinum', type: 'RTC' as const, stateCode: 'RJ', rating: 4.50, totalRatings: 39000, isVerified: true },
  { name: 'HRTC Himsuta Volvo Super Deluxe', type: 'RTC' as const, stateCode: 'HP', rating: 4.72, totalRatings: 44000, isVerified: true },
  { name: 'Orange Tours and Travels Sleeper', type: 'PRIVATE' as const, rating: 4.60, totalRatings: 63000, isVerified: true },
  { name: 'GSRTC Gurjarnagari Volvo', type: 'RTC' as const, stateCode: 'GJ', rating: 4.58, totalRatings: 56000, isVerified: true },
  { name: 'SETC Tamil Nadu Ultra Deluxe AC', type: 'RTC' as const, stateCode: 'TN', rating: 4.52, totalRatings: 61000, isVerified: true },
  { name: 'Kerala RTC-SWIFT Maharaja AC', type: 'RTC' as const, stateCode: 'KL', rating: 4.68, totalRatings: 48000, isVerified: true },
  { name: 'Chartered Bus Premium Sleeper', type: 'PRIVATE' as const, rating: 4.65, totalRatings: 38000, isVerified: true },
  { name: 'Hans Travels Multi-Axle Sleeper', type: 'PRIVATE' as const, rating: 4.48, totalRatings: 29000, isVerified: true },
  { name: 'WBTC Royal Cruiser AC Volvo', type: 'RTC' as const, stateCode: 'WB', rating: 4.54, totalRatings: 35000, isVerified: true },
  { name: 'OSRTC Premium AC Rajdhani Bus', type: 'RTC' as const, stateCode: 'OD', rating: 4.50, totalRatings: 28000, isVerified: true },
];
