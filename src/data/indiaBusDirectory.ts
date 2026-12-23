import { StateBusStandInfo } from '../types';

export interface IndexedBusStand {
  id: string;
  name: string;
  city: string;
  state: string;
  stateCode: string;
  type: 'STATE' | 'UT';
  rtcName: string;
  code: string;
  enquiryPhone: string;
  platforms: number;
  amenities: string[];
  connectingStates: string[];
  searchKey: string;
}

const stdAmenities = ['Waiting Hall', 'Ticket Counter', 'CCTV', 'Canteen'];
const hubAmenities = ['AC Waiting Hall', 'Food Court', 'Cloak Room', 'Digital Display', '24x7 Security'];

export const INDIA_STATES_AND_UTS: StateBusStandInfo[] = [
  // ======================== 28 STATES ========================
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
      { name: 'Kurnool RTC Central Bus Stand', city: 'Kurnool', code: 'KNL', enquiryPhone: '08518-220141', platforms: 32, amenities: stdAmenities, connectingStates: ['Telangana', 'Karnataka'] },
      { name: 'Nellore APSRTC Bus Stand', city: 'Nellore', code: 'NLR', enquiryPhone: '0861-2322500', platforms: 28, amenities: stdAmenities, connectingStates: ['Tamil Nadu', 'Telangana'] },
      { name: 'Rajahmundry Kotipalli Bus Stand', city: 'Rajahmundry', code: 'RJY', enquiryPhone: '0883-2442424', platforms: 26, amenities: stdAmenities, connectingStates: ['Telangana', 'Odisha'] },
      { name: 'Kakinada RTC Complex', city: 'Kakinada', code: 'KKD', enquiryPhone: '0884-2372222', platforms: 22, amenities: stdAmenities, connectingStates: ['Odisha', 'Telangana'] },
      { name: 'Anantapur Central Bus Station', city: 'Anantapur', code: 'ATP', enquiryPhone: '08554-224433', platforms: 28, amenities: stdAmenities, connectingStates: ['Karnataka', 'Telangana'] },
      { name: 'Kadapa APSRTC Bus Stand', city: 'Kadapa', code: 'KDP', enquiryPhone: '08562-244555', platforms: 24, amenities: stdAmenities, connectingStates: ['Karnataka', 'Tamil Nadu'] },
      { name: 'Ongole Bus Station', city: 'Ongole', code: 'OGL', enquiryPhone: '08592-233100', platforms: 22, amenities: stdAmenities, connectingStates: ['Tamil Nadu', 'Telangana'] },
      { name: 'Eluru Old & New Bus Stand', city: 'Eluru', code: 'ELR', enquiryPhone: '08812-230234', platforms: 20, amenities: stdAmenities, connectingStates: ['Telangana'] },
      { name: 'Srikakulam RTC Complex', city: 'Srikakulam', code: 'SKL', enquiryPhone: '08942-222220', platforms: 18, amenities: stdAmenities, connectingStates: ['Odisha'] },
      { name: 'Vizianagaram Bus Stand', city: 'Vizianagaram', code: 'VZM', enquiryPhone: '08922-225511', platforms: 18, amenities: stdAmenities, connectingStates: ['Odisha'] },
      { name: 'Chittoor APSRTC Bus Stand', city: 'Chittoor', code: 'CTR', enquiryPhone: '08572-226611', platforms: 20, amenities: stdAmenities, connectingStates: ['Tamil Nadu', 'Karnataka'] },
      { name: 'Machilipatnam Bus Stand', city: 'Machilipatnam', code: 'MTM', enquiryPhone: '08672-222455', platforms: 16, amenities: stdAmenities, connectingStates: ['Telangana'] },
      { name: 'Amaravati Capital Bus Terminal', city: 'Amaravati', code: 'AMR', enquiryPhone: '0863-2501200', platforms: 24, amenities: hubAmenities, connectingStates: ['Telangana', 'Tamil Nadu'] },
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
      { name: 'Naharlagun Bus Terminal', city: 'Naharlagun', code: 'NHLN', enquiryPhone: '0360-2244243', platforms: 12, amenities: stdAmenities, connectingStates: ['Assam'] },
      { name: 'Pasighat Bus Station', city: 'Pasighat', code: 'PSG', enquiryPhone: '0368-2222241', platforms: 10, amenities: stdAmenities, connectingStates: ['Assam'] },
      { name: 'Tawang APSTS Bus Stand', city: 'Tawang', code: 'TWG', enquiryPhone: '03794-224255', platforms: 6, amenities: ['Waiting Hall', 'Tourist Helpdesk'], connectingStates: ['Assam'] },
      { name: 'Bomdila Bus Station', city: 'Bomdila', code: 'BMD', enquiryPhone: '03782-222112', platforms: 6, amenities: stdAmenities, connectingStates: ['Assam'] },
      { name: 'Ziro Hapoli Bus Stand', city: 'Ziro', code: 'ZRO', enquiryPhone: '03788-224233', platforms: 6, amenities: stdAmenities, connectingStates: ['Assam'] },
      { name: 'Tezu Bus Terminal', city: 'Tezu', code: 'TZU', enquiryPhone: '03804-222344', platforms: 8, amenities: stdAmenities, connectingStates: ['Assam'] },
      { name: 'Roing APSTS Stand', city: 'Roing', code: 'RNG', enquiryPhone: '03803-222455', platforms: 6, amenities: stdAmenities, connectingStates: ['Assam'] },
      { name: 'Aalo (Along) Bus Stand', city: 'Aalo', code: 'AAL', enquiryPhone: '03783-222322', platforms: 6, amenities: stdAmenities, connectingStates: ['Assam'] },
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
      { name: 'Inter-State Bus Terminal (ISBT) Betkuchi', city: 'Guwahati', code: 'GHY-ISBT', enquiryPhone: '0361-2270057', platforms: 48, amenities: hubAmenities, connectingStates: ['Meghalaya', 'Arunachal Pradesh', 'Nagaland', 'Tripura', 'West Bengal'] },
      { name: 'Paltan Bazar ASTC Station', city: 'Guwahati', code: 'PLTN', enquiryPhone: '0361-2730561', platforms: 22, amenities: ['Direct Railway Connectivity', 'Ticket Reservation Hub'], connectingStates: ['Meghalaya', 'West Bengal'] },
      { name: 'Silchar ASTC Bus Terminus', city: 'Silchar', code: 'SLC', enquiryPhone: '03842-262100', platforms: 20, amenities: stdAmenities, connectingStates: ['Tripura', 'Mizoram', 'Manipur'] },
      { name: 'Dibrugarh Chowkidinghee Bus Stand', city: 'Dibrugarh', code: 'DBR', enquiryPhone: '0373-2320144', platforms: 18, amenities: stdAmenities, connectingStates: ['Arunachal Pradesh'] },
      { name: 'Jorhat ISBT', city: 'Jorhat', code: 'JRH', enquiryPhone: '0376-2320344', platforms: 18, amenities: stdAmenities, connectingStates: ['Nagaland', 'Arunachal Pradesh'] },
      { name: 'Tezpur ASTC Bus Stand', city: 'Tezpur', code: 'TEZ', enquiryPhone: '03712-220144', platforms: 16, amenities: stdAmenities, connectingStates: ['Arunachal Pradesh'] },
      { name: 'Nagaon ASTC Terminal', city: 'Nagaon', code: 'NGN', enquiryPhone: '03672-233200', platforms: 16, amenities: stdAmenities, connectingStates: ['Meghalaya', 'Nagaland'] },
      { name: 'Tinsukia ASTC Station', city: 'Tinsukia', code: 'TSK', enquiryPhone: '0374-2330222', platforms: 16, amenities: stdAmenities, connectingStates: ['Arunachal Pradesh'] },
      { name: 'Bongaigaon Bus Terminus', city: 'Bongaigaon', code: 'BNGN', enquiryPhone: '03664-222233', platforms: 14, amenities: stdAmenities, connectingStates: ['West Bengal', 'Meghalaya'] },
      { name: 'Goalpara ASTC Stand', city: 'Goalpara', code: 'GLP', enquiryPhone: '03663-240111', platforms: 10, amenities: stdAmenities, connectingStates: ['Meghalaya'] },
      { name: 'Dhubri ASTC Bus Stand', city: 'Dhubri', code: 'DHB', enquiryPhone: '03662-230122', platforms: 10, amenities: stdAmenities, connectingStates: ['West Bengal'] },
      { name: 'Barpeta Road Bus Stand', city: 'Barpeta', code: 'BRP', enquiryPhone: '03666-260333', platforms: 12, amenities: stdAmenities, connectingStates: ['West Bengal'] },
      { name: 'Sivasagar ASTC Station', city: 'Sivasagar', code: 'SVS', enquiryPhone: '03772-222455', platforms: 12, amenities: stdAmenities, connectingStates: ['Nagaland'] },
      { name: 'North Lakhimpur Bus Stand', city: 'Lakhimpur', code: 'LKP', enquiryPhone: '03752-244122', platforms: 12, amenities: stdAmenities, connectingStates: ['Arunachal Pradesh'] },
      { name: 'Karimganj ASTC Bus Stand', city: 'Karimganj', code: 'KMG', enquiryPhone: '03843-262344', platforms: 10, amenities: stdAmenities, connectingStates: ['Tripura', 'Mizoram'] },
      { name: 'Diphu Bus Terminal', city: 'Diphu', code: 'DPH', enquiryPhone: '03671-272322', platforms: 10, amenities: stdAmenities, connectingStates: ['Nagaland'] },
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
      { name: 'Bhagalpur Tilkamanjhi Bus Stand', city: 'Bhagalpur', code: 'BGP', enquiryPhone: '0641-2400233', platforms: 24, amenities: stdAmenities, connectingStates: ['Jharkhand', 'West Bengal'] },
      { name: 'Darbhanga Dilli More Bus Stand', city: 'Darbhanga', code: 'DBG', enquiryPhone: '06272-222455', platforms: 22, amenities: stdAmenities, connectingStates: ['West Bengal', 'Nepal Border'] },
      { name: 'Purnia Bus Terminal', city: 'Purnia', code: 'PRN', enquiryPhone: '06454-242311', platforms: 22, amenities: stdAmenities, connectingStates: ['West Bengal', 'Jharkhand'] },
      { name: 'Begusarai Bus Stand', city: 'Begusarai', code: 'BGS', enquiryPhone: '06243-222455', platforms: 18, amenities: stdAmenities, connectingStates: ['Jharkhand', 'West Bengal'] },
      { name: 'Arrah BSRTC Bus Stand', city: 'Arrah', code: 'ARA', enquiryPhone: '06182-222311', platforms: 16, amenities: stdAmenities, connectingStates: ['Uttar Pradesh'] },
      { name: 'Chapra Bus Terminal', city: 'Chapra', code: 'CPR', enquiryPhone: '06152-242566', platforms: 16, amenities: stdAmenities, connectingStates: ['Uttar Pradesh'] },
      { name: 'Sasaram Bus Stand', city: 'Sasaram', code: 'SSM', enquiryPhone: '06184-222144', platforms: 16, amenities: stdAmenities, connectingStates: ['Uttar Pradesh', 'Jharkhand'] },
      { name: 'Nawada Bus Stand', city: 'Nawada', code: 'NWD', enquiryPhone: '06324-212344', platforms: 14, amenities: stdAmenities, connectingStates: ['Jharkhand'] },
      { name: 'Bihar Sharif Bus Stand', city: 'Bihar Sharif', code: 'BHS', enquiryPhone: '06112-232444', platforms: 18, amenities: stdAmenities, connectingStates: ['Jharkhand'] },
      { name: 'Katihar Bus Stand', city: 'Katihar', code: 'KIR', enquiryPhone: '06452-242555', platforms: 16, amenities: stdAmenities, connectingStates: ['West Bengal'] },
      { name: 'Munger Bus Stand', city: 'Munger', code: 'MGR', enquiryPhone: '06344-222355', platforms: 14, amenities: stdAmenities, connectingStates: ['Jharkhand'] },
      { name: 'Motihari Chhatauni Bus Stand', city: 'Motihari', code: 'MTH', enquiryPhone: '06252-232211', platforms: 16, amenities: stdAmenities, connectingStates: ['Uttar Pradesh', 'Nepal Border'] },
      { name: 'Bettiah Bus Stand', city: 'Bettiah', code: 'BTH', enquiryPhone: '06254-232122', platforms: 14, amenities: stdAmenities, connectingStates: ['Uttar Pradesh', 'Nepal Border'] },
      { name: 'Saharsa Bus Terminal', city: 'Saharsa', code: 'SHC', enquiryPhone: '06478-222133', platforms: 14, amenities: stdAmenities, connectingStates: ['West Bengal'] },
      { name: 'Samastipur Bus Stand', city: 'Samastipur', code: 'SPJ', enquiryPhone: '06274-222344', platforms: 16, amenities: stdAmenities, connectingStates: ['West Bengal'] },
      { name: 'Sitamarhi Bus Stand', city: 'Sitamarhi', code: 'SMI', enquiryPhone: '06226-250122', platforms: 12, amenities: stdAmenities, connectingStates: ['Nepal Border'] },
      { name: 'Aurangabad (Bihar) Bus Stand', city: 'Aurangabad Bihar', code: 'AUB', enquiryPhone: '06186-222344', platforms: 14, amenities: stdAmenities, connectingStates: ['Jharkhand', 'Uttar Pradesh'] },
      { name: 'Jamui Bus Stand', city: 'Jamui', code: 'JMU-BR', enquiryPhone: '06345-222455', platforms: 10, amenities: stdAmenities, connectingStates: ['Jharkhand'] },
      { name: 'Kishanganj Bus Terminal', city: 'Kishanganj', code: 'KNE', enquiryPhone: '06456-222311', platforms: 14, amenities: stdAmenities, connectingStates: ['West Bengal', 'Assam'] },
      { name: 'Siwan Bus Stand', city: 'Siwan', code: 'SWN', enquiryPhone: '06154-222144', platforms: 12, amenities: stdAmenities, connectingStates: ['Uttar Pradesh'] },
      { name: 'Hajipur Ramashish Chowk Bus Stand', city: 'Hajipur', code: 'HJP', enquiryPhone: '06224-272344', platforms: 14, amenities: stdAmenities, connectingStates: ['Uttar Pradesh'] },
      { name: 'Bodh Gaya Bus Stand', city: 'Bodh Gaya', code: 'BGY', enquiryPhone: '0631-2200455', platforms: 10, amenities: ['Pilgrim Helpdesk', 'Waiting Hall'], connectingStates: ['Jharkhand'] },
      { name: 'Banka Bus Stand', city: 'Banka', code: 'BNK', enquiryPhone: '06424-232122', platforms: 10, amenities: stdAmenities, connectingStates: ['Jharkhand'] },
      { name: 'Jehanabad Bus Stand', city: 'Jehanabad', code: 'JHD', enquiryPhone: '06114-222455', platforms: 10, amenities: stdAmenities, connectingStates: ['Jharkhand'] },
      { name: 'Dehri-on-Sone Bus Stand', city: 'Dehri', code: 'DOS', enquiryPhone: '06184-250122', platforms: 12, amenities: stdAmenities, connectingStates: ['Jharkhand', 'Uttar Pradesh'] },
      { name: 'Raxaul Border Bus Stand', city: 'Raxaul', code: 'RXL', enquiryPhone: '06255-220144', platforms: 10, amenities: stdAmenities, connectingStates: ['Nepal Border'] },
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
      { name: 'Sri Balaji Hi-Tech ISBT Bhatagaon', city: 'Raipur', code: 'RPR-ISBT', enquiryPhone: '0771-2423321', platforms: 42, amenities: hubAmenities, connectingStates: ['Maharashtra', 'Odisha', 'Madhya Pradesh', 'Jharkhand'] },
      { name: 'Bilaspur Hi-Tech Bus Stand (Tifra)', city: 'Bilaspur', code: 'BSP', enquiryPhone: '07752-224411', platforms: 32, amenities: stdAmenities, connectingStates: ['Madhya Pradesh', 'Odisha', 'Jharkhand'] },
      { name: 'Durg-Bhilai Central Bus Terminal', city: 'Durg', code: 'DRG', enquiryPhone: '0788-2322300', platforms: 25, amenities: stdAmenities, connectingStates: ['Maharashtra', 'Madhya Pradesh'] },
      { name: 'Bhilai Power House Bus Stand', city: 'Bhilai', code: 'BHL', enquiryPhone: '0788-2291122', platforms: 18, amenities: stdAmenities, connectingStates: ['Maharashtra', 'Odisha'] },
      { name: 'Korba Inter-City Bus Stand', city: 'Korba', code: 'KRB', enquiryPhone: '07759-222344', platforms: 18, amenities: stdAmenities, connectingStates: ['Madhya Pradesh', 'Jharkhand'] },
      { name: 'Ambikapur Pratiksha Bus Stand', city: 'Ambikapur', code: 'ABP', enquiryPhone: '07774-222144', platforms: 20, amenities: stdAmenities, connectingStates: ['Jharkhand', 'Uttar Pradesh', 'Madhya Pradesh'] },
      { name: 'Jashpur Bus Stand', city: 'Jashpur', code: 'JSP', enquiryPhone: '07763-222133', platforms: 12, amenities: stdAmenities, connectingStates: ['Jharkhand', 'Odisha'] },
      { name: 'Raigarh Kewadabadi Bus Stand', city: 'Raigarh', code: 'RIG', enquiryPhone: '07762-222355', platforms: 18, amenities: stdAmenities, connectingStates: ['Odisha', 'Jharkhand'] },
      { name: 'Jagdalpur Bus Terminal', city: 'Jagdalpur', code: 'JGD', enquiryPhone: '07782-222455', platforms: 20, amenities: stdAmenities, connectingStates: ['Odisha', 'Andhra Pradesh', 'Telangana'] },
      { name: 'Rajnandgaon Bus Stand', city: 'Rajnandgaon', code: 'RJN', enquiryPhone: '07744-222311', platforms: 16, amenities: stdAmenities, connectingStates: ['Maharashtra', 'Madhya Pradesh'] },
      { name: 'Dhamtari Bus Stand', city: 'Dhamtari', code: 'DMT', enquiryPhone: '07722-232122', platforms: 12, amenities: stdAmenities, connectingStates: ['Odisha'] },
      { name: 'Mahasamund Bus Stand', city: 'Mahasamund', code: 'MSM', enquiryPhone: '07723-222144', platforms: 12, amenities: stdAmenities, connectingStates: ['Odisha'] },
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
      { name: 'Kadamba Bus Terminus (KTC Panjim)', city: 'Panaji', code: 'PNJ-KTC', enquiryPhone: '0832-2438034', platforms: 35, amenities: hubAmenities, connectingStates: ['Maharashtra', 'Karnataka', 'Telangana'] },
      { name: 'Margao KTC Bus Stand', city: 'Margao', code: 'MRG-KTC', enquiryPhone: '0832-2714660', platforms: 30, amenities: ['Express Counter', 'Luggage Desk', 'Cafe'], connectingStates: ['Karnataka', 'Maharashtra'] },
      { name: 'Mapusa Bus Stand', city: 'Mapusa', code: 'MPS', enquiryPhone: '0832-2250220', platforms: 20, amenities: stdAmenities, connectingStates: ['Maharashtra'] },
      { name: 'Vasco da Gama KTC Bus Stand', city: 'Vasco da Gama', code: 'VSG', enquiryPhone: '0832-2512455', platforms: 18, amenities: stdAmenities, connectingStates: ['Karnataka', 'Maharashtra'] },
      { name: 'Ponda KTC Bus Stand', city: 'Ponda', code: 'PND', enquiryPhone: '0832-2312344', platforms: 14, amenities: stdAmenities, connectingStates: ['Karnataka'] },
      { name: 'Canacona Bus Stand', city: 'Canacona', code: 'CNC', enquiryPhone: '0832-2643222', platforms: 10, amenities: stdAmenities, connectingStates: ['Karnataka'] },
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
      { name: 'Gita Mandir Central Bus Station (GSRTC Hub)', city: 'Ahmedabad', code: 'ADI-GTR', enquiryPhone: '1800-233-6655', platforms: 55, amenities: hubAmenities, connectingStates: ['Rajasthan', 'Maharashtra', 'Madhya Pradesh', 'Delhi'] },
      { name: 'Gandhinagar Pathikashram Bus Station', city: 'Gandhinagar', code: 'GND', enquiryPhone: '079-23222455', platforms: 26, amenities: stdAmenities, connectingStates: ['Rajasthan', 'Maharashtra'] },
      { name: 'Vadodara Central Bus Station (Ved Transcube)', city: 'Vadodara', code: 'BRC-CBS', enquiryPhone: '0265-2423321', platforms: 45, amenities: hubAmenities, connectingStates: ['Maharashtra', 'Rajasthan', 'Madhya Pradesh'] },
      { name: 'Surat Central Bus Station', city: 'Surat', code: 'ST-CBS', enquiryPhone: '0261-2422020', platforms: 40, amenities: hubAmenities, connectingStates: ['Maharashtra', 'Rajasthan', 'Goa'] },
      { name: 'Rajkot GSRTC Bus Port', city: 'Rajkot', code: 'RJT-CBS', enquiryPhone: '0281-2224151', platforms: 38, amenities: hubAmenities, connectingStates: ['Rajasthan', 'Maharashtra'] },
      { name: 'Bhavnagar Central Bus Stand', city: 'Bhavnagar', code: 'BHV', enquiryPhone: '0278-2424122', platforms: 26, amenities: stdAmenities, connectingStates: ['Maharashtra'] },
      { name: 'Jamnagar GSRTC Bus Station', city: 'Jamnagar', code: 'JMN', enquiryPhone: '0288-2550244', platforms: 24, amenities: stdAmenities, connectingStates: ['Rajasthan'] },
      { name: 'Junagadh Bus Station', city: 'Junagadh', code: 'JND', enquiryPhone: '0285-2620444', platforms: 22, amenities: stdAmenities, connectingStates: ['Maharashtra'] },
      { name: 'Bhuj (Kutch) Bus Station', city: 'Bhuj', code: 'BHJ', enquiryPhone: '02832-220144', platforms: 20, amenities: stdAmenities, connectingStates: ['Rajasthan'] },
      { name: 'Anand Bus Port', city: 'Anand', code: 'AND', enquiryPhone: '02692-242233', platforms: 22, amenities: stdAmenities, connectingStates: ['Maharashtra', 'Madhya Pradesh'] },
      { name: 'Vapi GSRTC Bus Stand', city: 'Vapi', code: 'VPI', enquiryPhone: '0260-2422144', platforms: 20, amenities: stdAmenities, connectingStates: ['Maharashtra', 'DNH&DD'] },
      { name: 'Navsari Bus Station', city: 'Navsari', code: 'NVS', enquiryPhone: '02637-250144', platforms: 18, amenities: stdAmenities, connectingStates: ['Maharashtra'] },
      { name: 'Bharuch GSRTC Bus Port', city: 'Bharuch', code: 'BH', enquiryPhone: '02642-222344', platforms: 22, amenities: stdAmenities, connectingStates: ['Maharashtra'] },
      { name: 'Mehsana Bus Station', city: 'Mehsana', code: 'MSH', enquiryPhone: '02762-252344', platforms: 22, amenities: stdAmenities, connectingStates: ['Rajasthan'] },
      { name: 'Palanpur Bus Station', city: 'Palanpur', code: 'PNU', enquiryPhone: '02742-252133', platforms: 18, amenities: stdAmenities, connectingStates: ['Rajasthan'] },
      { name: 'Porbandar Bus Station', city: 'Porbandar', code: 'PBD', enquiryPhone: '0286-2242122', platforms: 14, amenities: stdAmenities, connectingStates: ['Maharashtra'] },
      { name: 'Dwarka GSRTC Bus Stand', city: 'Dwarka', code: 'DWK', enquiryPhone: '02892-234122', platforms: 12, amenities: stdAmenities, connectingStates: ['Rajasthan'] },
      { name: 'Somnath Veraval Bus Stand', city: 'Somnath', code: 'SMN', enquiryPhone: '02876-231244', platforms: 14, amenities: stdAmenities, connectingStates: ['Maharashtra'] },
      { name: 'Morbi Bus Station', city: 'Morbi', code: 'MRB', enquiryPhone: '02822-220144', platforms: 16, amenities: stdAmenities, connectingStates: ['Rajasthan'] },
      { name: 'Godhra Bus Station', city: 'Godhra', code: 'GDR', enquiryPhone: '02672-242133', platforms: 16, amenities: stdAmenities, connectingStates: ['Madhya Pradesh', 'Rajasthan'] },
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
      { name: 'Gurugram Rajiv Chowk & ISBT', city: 'Gurugram', code: 'GGN-ISBT', enquiryPhone: '0124-2320222', platforms: 35, amenities: hubAmenities, connectingStates: ['Delhi', 'Rajasthan', 'Punjab', 'Uttar Pradesh'] },
      { name: 'Faridabad NIT Bus Stand', city: 'Faridabad', code: 'FBD', enquiryPhone: '0129-2415678', platforms: 25, amenities: stdAmenities, connectingStates: ['Delhi', 'Uttar Pradesh', 'Rajasthan'] },
      { name: 'Ambala Cantt General Bus Stand', city: 'Ambala', code: 'UMB', enquiryPhone: '0171-2640248', platforms: 30, amenities: hubAmenities, connectingStates: ['Punjab', 'Himachal Pradesh', 'Chandigarh', 'Delhi', 'Jammu & Kashmir'] },
      { name: 'Panipat Bus Stand', city: 'Panipat', code: 'PNP', enquiryPhone: '0180-2640476', platforms: 22, amenities: stdAmenities, connectingStates: ['Delhi', 'Punjab', 'Himachal Pradesh'] },
      { name: 'Karnal General Bus Stand', city: 'Karnal', code: 'KUN', enquiryPhone: '0184-2252122', platforms: 24, amenities: stdAmenities, connectingStates: ['Delhi', 'Punjab', 'Chandigarh'] },
      { name: 'Hisar Bus Stand', city: 'Hisar', code: 'HSR', enquiryPhone: '01662-233144', platforms: 26, amenities: stdAmenities, connectingStates: ['Rajasthan', 'Punjab', 'Delhi'] },
      { name: 'Rohtak General Bus Stand', city: 'Rohtak', code: 'ROK', enquiryPhone: '01262-242122', platforms: 24, amenities: stdAmenities, connectingStates: ['Delhi', 'Rajasthan'] },
      { name: 'Sonipat Bus Stand', city: 'Sonipat', code: 'SNP', enquiryPhone: '0130-2241122', platforms: 18, amenities: stdAmenities, connectingStates: ['Delhi', 'Uttar Pradesh'] },
      { name: 'Kurukshetra Pipli Bus Stand', city: 'Kurukshetra', code: 'KKR', enquiryPhone: '01744-220144', platforms: 18, amenities: stdAmenities, connectingStates: ['Delhi', 'Chandigarh', 'Punjab'] },
      { name: 'Sirsa Bus Stand', city: 'Sirsa', code: 'SSA', enquiryPhone: '01666-220144', platforms: 18, amenities: stdAmenities, connectingStates: ['Punjab', 'Rajasthan'] },
      { name: 'Rewari Bus Stand', city: 'Rewari', code: 'RE', enquiryPhone: '01274-225122', platforms: 16, amenities: stdAmenities, connectingStates: ['Rajasthan', 'Delhi'] },
      { name: 'Yamunanagar Bus Stand', city: 'Yamunanagar', code: 'YNR', enquiryPhone: '01732-227144', platforms: 18, amenities: stdAmenities, connectingStates: ['Himachal Pradesh', 'Uttarakhand', 'Uttar Pradesh'] },
      { name: 'Bhiwani Bus Stand', city: 'Bhiwani', code: 'BNW', enquiryPhone: '01664-242144', platforms: 16, amenities: stdAmenities, connectingStates: ['Rajasthan', 'Delhi'] },
      { name: 'Panchkula ISBT Sector 5', city: 'Panchkula', code: 'PKL', enquiryPhone: '0172-2560222', platforms: 20, amenities: stdAmenities, connectingStates: ['Chandigarh', 'Himachal Pradesh', 'Punjab'] },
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
      { name: 'Shimla ISBT Tutikandi', city: 'Shimla', code: 'SML-ISBT', enquiryPhone: '0177-2656326', platforms: 30, amenities: hubAmenities, connectingStates: ['Delhi', 'Chandigarh', 'Punjab', 'Haryana', 'Uttarakhand'] },
      { name: 'Manali Private & HRTC Bus Stand', city: 'Manali', code: 'MNL-BS', enquiryPhone: '01902-252323', platforms: 20, amenities: ['Snow Route Gear Help', 'AC Volvo Bays', 'Overnight Luggage Room'], connectingStates: ['Delhi', 'Chandigarh', 'Punjab', 'Ladakh'] },
      { name: 'Dharamshala & Mcleodganj Bus Stand', city: 'Dharamshala', code: 'DHM-BS', enquiryPhone: '01892-224903', platforms: 18, amenities: stdAmenities, connectingStates: ['Delhi', 'Punjab', 'Chandigarh'] },
      { name: 'Mandi HRTC Bus Terminal', city: 'Mandi', code: 'MND', enquiryPhone: '01905-235538', platforms: 22, amenities: stdAmenities, connectingStates: ['Delhi', 'Chandigarh', 'Punjab'] },
      { name: 'Kullu Sarvari Bus Stand', city: 'Kullu', code: 'KLU', enquiryPhone: '01902-222728', platforms: 18, amenities: stdAmenities, connectingStates: ['Delhi', 'Chandigarh', 'Ladakh'] },
      { name: 'Solan Bypass HRTC Stand', city: 'Solan', code: 'SLN', enquiryPhone: '01792-220144', platforms: 16, amenities: stdAmenities, connectingStates: ['Chandigarh', 'Haryana', 'Delhi'] },
      { name: 'Una ISBT Bus Stand', city: 'Una', code: 'UNA', enquiryPhone: '01975-226144', platforms: 16, amenities: stdAmenities, connectingStates: ['Punjab', 'Chandigarh', 'Delhi'] },
      { name: 'Kangra Bus Stand', city: 'Kangra', code: 'KNG', enquiryPhone: '01892-265122', platforms: 14, amenities: stdAmenities, connectingStates: ['Punjab', 'Delhi'] },
      { name: 'Hamirpur HRTC Stand', city: 'Hamirpur', code: 'HMR', enquiryPhone: '01972-222344', platforms: 14, amenities: stdAmenities, connectingStates: ['Punjab', 'Chandigarh'] },
      { name: 'Bilaspur (HP) HRTC Bus Stand', city: 'Bilaspur HP', code: 'BLP-HP', enquiryPhone: '01978-222144', platforms: 14, amenities: stdAmenities, connectingStates: ['Chandigarh', 'Punjab'] },
      { name: 'Chamba HRTC Bus Stand', city: 'Chamba', code: 'CHM', enquiryPhone: '01899-222144', platforms: 10, amenities: stdAmenities, connectingStates: ['Punjab', 'Jammu & Kashmir'] },
      { name: 'Dalhousie Bus Stand', city: 'Dalhousie', code: 'DLS', enquiryPhone: '01899-240122', platforms: 8, amenities: stdAmenities, connectingStates: ['Punjab'] },
      { name: 'Nahan Bus Stand', city: 'Nahan', code: 'NHN', enquiryPhone: '01702-222144', platforms: 10, amenities: stdAmenities, connectingStates: ['Haryana', 'Uttarakhand'] },
      { name: 'Keylong Bus Stand (Lahaul)', city: 'Keylong', code: 'KYL', enquiryPhone: '01900-222244', platforms: 6, amenities: stdAmenities, connectingStates: ['Ladakh'] },
    ]
  },
  {
    state: 'Jharkhand',
    type: 'STATE',
    code: 'JH',
    capital: 'Ranchi',
    rtcName: 'JSRTC',
    rtcFullName: 'Jharkhand State Road Transport Corporation',
    majorBusStands: [
      // All 24 District Headquarters + Key Industrial & Junction Town Depots
      { name: 'Birsa Munda Bus Terminal (Khadgarha)', city: 'Ranchi', code: 'RNC-KHAD', enquiryPhone: '0651-2460023', platforms: 45, amenities: hubAmenities, connectingStates: ['Bihar', 'West Bengal', 'Odisha', 'Chhattisgarh', 'Uttar Pradesh'] },
      { name: 'ITI Bus Stand (Piska More)', city: 'Ranchi', code: 'RNC-ITI', enquiryPhone: '0651-2510112', platforms: 18, amenities: stdAmenities, connectingStates: ['Bihar', 'Chhattisgarh', 'Uttar Pradesh'] },
      { name: 'Government Bus Depot (Station Road)', city: 'Ranchi', code: 'RNC-GOV', enquiryPhone: '0651-2460025', platforms: 16, amenities: stdAmenities, connectingStates: ['Bihar', 'West Bengal', 'Odisha'] },
      { name: 'Jamshedpur Mango Bus Terminus', city: 'Jamshedpur', code: 'JSR-MNG', enquiryPhone: '0657-2361005', platforms: 34, amenities: hubAmenities, connectingStates: ['West Bengal', 'Odisha', 'Bihar'] },
      { name: 'Sakchi & Bistupur Mini Bus Stand', city: 'Jamshedpur', code: 'JSR-SKC', enquiryPhone: '0657-2422110', platforms: 14, amenities: stdAmenities, connectingStates: ['West Bengal', 'Odisha'] },
      { name: 'Dhanbad Bartand Bus Stand', city: 'Dhanbad', code: 'DHN-BRT', enquiryPhone: '0326-2311200', platforms: 28, amenities: hubAmenities, connectingStates: ['West Bengal', 'Bihar', 'Uttar Pradesh'] },
      { name: 'Bokaro Naya More Bus Stand', city: 'Bokaro Steel City', code: 'BKR-NYM', enquiryPhone: '06542-242120', platforms: 26, amenities: hubAmenities, connectingStates: ['Bihar', 'West Bengal', 'Odisha'] },
      { name: 'Chas Bus Stand', city: 'Chas', code: 'CHS', enquiryPhone: '06542-235144', platforms: 14, amenities: stdAmenities, connectingStates: ['West Bengal', 'Bihar'] },
      { name: 'Deoghar ISBT (Baagh Mara)', city: 'Deoghar', code: 'DGH-ISBT', enquiryPhone: '06432-232455', platforms: 26, amenities: ['Pilgrim Rest Hall', 'AC Waiting Hall', 'Food Court', 'Cloak Room'], connectingStates: ['Bihar', 'West Bengal'] },
      { name: 'Hazaribagh New Bus Stand (Kora)', city: 'Hazaribagh', code: 'HZB-NBS', enquiryPhone: '06546-222344', platforms: 24, amenities: stdAmenities, connectingStates: ['Bihar', 'West Bengal', 'Uttar Pradesh'] },
      { name: 'Giridih Bus Terminal', city: 'Giridih', code: 'GRD', enquiryPhone: '06532-222455', platforms: 20, amenities: stdAmenities, connectingStates: ['Bihar', 'West Bengal'] },
      { name: 'Dumka Government & Private Bus Stand', city: 'Dumka', code: 'DMK', enquiryPhone: '06434-222144', platforms: 20, amenities: stdAmenities, connectingStates: ['West Bengal', 'Bihar'] },
      { name: 'Medininagar (Daltonganj) Shahpur Bus Stand', city: 'Medininagar', code: 'DTG', enquiryPhone: '06562-222344', platforms: 22, amenities: stdAmenities, connectingStates: ['Bihar', 'Uttar Pradesh', 'Chhattisgarh'] },
      { name: 'Chaibasa Bus Stand (West Singhbhum)', city: 'Chaibasa', code: 'CBS', enquiryPhone: '06582-256122', platforms: 18, amenities: stdAmenities, connectingStates: ['Odisha', 'West Bengal'] },
      { name: 'Gumla Bus Stand', city: 'Gumla', code: 'GML', enquiryPhone: '06524-223144', platforms: 16, amenities: stdAmenities, connectingStates: ['Chhattisgarh', 'Odisha'] },
      { name: 'Lohardaga Bus Stand', city: 'Lohardaga', code: 'LHD', enquiryPhone: '06526-224133', platforms: 14, amenities: stdAmenities, connectingStates: ['Chhattisgarh', 'Bihar'] },
      { name: 'Ramgarh Cantt Bus Stand', city: 'Ramgarh', code: 'RMG', enquiryPhone: '06553-222144', platforms: 18, amenities: stdAmenities, connectingStates: ['Bihar', 'West Bengal'] },
      { name: 'Koderma Bus Stand', city: 'Koderma', code: 'KDR', enquiryPhone: '06534-252133', platforms: 16, amenities: stdAmenities, connectingStates: ['Bihar', 'Uttar Pradesh'] },
      { name: 'Jhumri Tilaiya Bus Stand', city: 'Jhumri Tilaiya', code: 'JMT', enquiryPhone: '06534-224155', platforms: 12, amenities: stdAmenities, connectingStates: ['Bihar'] },
      { name: 'Chatra Bus Stand', city: 'Chatra', code: 'CTR-JH', enquiryPhone: '06541-222144', platforms: 12, amenities: stdAmenities, connectingStates: ['Bihar'] },
      { name: 'Garhwa Bus Stand', city: 'Garhwa', code: 'GRW', enquiryPhone: '06561-222133', platforms: 14, amenities: stdAmenities, connectingStates: ['Uttar Pradesh', 'Chhattisgarh', 'Bihar'] },
      { name: 'Latehar Bus Stand', city: 'Latehar', code: 'LTH', enquiryPhone: '06565-247144', platforms: 12, amenities: stdAmenities, connectingStates: ['Bihar', 'Chhattisgarh'] },
      { name: 'Simdega Bus Stand', city: 'Simdega', code: 'SMD', enquiryPhone: '06525-225133', platforms: 12, amenities: stdAmenities, connectingStates: ['Odisha', 'Chhattisgarh'] },
      { name: 'Khunti Bus Stand', city: 'Khunti', code: 'KHT', enquiryPhone: '06528-220144', platforms: 10, amenities: stdAmenities, connectingStates: ['Odisha'] },
      { name: 'Seraikela Bus Stand', city: 'Seraikela', code: 'SRK', enquiryPhone: '06597-234122', platforms: 10, amenities: stdAmenities, connectingStates: ['Odisha', 'West Bengal'] },
      { name: 'Jamtara Bus Stand', city: 'Jamtara', code: 'JMT-JH', enquiryPhone: '06433-222144', platforms: 12, amenities: stdAmenities, connectingStates: ['West Bengal', 'Bihar'] },
      { name: 'Godda Bus Stand', city: 'Godda', code: 'GDD', enquiryPhone: '06422-222144', platforms: 12, amenities: stdAmenities, connectingStates: ['Bihar', 'West Bengal'] },
      { name: 'Pakur Bus Stand', city: 'Pakur', code: 'PKR', enquiryPhone: '06435-222133', platforms: 12, amenities: stdAmenities, connectingStates: ['West Bengal', 'Bihar'] },
      { name: 'Sahibganj Bus Stand', city: 'Sahibganj', code: 'SBG', enquiryPhone: '06436-222144', platforms: 12, amenities: stdAmenities, connectingStates: ['Bihar', 'West Bengal'] },
      // Key Jharkhand Town & Industrial Depots
      { name: 'Phusro & Bermo Coal Belt Bus Stand', city: 'Phusro', code: 'PHS', enquiryPhone: '06549-220122', platforms: 10, amenities: stdAmenities, connectingStates: ['West Bengal', 'Bihar'] },
      { name: 'Ghatshila Bus Stand', city: 'Ghatshila', code: 'GTS', enquiryPhone: '06585-225122', platforms: 10, amenities: stdAmenities, connectingStates: ['West Bengal', 'Odisha'] },
      { name: 'Chakradharpur Bus Stand', city: 'Chakradharpur', code: 'CKP', enquiryPhone: '06587-238122', platforms: 12, amenities: stdAmenities, connectingStates: ['Odisha'] },
      { name: 'Jharia Bus Stand', city: 'Jharia', code: 'JHR', enquiryPhone: '0326-2461122', platforms: 10, amenities: stdAmenities, connectingStates: ['West Bengal'] },
      { name: 'Madhupur Bus Stand', city: 'Madhupur', code: 'MDP', enquiryPhone: '06438-224122', platforms: 10, amenities: stdAmenities, connectingStates: ['West Bengal', 'Bihar'] },
      { name: 'Barhi GT Road Bus Stand', city: 'Barhi', code: 'BRH', enquiryPhone: '06543-222122', platforms: 10, amenities: stdAmenities, connectingStates: ['Bihar', 'Uttar Pradesh', 'West Bengal'] },
      { name: 'Chandil Junction Bus Stand', city: 'Chandil', code: 'CND', enquiryPhone: '06591-232122', platforms: 8, amenities: stdAmenities, connectingStates: ['West Bengal', 'Odisha'] },
      { name: 'Rajmahal Ferry & Bus Stand', city: 'Rajmahal', code: 'RJM', enquiryPhone: '06426-222122', platforms: 8, amenities: stdAmenities, connectingStates: ['West Bengal', 'Bihar'] },
      { name: 'Nagar Untari (Banshidhar Nagar) Bus Stand', city: 'Nagar Untari', code: 'NGU', enquiryPhone: '06564-232122', platforms: 8, amenities: stdAmenities, connectingStates: ['Uttar Pradesh', 'Chhattisgarh'] },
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
      { name: 'Kempegowda Bus Station (Majestic Terminal 1 & 2)', city: 'Bengaluru', code: 'BLR-MAJ', enquiryPhone: '080-22221321', platforms: 80, amenities: hubAmenities, connectingStates: ['Tamil Nadu', 'Kerala', 'Andhra Pradesh', 'Telangana', 'Goa', 'Maharashtra'] },
      { name: 'Shantinagar Bus Station (BMTC/KSRTC Hub)', city: 'Bengaluru', code: 'BLR-SNT', enquiryPhone: '080-22221322', platforms: 35, amenities: ['Tamil Nadu / Kerala Express Bays', 'Airport Vayu Vajra Lounge'], connectingStates: ['Tamil Nadu', 'Kerala', 'Andhra Pradesh'] },
      { name: 'Satellite Bus Station (Mysore Road MCTC)', city: 'Bengaluru', code: 'BLR-MCTC', enquiryPhone: '080-26756666', platforms: 32, amenities: stdAmenities, connectingStates: ['Kerala', 'Tamil Nadu'] },
      { name: 'Mysuru KSRTC Sub-Urban Bus Stand', city: 'Mysuru', code: 'MYS-SBS', enquiryPhone: '0821-2443602', platforms: 45, amenities: hubAmenities, connectingStates: ['Kerala', 'Tamil Nadu', 'Goa'] },
      { name: 'Mangaluru KSRTC Bus Stand (Bejai)', city: 'Mangaluru', code: 'IXE-BEJ', enquiryPhone: '0824-2211243', platforms: 38, amenities: hubAmenities, connectingStates: ['Kerala', 'Goa', 'Maharashtra'] },
      { name: 'Hubballi New Bus Stand (NWKRTC HQ)', city: 'Hubballi', code: 'HBX', enquiryPhone: '0836-2237210', platforms: 40, amenities: hubAmenities, connectingStates: ['Maharashtra', 'Goa', 'Telangana'] },
      { name: 'Belagavi Central Bus Stand', city: 'Belagavi', code: 'BGM', enquiryPhone: '0831-2422144', platforms: 32, amenities: stdAmenities, connectingStates: ['Maharashtra', 'Goa'] },
      { name: 'Dharwad Old & New Bus Stand', city: 'Dharwad', code: 'DWR', enquiryPhone: '0836-2441222', platforms: 24, amenities: stdAmenities, connectingStates: ['Maharashtra', 'Goa'] },
      { name: 'Kalaburagi Central Bus Stand', city: 'Kalaburagi', code: 'KLB', enquiryPhone: '08472-220144', platforms: 30, amenities: stdAmenities, connectingStates: ['Telangana', 'Maharashtra'] },
      { name: 'Ballari Central Bus Stand', city: 'Ballari', code: 'BLY', enquiryPhone: '08392-272144', platforms: 26, amenities: stdAmenities, connectingStates: ['Andhra Pradesh', 'Telangana'] },
      { name: 'Shivamogga KSRTC Bus Stand', city: 'Shivamogga', code: 'SMG', enquiryPhone: '08182-222144', platforms: 26, amenities: stdAmenities, connectingStates: ['Goa', 'Kerala'] },
      { name: 'Udupi Service & KSRTC Bus Stand', city: 'Udupi', code: 'UDP', enquiryPhone: '0820-2520144', platforms: 24, amenities: stdAmenities, connectingStates: ['Kerala', 'Goa'] },
      { name: 'Davanagere KSRTC Bus Stand', city: 'Davanagere', code: 'DVG', enquiryPhone: '08192-252144', platforms: 24, amenities: stdAmenities, connectingStates: ['Maharashtra', 'Goa'] },
      { name: 'Tumakuru KSRTC Bus Stand', city: 'Tumakuru', code: 'TMK', enquiryPhone: '0816-2272144', platforms: 22, amenities: stdAmenities, connectingStates: ['Andhra Pradesh'] },
      { name: 'Hassan New Bus Stand', city: 'Hassan', code: 'HAS', enquiryPhone: '08172-268144', platforms: 22, amenities: stdAmenities, connectingStates: ['Kerala'] },
      { name: 'Madikeri (Coorg) KSRTC Bus Stand', city: 'Madikeri', code: 'MDK', enquiryPhone: '08272-225144', platforms: 14, amenities: stdAmenities, connectingStates: ['Kerala'] },
      { name: 'Hosapete (Hampi) Bus Stand', city: 'Hosapete', code: 'HPT', enquiryPhone: '08394-224144', platforms: 18, amenities: stdAmenities, connectingStates: ['Andhra Pradesh', 'Telangana'] },
      { name: 'Vijayapura Central Bus Stand', city: 'Vijayapura', code: 'BJP', enquiryPhone: '08352-250144', platforms: 24, amenities: stdAmenities, connectingStates: ['Maharashtra', 'Telangana'] },
      { name: 'Raichur Bus Stand', city: 'Raichur', code: 'RCR', enquiryPhone: '08532-230144', platforms: 20, amenities: stdAmenities, connectingStates: ['Telangana', 'Andhra Pradesh'] },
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
      { name: 'Thampanoor Central Bus Station', city: 'Thiruvananthapuram', code: 'TRV-THMP', enquiryPhone: '0471-2323886', platforms: 45, amenities: hubAmenities, connectingStates: ['Tamil Nadu', 'Karnataka'] },
      { name: 'Vyttila Mobility Hub (KSRTC Terminal)', city: 'Kochi', code: 'COK-VYTL', enquiryPhone: '0484-2372033', platforms: 55, amenities: hubAmenities, connectingStates: ['Tamil Nadu', 'Karnataka', 'Goa'] },
      { name: 'Kozhikode KSRTC Terminal (Mavoor Road)', city: 'Kozhikode', code: 'CCJ-MVR', enquiryPhone: '0495-2723796', platforms: 36, amenities: hubAmenities, connectingStates: ['Karnataka', 'Tamil Nadu'] },
      { name: 'Thrissur KSRTC Bus Stand', city: 'Thrissur', code: 'TCR', enquiryPhone: '0487-2421150', platforms: 28, amenities: stdAmenities, connectingStates: ['Tamil Nadu', 'Karnataka'] },
      { name: 'Kollam KSRTC Bus Station', city: 'Kollam', code: 'QLN', enquiryPhone: '0474-2752008', platforms: 24, amenities: stdAmenities, connectingStates: ['Tamil Nadu'] },
      { name: 'Alappuzha KSRTC Bus Stand', city: 'Alappuzha', code: 'ALP', enquiryPhone: '0477-2252501', platforms: 20, amenities: stdAmenities, connectingStates: ['Tamil Nadu'] },
      { name: 'Kottayam KSRTC Bus Stand', city: 'Kottayam', code: 'KTM', enquiryPhone: '0481-2562908', platforms: 22, amenities: stdAmenities, connectingStates: ['Tamil Nadu'] },
      { name: 'Kannur KSRTC Bus Terminal', city: 'Kannur', code: 'CAN', enquiryPhone: '0497-2707777', platforms: 24, amenities: stdAmenities, connectingStates: ['Karnataka', 'Goa'] },
      { name: 'Palakkad KSRTC Bus Stand', city: 'Palakkad', code: 'PGT', enquiryPhone: '0491-2520098', platforms: 22, amenities: stdAmenities, connectingStates: ['Tamil Nadu', 'Karnataka'] },
      { name: 'Malappuram KSRTC Bus Stand', city: 'Malappuram', code: 'MLP', enquiryPhone: '0483-2734950', platforms: 18, amenities: stdAmenities, connectingStates: ['Tamil Nadu'] },
      { name: 'Kalpetta (Wayanad) Bus Stand', city: 'Kalpetta', code: 'KLP', enquiryPhone: '04936-202611', platforms: 14, amenities: stdAmenities, connectingStates: ['Karnataka', 'Tamil Nadu'] },
      { name: 'Munnar KSRTC Bus Stand', city: 'Munnar', code: 'MNR', enquiryPhone: '04865-230201', platforms: 10, amenities: stdAmenities, connectingStates: ['Tamil Nadu'] },
      { name: 'Kasaragod KSRTC Bus Stand', city: 'Kasaragod', code: 'KGQ', enquiryPhone: '04994-230677', platforms: 16, amenities: stdAmenities, connectingStates: ['Karnataka'] },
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
      { name: 'Kushabhau Thakre ISBT', city: 'Bhopal', code: 'BHO-ISBT', enquiryPhone: '0755-2550100', platforms: 42, amenities: hubAmenities, connectingStates: ['Maharashtra', 'Rajasthan', 'Uttar Pradesh', 'Gujarat', 'Chhattisgarh'] },
      { name: 'Sarwate Bus Stand & AICTSL Hub', city: 'Indore', code: 'IDR-SRW', enquiryPhone: '0731-2533333', platforms: 40, amenities: hubAmenities, connectingStates: ['Maharashtra', 'Gujarat', 'Rajasthan', 'Uttar Pradesh'] },
      { name: 'Gwalior ISBT (Gola Ka Mandir)', city: 'Gwalior', code: 'GWL-ISBT', enquiryPhone: '0751-2480034', platforms: 32, amenities: stdAmenities, connectingStates: ['Uttar Pradesh', 'Rajasthan', 'Delhi', 'Haryana'] },
      { name: 'Jabalpur Damoh Naka ISBT', city: 'Jabalpur', code: 'JBP-ISBT', enquiryPhone: '0761-2400100', platforms: 30, amenities: stdAmenities, connectingStates: ['Chhattisgarh', 'Maharashtra', 'Uttar Pradesh'] },
      { name: 'Ujjain Nanakheda Bus Stand', city: 'Ujjain', code: 'UJN', enquiryPhone: '0734-2512144', platforms: 26, amenities: ['Pilgrim Rest Hall', 'AC Waiting Hall', 'Cloak Room'], connectingStates: ['Rajasthan', 'Gujarat', 'Maharashtra'] },
      { name: 'Sagar Central Bus Stand', city: 'Sagar', code: 'SGR', enquiryPhone: '07582-222144', platforms: 20, amenities: stdAmenities, connectingStates: ['Uttar Pradesh'] },
      { name: 'Satna Bus Stand', city: 'Satna', code: 'STA', enquiryPhone: '07672-222344', platforms: 18, amenities: stdAmenities, connectingStates: ['Uttar Pradesh', 'Chhattisgarh'] },
      { name: 'Rewa New Bus Stand', city: 'Rewa', code: 'RWA', enquiryPhone: '07662-242144', platforms: 20, amenities: stdAmenities, connectingStates: ['Uttar Pradesh', 'Jharkhand'] },
      { name: 'Ratlam Central Bus Stand', city: 'Ratlam', code: 'RTM', enquiryPhone: '07412-232144', platforms: 18, amenities: stdAmenities, connectingStates: ['Rajasthan', 'Gujarat'] },
      { name: 'Dewas Bus Stand', city: 'Dewas', code: 'DWS', enquiryPhone: '07272-222144', platforms: 16, amenities: stdAmenities, connectingStates: ['Maharashtra', 'Gujarat'] },
      { name: 'Singrauli Waidhan Bus Stand', city: 'Singrauli', code: 'SGL', enquiryPhone: '07805-244144', platforms: 16, amenities: stdAmenities, connectingStates: ['Uttar Pradesh', 'Jharkhand', 'Chhattisgarh'] },
      { name: 'Chhindwara Bus Stand', city: 'Chhindwara', code: 'CHW', enquiryPhone: '07162-242144', platforms: 16, amenities: stdAmenities, connectingStates: ['Maharashtra'] },
      { name: 'Katni Bus Stand', city: 'Katni', code: 'KTN', enquiryPhone: '07622-222144', platforms: 16, amenities: stdAmenities, connectingStates: ['Chhattisgarh', 'Uttar Pradesh'] },
      { name: 'Khandwa Bus Stand', city: 'Khandwa', code: 'KNW', enquiryPhone: '0733-222144', platforms: 14, amenities: stdAmenities, connectingStates: ['Maharashtra'] },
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
      { name: 'Mumbai Central ST Depot (MSRTC HQ)', city: 'Mumbai', code: 'BOM-CEN', enquiryPhone: '022-23074272', platforms: 45, amenities: hubAmenities, connectingStates: ['Gujarat', 'Goa', 'Karnataka', 'Madhya Pradesh', 'Rajasthan'] },
      { name: 'Borivali ST Bus Stand (Nancy Colony)', city: 'Mumbai', code: 'BOM-BVI', enquiryPhone: '022-28921828', platforms: 25, amenities: stdAmenities, connectingStates: ['Gujarat', 'Rajasthan', 'Goa'] },
      { name: 'Shivaji Nagar & Swargate Bus Stand', city: 'Pune', code: 'PNQ-SWR', enquiryPhone: '020-24440084', platforms: 60, amenities: hubAmenities, connectingStates: ['Karnataka', 'Goa', 'Gujarat', 'Telangana', 'Andhra Pradesh'] },
      { name: 'Nagpur Ganeshpeth Central Bus Station', city: 'Nagpur', code: 'NAG-GNS', enquiryPhone: '0712-2726221', platforms: 48, amenities: hubAmenities, connectingStates: ['Madhya Pradesh', 'Chhattisgarh', 'Telangana', 'Andhra Pradesh'] },
      { name: 'Nashik CBS (Thakkar Bazaar)', city: 'Nashik', code: 'NSK-CBS', enquiryPhone: '0253-2591666', platforms: 35, amenities: stdAmenities, connectingStates: ['Gujarat', 'Madhya Pradesh'] },
      { name: 'Chhatrapati Sambhajinagar Central Bus Stand', city: 'Chhatrapati Sambhajinagar', code: 'IXU-CBS', enquiryPhone: '0240-2331115', platforms: 32, amenities: stdAmenities, connectingStates: ['Gujarat', 'Karnataka', 'Madhya Pradesh'] },
      { name: 'Thane Vandana ST Bus Stand', city: 'Thane', code: 'THN', enquiryPhone: '022-25332361', platforms: 28, amenities: stdAmenities, connectingStates: ['Gujarat', 'Goa'] },
      { name: 'Navi Mumbai Vashi Bus Depot', city: 'Navi Mumbai', code: 'NVM', enquiryPhone: '022-27890212', platforms: 24, amenities: stdAmenities, connectingStates: ['Goa', 'Karnataka'] },
      { name: 'Kolhapur CBS Bus Stand', city: 'Kolhapur', code: 'KLH', enquiryPhone: '0231-2650620', platforms: 32, amenities: stdAmenities, connectingStates: ['Karnataka', 'Goa'] },
      { name: 'Solapur ST Central Bus Stand', city: 'Solapur', code: 'SSE', enquiryPhone: '0217-2323144', platforms: 30, amenities: stdAmenities, connectingStates: ['Karnataka', 'Telangana'] },
      { name: 'Amravati Bus Stand', city: 'Amravati', code: 'AMI', enquiryPhone: '0721-2571144', platforms: 26, amenities: stdAmenities, connectingStates: ['Madhya Pradesh'] },
      { name: 'Akola ST Bus Stand', city: 'Akola', code: 'AKL', enquiryPhone: '0724-2434144', platforms: 24, amenities: stdAmenities, connectingStates: ['Madhya Pradesh', 'Telangana'] },
      { name: 'Jalgaon Bus Stand', city: 'Jalgaon', code: 'JLG', enquiryPhone: '0257-2225144', platforms: 22, amenities: stdAmenities, connectingStates: ['Madhya Pradesh', 'Gujarat'] },
      { name: 'Nanded ST Bus Stand', city: 'Nanded', code: 'NED', enquiryPhone: '02462-234144', platforms: 24, amenities: stdAmenities, connectingStates: ['Telangana', 'Karnataka'] },
      { name: 'Latur Central Bus Stand', city: 'Latur', code: 'LTR', enquiryPhone: '02382-244144', platforms: 22, amenities: stdAmenities, connectingStates: ['Karnataka', 'Telangana'] },
      { name: 'Satara ST Bus Stand', city: 'Satara', code: 'STR', enquiryPhone: '02162-234144', platforms: 20, amenities: stdAmenities, connectingStates: ['Karnataka', 'Goa'] },
      { name: 'Sangli ST Bus Stand', city: 'Sangli', code: 'SLI', enquiryPhone: '0233-2372144', platforms: 22, amenities: stdAmenities, connectingStates: ['Karnataka', 'Goa'] },
      { name: 'Shirdi Sai Baba Bus Stand', city: 'Shirdi', code: 'SHD', enquiryPhone: '02423-255144', platforms: 22, amenities: ['Pilgrim Helpdesk', 'AC Waiting Hall', 'Cloak Room'], connectingStates: ['Gujarat', 'Madhya Pradesh', 'Telangana'] },
      { name: 'Ratnagiri ST Bus Stand', city: 'Ratnagiri', code: 'RTG', enquiryPhone: '02352-222144', platforms: 18, amenities: stdAmenities, connectingStates: ['Goa'] },
      { name: 'Ahmednagar (Ahilyanagar) Bus Stand', city: 'Ahmednagar', code: 'ANG', enquiryPhone: '0241-2344144', platforms: 22, amenities: stdAmenities, connectingStates: ['Gujarat', 'Telangana'] },
      { name: 'Chandrapur Bus Stand', city: 'Chandrapur', code: 'CDP', enquiryPhone: '07172-252144', platforms: 18, amenities: stdAmenities, connectingStates: ['Telangana', 'Chhattisgarh'] },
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
      { name: 'Imphal ISBT Khuman Lampak', city: 'Imphal', code: 'IMF-ISBT', enquiryPhone: '0385-2421388', platforms: 20, amenities: stdAmenities, connectingStates: ['Assam', 'Nagaland', 'Mizoram'] },
      { name: 'North AOC Bus Terminus', city: 'Imphal', code: 'IMF-AOC', enquiryPhone: '0385-2422001', platforms: 15, amenities: stdAmenities, connectingStates: ['Nagaland', 'Assam'] },
      { name: 'Churachandpur Bus Stand', city: 'Churachandpur', code: 'CCP', enquiryPhone: '03874-233144', platforms: 10, amenities: stdAmenities, connectingStates: ['Mizoram', 'Assam'] },
      { name: 'Thoubal Bus Stand', city: 'Thoubal', code: 'THB', enquiryPhone: '03848-222144', platforms: 8, amenities: stdAmenities, connectingStates: ['Nagaland'] },
      { name: 'Senapati Bus Stand', city: 'Senapati', code: 'SPT', enquiryPhone: '03871-222144', platforms: 8, amenities: stdAmenities, connectingStates: ['Nagaland', 'Assam'] },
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
      { name: 'Shillong ISBT Mawiong', city: 'Shillong', code: 'SHL-ISBT', enquiryPhone: '0364-2223200', platforms: 24, amenities: hubAmenities, connectingStates: ['Assam', 'Tripura', 'Mizoram'] },
      { name: 'Police Bazar Sumo & Bus Stand', city: 'Shillong', code: 'SHL-PB', enquiryPhone: '0364-2224500', platforms: 14, amenities: stdAmenities, connectingStates: ['Assam'] },
      { name: 'Tura ASTC & MTC Bus Station', city: 'Tura', code: 'TURA', enquiryPhone: '03651-222300', platforms: 12, amenities: stdAmenities, connectingStates: ['Assam'] },
      { name: 'Jowai MTC Bus Stand', city: 'Jowai', code: 'JWI', enquiryPhone: '03652-220144', platforms: 10, amenities: stdAmenities, connectingStates: ['Assam', 'Tripura'] },
      { name: 'Cherrapunji (Sohra) Bus Stand', city: 'Cherrapunji', code: 'SHR', enquiryPhone: '03637-235144', platforms: 6, amenities: stdAmenities, connectingStates: ['Assam'] },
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
      { name: 'Aizawl ISBT Chaltlang / Thuampui', city: 'Aizawl', code: 'AJL-ISBT', enquiryPhone: '0389-2322226', platforms: 18, amenities: stdAmenities, connectingStates: ['Assam', 'Tripura', 'Manipur'] },
      { name: 'Bawngkawn Bus Terminus', city: 'Aizawl', code: 'AJL-BWN', enquiryPhone: '0389-2351234', platforms: 12, amenities: stdAmenities, connectingStates: ['Assam'] },
      { name: 'Lunglei MST Bus Stand', city: 'Lunglei', code: 'LGL', enquiryPhone: '0372-2324144', platforms: 10, amenities: stdAmenities, connectingStates: ['Tripura', 'Assam'] },
      { name: 'Champhai Bus Stand', city: 'Champhai', code: 'CMP', enquiryPhone: '03831-234144', platforms: 8, amenities: stdAmenities, connectingStates: ['Manipur'] },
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
      { name: 'NST Central Bus Station Kohima', city: 'Kohima', code: 'KHM-NST', enquiryPhone: '0370-2222269', platforms: 16, amenities: stdAmenities, connectingStates: ['Assam', 'Manipur'] },
      { name: 'Dimapur ISBT Purana Bazar', city: 'Dimapur', code: 'DMU-ISBT', enquiryPhone: '03862-227845', platforms: 24, amenities: stdAmenities, connectingStates: ['Assam', 'Manipur', 'Meghalaya'] },
      { name: 'Mokokchung NST Bus Stand', city: 'Mokokchung', code: 'MKC', enquiryPhone: '0369-2226144', platforms: 10, amenities: stdAmenities, connectingStates: ['Assam'] },
      { name: 'Wokha NST Bus Stand', city: 'Wokha', code: 'WKH', enquiryPhone: '03860-242144', platforms: 8, amenities: stdAmenities, connectingStates: ['Assam'] },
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
      { name: 'Baramunda ISBT (B.R. Ambedkar Terminal)', city: 'Bhubaneswar', code: 'BBI-ISBT', enquiryPhone: '0674-2354760', platforms: 55, amenities: hubAmenities, connectingStates: ['Andhra Pradesh', 'West Bengal', 'Jharkhand', 'Chhattisgarh'] },
      { name: 'Badambadi Bus Stand', city: 'Cuttack', code: 'CTC-BDM', enquiryPhone: '0671-2321155', platforms: 38, amenities: hubAmenities, connectingStates: ['West Bengal', 'Andhra Pradesh', 'Jharkhand'] },
      { name: 'Puri Jagannath Bus Stand', city: 'Puri', code: 'PURI', enquiryPhone: '06752-222045', platforms: 28, amenities: ['Pilgrim Rest Sheds', 'Temple Transit Helpdesk'], connectingStates: ['West Bengal', 'Andhra Pradesh', 'Jharkhand'] },
      { name: 'Rourkela Sector-2 Bus Terminal', city: 'Rourkela', code: 'RRK', enquiryPhone: '0661-2500120', platforms: 25, amenities: stdAmenities, connectingStates: ['Jharkhand', 'Chhattisgarh'] },
      { name: 'Berhampur New Bus Stand', city: 'Berhampur', code: 'BAM', enquiryPhone: '0680-2222144', platforms: 24, amenities: stdAmenities, connectingStates: ['Andhra Pradesh'] },
      { name: 'Sambalpur Ainthapali Bus Stand', city: 'Sambalpur', code: 'SBP', enquiryPhone: '0663-2400144', platforms: 24, amenities: stdAmenities, connectingStates: ['Chhattisgarh', 'Jharkhand'] },
      { name: 'Balasore Bus Stand', city: 'Balasore', code: 'BLS', enquiryPhone: '06782-262144', platforms: 20, amenities: stdAmenities, connectingStates: ['West Bengal', 'Jharkhand'] },
      { name: 'Baripada (Mayurbhanj) Bus Stand', city: 'Baripada', code: 'BRP-OD', enquiryPhone: '06792-252144', platforms: 18, amenities: stdAmenities, connectingStates: ['Jharkhand', 'West Bengal'] },
      { name: 'Keonjhar Bus Stand', city: 'Keonjhar', code: 'KNJ', enquiryPhone: '06766-255144', platforms: 16, amenities: stdAmenities, connectingStates: ['Jharkhand'] },
      { name: 'Jharsuguda Bus Stand', city: 'Jharsuguda', code: 'JSG', enquiryPhone: '06645-272144', platforms: 16, amenities: stdAmenities, connectingStates: ['Chhattisgarh', 'Jharkhand'] },
      { name: 'Angul Bus Stand', city: 'Angul', code: 'ANGL', enquiryPhone: '06764-230144', platforms: 14, amenities: stdAmenities, connectingStates: ['Chhattisgarh'] },
      { name: 'Jeypore Bus Stand', city: 'Jeypore', code: 'JYP', enquiryPhone: '06854-232144', platforms: 14, amenities: stdAmenities, connectingStates: ['Andhra Pradesh', 'Chhattisgarh'] },
      { name: 'Bhadrak Bus Stand', city: 'Bhadrak', code: 'BHC', enquiryPhone: '06784-240144', platforms: 16, amenities: stdAmenities, connectingStates: ['West Bengal'] },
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
      { name: 'Shaheed-e-Azam Bhagat Singh ISBT', city: 'Amritsar', code: 'ASR-ISBT', enquiryPhone: '0183-2551734', platforms: 45, amenities: hubAmenities, connectingStates: ['Delhi', 'Haryana', 'Himachal Pradesh', 'Jammu & Kashmir', 'Rajasthan'] },
      { name: 'Amar Shaheed Sukhdev ISBT', city: 'Ludhiana', code: 'LDH-ISBT', enquiryPhone: '0161-2447025', platforms: 42, amenities: hubAmenities, connectingStates: ['Delhi', 'Haryana', 'Himachal Pradesh', 'Jammu & Kashmir'] },
      { name: 'Jalandhar Shaheed Bhagat Singh ISBT', city: 'Jalandhar', code: 'JUC-ISBT', enquiryPhone: '0181-2223840', platforms: 36, amenities: hubAmenities, connectingStates: ['Delhi', 'Himachal Pradesh', 'Jammu & Kashmir'] },
      { name: 'PRTC Central Bus Stand Patiala', city: 'Patiala', code: 'PTA-PRTC', enquiryPhone: '0175-2311718', platforms: 32, amenities: stdAmenities, connectingStates: ['Haryana', 'Delhi', 'Rajasthan'] },
      { name: 'Bathinda Bus Stand', city: 'Bathinda', code: 'BTI', enquiryPhone: '0164-2252144', platforms: 26, amenities: stdAmenities, connectingStates: ['Rajasthan', 'Haryana'] },
      { name: 'Pathankot ISBT', city: 'Pathankot', code: 'PTK', enquiryPhone: '0186-2220144', platforms: 26, amenities: stdAmenities, connectingStates: ['Jammu & Kashmir', 'Himachal Pradesh', 'Delhi'] },
      { name: 'Mohali ISBT Baba Banda Singh Bahadur', city: 'Mohali', code: 'MHL', enquiryPhone: '0172-2270144', platforms: 28, amenities: hubAmenities, connectingStates: ['Chandigarh', 'Himachal Pradesh', 'Delhi'] },
      { name: 'Hoshiarpur Bus Stand', city: 'Hoshiarpur', code: 'HSP', enquiryPhone: '01882-220144', platforms: 18, amenities: stdAmenities, connectingStates: ['Himachal Pradesh'] },
      { name: 'Moga Bus Stand', city: 'Moga', code: 'MGA', enquiryPhone: '01636-222144', platforms: 16, amenities: stdAmenities, connectingStates: ['Haryana', 'Rajasthan'] },
      { name: 'Ferozepur Bus Stand', city: 'Ferozepur', code: 'FZR', enquiryPhone: '01632-220144', platforms: 16, amenities: stdAmenities, connectingStates: ['Rajasthan'] },
      { name: 'Sangrur PRTC Bus Stand', city: 'Sangrur', code: 'SGR-PB', enquiryPhone: '01672-234144', platforms: 16, amenities: stdAmenities, connectingStates: ['Haryana'] },
      { name: 'Kapurthala Bus Stand', city: 'Kapurthala', code: 'KPT', enquiryPhone: '01822-230144', platforms: 14, amenities: stdAmenities, connectingStates: ['Himachal Pradesh'] },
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
      { name: 'Sindhi Camp Central Bus Terminal', city: 'Jaipur', code: 'JAI-SND', enquiryPhone: '0141-2207902', platforms: 60, amenities: hubAmenities, connectingStates: ['Delhi', 'Haryana', 'Uttar Pradesh', 'Gujarat', 'Madhya Pradesh', 'Punjab'] },
      { name: 'Jodhpur Paota & Rai Ka Bagh Bus Stand', city: 'Jodhpur', code: 'JDH-CBS', enquiryPhone: '0291-2544686', platforms: 35, amenities: hubAmenities, connectingStates: ['Gujarat', 'Delhi', 'Haryana'] },
      { name: 'Udaipur Udiapole Central Bus Stand', city: 'Udaipur', code: 'UDR-CBS', enquiryPhone: '0294-2484191', platforms: 32, amenities: hubAmenities, connectingStates: ['Gujarat', 'Madhya Pradesh', 'Maharashtra'] },
      { name: 'Ajmer Central Bus Stand', city: 'Ajmer', code: 'AII-CBS', enquiryPhone: '0145-2429398', platforms: 30, amenities: stdAmenities, connectingStates: ['Delhi', 'Gujarat', 'Haryana'] },
      { name: 'Kota Nayapura Bus Stand', city: 'Kota', code: 'KOTA', enquiryPhone: '0744-2321456', platforms: 28, amenities: stdAmenities, connectingStates: ['Madhya Pradesh', 'Delhi'] },
      { name: 'Bikaner RSRTC Bus Stand', city: 'Bikaner', code: 'BKN', enquiryPhone: '0151-2522144', platforms: 24, amenities: stdAmenities, connectingStates: ['Punjab', 'Haryana', 'Delhi'] },
      { name: 'Jaisalmer Golden Bus Stand', city: 'Jaisalmer', code: 'JSM', enquiryPhone: '02992-252144', platforms: 16, amenities: stdAmenities, connectingStates: ['Gujarat', 'Delhi'] },
      { name: 'Alwar RSRTC Bus Stand', city: 'Alwar', code: 'ALW', enquiryPhone: '0144-2332144', platforms: 22, amenities: stdAmenities, connectingStates: ['Delhi', 'Haryana', 'Uttar Pradesh'] },
      { name: 'Bharatpur Bus Stand', city: 'Bharatpur', code: 'BTP', enquiryPhone: '05644-222144', platforms: 20, amenities: stdAmenities, connectingStates: ['Uttar Pradesh', 'Delhi'] },
      { name: 'Bhilwara Bus Stand', city: 'Bhilwara', code: 'BHL-RJ', enquiryPhone: '01482-222144', platforms: 20, amenities: stdAmenities, connectingStates: ['Madhya Pradesh', 'Gujarat'] },
      { name: 'Sikar Bus Stand', city: 'Sikar', code: 'SKR', enquiryPhone: '01572-252144', platforms: 18, amenities: stdAmenities, connectingStates: ['Haryana', 'Delhi'] },
      { name: 'Sri Ganganagar Bus Stand', city: 'Sri Ganganagar', code: 'SGNR', enquiryPhone: '0154-2442144', platforms: 20, amenities: stdAmenities, connectingStates: ['Punjab', 'Haryana'] },
      { name: 'Mount Abu Bus Stand', city: 'Mount Abu', code: 'MAB', enquiryPhone: '02974-235144', platforms: 10, amenities: stdAmenities, connectingStates: ['Gujarat'] },
      { name: 'Pushkar Bus Stand', city: 'Pushkar', code: 'PSK', enquiryPhone: '0145-2772144', platforms: 10, amenities: stdAmenities, connectingStates: ['Delhi', 'Gujarat'] },
      { name: 'Chittorgarh Bus Stand', city: 'Chittorgarh', code: 'COR', enquiryPhone: '01472-240144', platforms: 16, amenities: stdAmenities, connectingStates: ['Madhya Pradesh', 'Gujarat'] },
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
      { name: 'SNT Bus Terminus (Deorali)', city: 'Gangtok', code: 'GTK-SNT', enquiryPhone: '03592-281028', platforms: 16, amenities: stdAmenities, connectingStates: ['West Bengal'] },
      { name: 'Namchi SNT Bus Stand', city: 'Namchi', code: 'NMC', enquiryPhone: '03595-264144', platforms: 10, amenities: stdAmenities, connectingStates: ['West Bengal'] },
      { name: 'Pelling & Geyzing Bus Stand', city: 'Pelling', code: 'PLG', enquiryPhone: '03595-258144', platforms: 8, amenities: stdAmenities, connectingStates: ['West Bengal'] },
      { name: 'Rangpo Border SNT Stand', city: 'Rangpo', code: 'RGP', enquiryPhone: '03592-240144', platforms: 10, amenities: stdAmenities, connectingStates: ['West Bengal'] },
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
      { name: 'Kalaignar Centenary Bus Terminus (KCBT Kilambakkam)', city: 'Chennai', code: 'MAA-KCBT', enquiryPhone: '044-22200360', platforms: 85, amenities: hubAmenities, connectingStates: ['Kerala', 'Karnataka', 'Andhra Pradesh', 'Puducherry'] },
      { name: 'Chennai Mofussil Bus Terminus (CMBT Koyambedu)', city: 'Chennai', code: 'MAA-CMBT', enquiryPhone: '044-24794707', platforms: 64, amenities: hubAmenities, connectingStates: ['Andhra Pradesh', 'Karnataka', 'Puducherry'] },
      { name: 'Madurai Mattuthavani Integrated Bus Stand (MIBT)', city: 'Madurai', code: 'IXM-MIBT', enquiryPhone: '0452-2562205', platforms: 50, amenities: hubAmenities, connectingStates: ['Kerala', 'Karnataka', 'Puducherry'] },
      { name: 'Coimbatore Gandhipuram & Singanallur Bus Stand', city: 'Coimbatore', code: 'CJB-GND', enquiryPhone: '0422-2521101', platforms: 45, amenities: hubAmenities, connectingStates: ['Kerala', 'Karnataka'] },
      { name: 'Salem Central New Bus Stand', city: 'Salem', code: 'SLM', enquiryPhone: '0427-2448333', platforms: 38, amenities: stdAmenities, connectingStates: ['Karnataka', 'Kerala'] },
      { name: 'Tiruchirappalli Central Bus Stand', city: 'Tiruchirappalli', code: 'TRZ', enquiryPhone: '0431-2414144', platforms: 40, amenities: hubAmenities, connectingStates: ['Kerala', 'Karnataka', 'Puducherry'] },
      { name: 'Vellore New Bus Stand', city: 'Vellore', code: 'VLR', enquiryPhone: '0416-2220144', platforms: 28, amenities: stdAmenities, connectingStates: ['Andhra Pradesh', 'Karnataka'] },
      { name: 'Tirunelveli New Bus Stand', city: 'Tirunelveli', code: 'TNV', enquiryPhone: '0462-2332144', platforms: 30, amenities: stdAmenities, connectingStates: ['Kerala'] },
      { name: 'Erode Central Bus Stand', city: 'Erode', code: 'ED', enquiryPhone: '0424-2252144', platforms: 28, amenities: stdAmenities, connectingStates: ['Karnataka', 'Kerala'] },
      { name: 'Thanjavur New Bus Stand', city: 'Thanjavur', code: 'TJV', enquiryPhone: '04362-226144', platforms: 24, amenities: stdAmenities, connectingStates: ['Puducherry'] },
      { name: 'Thoothukudi (Tuticorin) New Bus Stand', city: 'Thoothukudi', code: 'TTN', enquiryPhone: '0461-2320144', platforms: 20, amenities: stdAmenities, connectingStates: ['Kerala'] },
      { name: 'Kanyakumari Bus Stand', city: 'Kanyakumari', code: 'CAPE', enquiryPhone: '04652-246144', platforms: 18, amenities: stdAmenities, connectingStates: ['Kerala'] },
      { name: 'Ooty (Udhagamandalam) Bus Stand', city: 'Ooty', code: 'OTY', enquiryPhone: '0423-2443970', platforms: 16, amenities: stdAmenities, connectingStates: ['Karnataka', 'Kerala'] },
      { name: 'Kodaikanal Bus Stand', city: 'Kodaikanal', code: 'KDK', enquiryPhone: '04542-240144', platforms: 12, amenities: stdAmenities, connectingStates: ['Kerala'] },
      { name: 'Rameswaram Bus Stand', city: 'Rameswaram', code: 'RMM', enquiryPhone: '04573-221144', platforms: 14, amenities: stdAmenities, connectingStates: ['Kerala'] },
      { name: 'Hosur New Bus Stand', city: 'Hosur', code: 'HSR-TN', enquiryPhone: '04344-242144', platforms: 24, amenities: stdAmenities, connectingStates: ['Karnataka', 'Andhra Pradesh'] },
      { name: 'Nagercoil Vadasery Bus Stand', city: 'Nagercoil', code: 'NCJ', enquiryPhone: '04652-222144', platforms: 22, amenities: stdAmenities, connectingStates: ['Kerala'] },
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
      { name: 'Mahatma Gandhi Bus Station (MGBS Imlibun)', city: 'Hyderabad', code: 'HYD-MGBS', enquiryPhone: '040-23450033', platforms: 74, amenities: hubAmenities, connectingStates: ['Andhra Pradesh', 'Karnataka', 'Maharashtra', 'Tamil Nadu', 'Chhattisgarh', 'Odisha'] },
      { name: 'Jubilee Bus Station (JBS Secunderabad)', city: 'Secunderabad', code: 'HYD-JBS', enquiryPhone: '040-27802203', platforms: 40, amenities: hubAmenities, connectingStates: ['Maharashtra', 'Chhattisgarh', 'Andhra Pradesh'] },
      { name: 'Warangal Hanamkonda Bus Stand', city: 'Warangal', code: 'WGL-HNK', enquiryPhone: '0870-2577222', platforms: 32, amenities: stdAmenities, connectingStates: ['Andhra Pradesh', 'Maharashtra'] },
      { name: 'Nizamabad Central Bus Stand', city: 'Nizamabad', code: 'NZB', enquiryPhone: '08462-224422', platforms: 28, amenities: stdAmenities, connectingStates: ['Maharashtra', 'Karnataka'] },
      { name: 'Karimnagar TSRTC Bus Station', city: 'Karimnagar', code: 'KRM', enquiryPhone: '0878-2242144', platforms: 26, amenities: stdAmenities, connectingStates: ['Maharashtra', 'Chhattisgarh'] },
      { name: 'Khammam New Bus Stand', city: 'Khammam', code: 'KMM', enquiryPhone: '08742-222144', platforms: 24, amenities: stdAmenities, connectingStates: ['Andhra Pradesh', 'Chhattisgarh'] },
      { name: 'Nalgonda Bus Stand', city: 'Nalgonda', code: 'NLG', enquiryPhone: '08682-222144', platforms: 20, amenities: stdAmenities, connectingStates: ['Andhra Pradesh'] },
      { name: 'Adilabad TSRTC Bus Stand', city: 'Adilabad', code: 'ADB', enquiryPhone: '08732-226144', platforms: 20, amenities: stdAmenities, connectingStates: ['Maharashtra'] },
      { name: 'Mahbubnagar Bus Stand', city: 'Mahbubnagar', code: 'MBN', enquiryPhone: '08542-242144', platforms: 20, amenities: stdAmenities, connectingStates: ['Karnataka', 'Andhra Pradesh'] },
      { name: 'Suryapet Hi-Tech Bus Stand', city: 'Suryapet', code: 'SYP', enquiryPhone: '08684-220144', platforms: 18, amenities: stdAmenities, connectingStates: ['Andhra Pradesh'] },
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
      { name: 'Agartala ISBT Chandrapur', city: 'Agartala', code: 'IXA-ISBT', enquiryPhone: '0381-2325321', platforms: 22, amenities: stdAmenities, connectingStates: ['Assam', 'Meghalaya', 'Mizoram', 'Bangladesh Transit'] },
      { name: 'Radhanagar Bus Terminal', city: 'Agartala', code: 'IXA-RDH', enquiryPhone: '0381-2311211', platforms: 14, amenities: stdAmenities, connectingStates: ['Assam'] },
      { name: 'Udaipur (Tripura) Bus Stand', city: 'Udaipur TR', code: 'UDP-TR', enquiryPhone: '03821-222144', platforms: 10, amenities: stdAmenities, connectingStates: ['Assam'] },
      { name: 'Dharmanagar TRTC Bus Stand', city: 'Dharmanagar', code: 'DMR', enquiryPhone: '03822-222144', platforms: 12, amenities: stdAmenities, connectingStates: ['Assam', 'Mizoram'] },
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
      { name: 'Alambagh Integrated Bus Terminal', city: 'Lucknow', code: 'LKO-ALM', enquiryPhone: '1800-180-2877', platforms: 55, amenities: hubAmenities, connectingStates: ['Delhi', 'Uttarakhand', 'Bihar', 'Madhya Pradesh', 'Rajasthan'] },
      { name: 'Kaisarbagh & Charbagh Bus Station', city: 'Lucknow', code: 'LKO-KSB', enquiryPhone: '0522-2622325', platforms: 35, amenities: stdAmenities, connectingStates: ['Uttarakhand', 'Bihar', 'Nepal Border'] },
      { name: 'Varanasi Cantt Bus Station', city: 'Varanasi', code: 'VNS-CNT', enquiryPhone: '0542-2508044', platforms: 40, amenities: hubAmenities, connectingStates: ['Bihar', 'Jharkhand', 'Madhya Pradesh', 'Delhi'] },
      { name: 'Noida Sector 35 Bus Depot', city: 'Noida', code: 'NOI-35', enquiryPhone: '0120-2500120', platforms: 30, amenities: stdAmenities, connectingStates: ['Delhi', 'Haryana', 'Rajasthan', 'Madhya Pradesh'] },
      { name: 'Agra ISBT (Transport Nagar / Idgah)', city: 'Agra', code: 'AGR-ISBT', enquiryPhone: '0562-2260222', platforms: 45, amenities: hubAmenities, connectingStates: ['Delhi', 'Rajasthan', 'Madhya Pradesh', 'Haryana'] },
      { name: 'Prayagraj Civil Lines Bus Station', city: 'Prayagraj', code: 'PRG-CVL', enquiryPhone: '0532-2407222', platforms: 36, amenities: stdAmenities, connectingStates: ['Madhya Pradesh', 'Bihar', 'Delhi'] },
      { name: 'Gorakhpur Railway Station & ISBT', city: 'Gorakhpur', code: 'GKP-ISBT', enquiryPhone: '0551-2200234', platforms: 38, amenities: hubAmenities, connectingStates: ['Bihar', 'Delhi', 'Nepal Transit'] },
      { name: 'Kanpur Jhakarkati Bus Station', city: 'Kanpur', code: 'CNB', enquiryPhone: '0512-2304144', platforms: 42, amenities: hubAmenities, connectingStates: ['Delhi', 'Madhya Pradesh', 'Bihar', 'Rajasthan'] },
      { name: 'Ghaziabad Kaushambi ISBT', city: 'Ghaziabad', code: 'GZB', enquiryPhone: '0120-2770144', platforms: 34, amenities: stdAmenities, connectingStates: ['Delhi', 'Uttarakhand', 'Bihar'] },
      { name: 'Meerut Sohrab Gate & Bhainsali Bus Stand', city: 'Meerut', code: 'MRT', enquiryPhone: '0121-2642144', platforms: 32, amenities: stdAmenities, connectingStates: ['Delhi', 'Uttarakhand', 'Haryana'] },
      { name: 'Mathura New Bus Stand', city: 'Mathura', code: 'MTJ', enquiryPhone: '0565-2404144', platforms: 26, amenities: stdAmenities, connectingStates: ['Delhi', 'Rajasthan', 'Haryana'] },
      { name: 'Ayodhya Dham Bus Terminal', city: 'Ayodhya', code: 'AYD', enquiryPhone: '05278-222144', platforms: 30, amenities: ['Pilgrim Rest Hall', 'AC Waiting Hall', 'Digital Display'], connectingStates: ['Bihar', 'Delhi', 'Madhya Pradesh'] },
      { name: 'Bareilly Satellite Bus Stand', city: 'Bareilly', code: 'BE', enquiryPhone: '0581-2422144', platforms: 28, amenities: stdAmenities, connectingStates: ['Uttarakhand', 'Delhi'] },
      { name: 'Aligarh Masoodabad Bus Stand', city: 'Aligarh', code: 'ALGN', enquiryPhone: '0571-2400144', platforms: 24, amenities: stdAmenities, connectingStates: ['Delhi', 'Rajasthan'] },
      { name: 'Moradabad Bus Station', city: 'Moradabad', code: 'MB', enquiryPhone: '0591-2312144', platforms: 24, amenities: stdAmenities, connectingStates: ['Uttarakhand', 'Delhi'] },
      { name: 'Jhansi UPSRTC Bus Stand', city: 'Jhansi', code: 'JHS', enquiryPhone: '0510-2440144', platforms: 26, amenities: stdAmenities, connectingStates: ['Madhya Pradesh', 'Delhi'] },
      { name: 'Saharanpur Bus Stand', city: 'Saharanpur', code: 'SRE', enquiryPhone: '0132-2725144', platforms: 22, amenities: stdAmenities, connectingStates: ['Uttarakhand', 'Haryana', 'Himachal Pradesh'] },
      { name: 'Mirzapur Bus Stand', city: 'Mirzapur', code: 'MZP-UP', enquiryPhone: '05442-220144', platforms: 18, amenities: stdAmenities, connectingStates: ['Madhya Pradesh', 'Jharkhand'] },
      { name: 'Sonbhadra (Robertsganj) Bus Stand', city: 'Robertsganj', code: 'RBG', enquiryPhone: '05444-222144', platforms: 16, amenities: stdAmenities, connectingStates: ['Jharkhand', 'Bihar', 'Chhattisgarh', 'Madhya Pradesh'] },
      { name: 'Mughalsarai (Pt. Deen Dayal Upadhyay) Stand', city: 'Mughalsarai', code: 'DDU', enquiryPhone: '05412-252144', platforms: 20, amenities: stdAmenities, connectingStates: ['Bihar', 'Jharkhand'] },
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
      { name: 'Dehradun ISBT (Haridwar By-pass)', city: 'Dehradun', code: 'DED-ISBT', enquiryPhone: '0135-2641009', platforms: 45, amenities: hubAmenities, connectingStates: ['Delhi', 'Uttar Pradesh', 'Haryana', 'Punjab', 'Himachal Pradesh', 'Rajasthan'] },
      { name: 'Haridwar GMOU & UTC Bus Stand', city: 'Haridwar', code: 'HW-UTC', enquiryPhone: '01334-227037', platforms: 35, amenities: stdAmenities, connectingStates: ['Delhi', 'Uttar Pradesh', 'Haryana', 'Punjab', 'Rajasthan'] },
      { name: 'Rishikesh ISBT (Natraj Chowk)', city: 'Rishikesh', code: 'RKSH-ISBT', enquiryPhone: '0135-2430066', platforms: 28, amenities: stdAmenities, connectingStates: ['Delhi', 'Uttar Pradesh', 'Haryana'] },
      { name: 'Haldwani KMVN & UTC Bus Station', city: 'Haldwani', code: 'HDW-UTC', enquiryPhone: '05946-250100', platforms: 30, amenities: stdAmenities, connectingStates: ['Delhi', 'Uttar Pradesh'] },
      { name: 'Nainital Tallital Bus Stand', city: 'Nainital', code: 'NNT', enquiryPhone: '05942-235144', platforms: 16, amenities: stdAmenities, connectingStates: ['Delhi', 'Uttar Pradesh'] },
      { name: 'Roorkee UTC Bus Stand', city: 'Roorkee', code: 'RKE', enquiryPhone: '01332-272144', platforms: 20, amenities: stdAmenities, connectingStates: ['Delhi', 'Uttar Pradesh', 'Haryana'] },
      { name: 'Rudrapur Bus Station', city: 'Rudrapur', code: 'RDR', enquiryPhone: '05944-242144', platforms: 20, amenities: stdAmenities, connectingStates: ['Uttar Pradesh', 'Delhi'] },
      { name: 'Almora UTC Bus Stand', city: 'Almora', code: 'ALM', enquiryPhone: '05962-230144', platforms: 14, amenities: stdAmenities, connectingStates: ['Delhi', 'Uttar Pradesh'] },
      { name: 'Mussoorie Picture Palace Bus Stand', city: 'Mussoorie', code: 'MSR', enquiryPhone: '0135-2632144', platforms: 12, amenities: stdAmenities, connectingStates: ['Delhi', 'Uttar Pradesh'] },
      { name: 'Kotdwar Bus Stand', city: 'Kotdwar', code: 'KTW', enquiryPhone: '01382-222144', platforms: 14, amenities: stdAmenities, connectingStates: ['Uttar Pradesh', 'Delhi'] },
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
      { name: 'Esplanade Central Bus Terminus (Dharmatala)', city: 'Kolkata', code: 'CCU-ESP', enquiryPhone: '033-22481916', platforms: 55, amenities: hubAmenities, connectingStates: ['Odisha', 'Jharkhand', 'Bihar', 'Assam', 'Sikkim', 'Bangladesh Transit'] },
      { name: 'Karunamoyee International Bus Terminus (Salt Lake)', city: 'Kolkata', code: 'CCU-KRN', enquiryPhone: '033-23371874', platforms: 32, amenities: stdAmenities, connectingStates: ['Bangladesh', 'Odisha', 'Jharkhand'] },
      { name: 'Siliguri Tenzing Norgay Central Bus Terminus', city: 'Siliguri', code: 'IXB-TNB', enquiryPhone: '0353-2515037', platforms: 45, amenities: hubAmenities, connectingStates: ['Sikkim', 'Assam', 'Bihar', 'Nepal Border', 'Bhutan Border'] },
      { name: 'Durgapur City Centre Bus Terminus (SBSTC HQ)', city: 'Durgapur', code: 'RDP-SBSTC', enquiryPhone: '0343-2545838', platforms: 30, amenities: stdAmenities, connectingStates: ['Jharkhand', 'Bihar'] },
      { name: 'Asansol City Bus Terminus', city: 'Asansol', code: 'ASN', enquiryPhone: '0341-2252144', platforms: 28, amenities: stdAmenities, connectingStates: ['Jharkhand', 'Bihar'] },
      { name: 'Kharagpur Bus Stand', city: 'Kharagpur', code: 'KGP', enquiryPhone: '03222-222144', platforms: 22, amenities: stdAmenities, connectingStates: ['Odisha', 'Jharkhand'] },
      { name: 'Howrah Central Bus Terminus', city: 'Howrah', code: 'HWH', enquiryPhone: '033-26412144', platforms: 32, amenities: stdAmenities, connectingStates: ['Odisha', 'Jharkhand', 'Bihar'] },
      { name: 'Darjeeling Motor & Bus Stand', city: 'Darjeeling', code: 'DJ', enquiryPhone: '0354-2254144', platforms: 14, amenities: stdAmenities, connectingStates: ['Sikkim', 'Bihar'] },
      { name: 'Malda Town NBSTC Bus Stand', city: 'Malda', code: 'MLDT', enquiryPhone: '03512-252144', platforms: 22, amenities: stdAmenities, connectingStates: ['Bihar', 'Jharkhand'] },
      { name: 'Bardhaman Alisha & Nababhat Bus Terminus', city: 'Bardhaman', code: 'BWN', enquiryPhone: '0342-2662144', platforms: 24, amenities: stdAmenities, connectingStates: ['Jharkhand', 'Bihar'] },
      { name: 'Purulia Bus Stand', city: 'Purulia', code: 'PRR', enquiryPhone: '03252-222144', platforms: 16, amenities: stdAmenities, connectingStates: ['Jharkhand'] },
      { name: 'Bankura Gobindanagar Bus Stand', city: 'Bankura', code: 'BQA', enquiryPhone: '03242-250144', platforms: 18, amenities: stdAmenities, connectingStates: ['Jharkhand'] },
      { name: 'Midnapore Central Bus Stand', city: 'Midnapore', code: 'MDN', enquiryPhone: '03222-275144', platforms: 20, amenities: stdAmenities, connectingStates: ['Odisha', 'Jharkhand'] },
      { name: 'Baharampur NBSTC Bus Stand', city: 'Baharampur', code: 'BHP', enquiryPhone: '03482-252144', platforms: 18, amenities: stdAmenities, connectingStates: ['Jharkhand'] },
      { name: 'Jalpaiguri NBSTC Bus Stand', city: 'Jalpaiguri', code: 'JPG', enquiryPhone: '03561-225144', platforms: 18, amenities: stdAmenities, connectingStates: ['Assam', 'Sikkim'] },
      { name: 'Cooch Behar NBSTC Bus Stand', city: 'Cooch Behar', code: 'COB', enquiryPhone: '03582-222144', platforms: 16, amenities: stdAmenities, connectingStates: ['Assam'] },
      { name: 'Haldia Bus Terminus', city: 'Haldia', code: 'HLZ', enquiryPhone: '03224-252144', platforms: 16, amenities: stdAmenities, connectingStates: ['Odisha'] },
      { name: 'Digha SBSTC Bus Stand', city: 'Digha', code: 'DGH-WB', enquiryPhone: '03220-266144', platforms: 14, amenities: stdAmenities, connectingStates: ['Odisha'] },
      { name: 'Jhargram Bus Stand', city: 'Jhargram', code: 'JGM', enquiryPhone: '03221-255144', platforms: 12, amenities: stdAmenities, connectingStates: ['Jharkhand', 'Odisha'] },
    ]
  },

  // ======================== 8 UNION TERRITORIES ========================
  {
    state: 'Delhi (NCT)',
    type: 'UT',
    code: 'DL',
    capital: 'New Delhi',
    rtcName: 'DTC / Interstate Terminals (DIMTS)',
    rtcFullName: 'Delhi Transport Corporation & Maharana Pratap ISBT',
    majorBusStands: [
      { name: 'Maharana Pratap ISBT Kashmere Gate', city: 'Delhi', code: 'DEL-KG', enquiryPhone: '011-23860290', platforms: 68, amenities: hubAmenities, connectingStates: ['Haryana', 'Punjab', 'Himachal Pradesh', 'Jammu & Kashmir', 'Uttarakhand', 'Uttar Pradesh', 'Rajasthan', 'Chandigarh'] },
      { name: 'Swami Vivekanand ISBT Anand Vihar', city: 'Delhi', code: 'DEL-AV', enquiryPhone: '011-22152431', platforms: 52, amenities: hubAmenities, connectingStates: ['Uttar Pradesh', 'Uttarakhand', 'Bihar', 'Jharkhand'] },
      { name: 'Sarai Kale Khan ISBT (Birsa Munda ISBT)', city: 'New Delhi', code: 'DEL-SKK', enquiryPhone: '011-24358092', platforms: 48, amenities: hubAmenities, connectingStates: ['Rajasthan', 'Haryana', 'Madhya Pradesh', 'Uttar Pradesh'] },
      { name: 'Dhaula Kuan Interstate Bus Hub', city: 'New Delhi', code: 'DEL-DK', enquiryPhone: '011-24112200', platforms: 22, amenities: stdAmenities, connectingStates: ['Haryana', 'Rajasthan'] },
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
      { name: 'General Bus Stand Jammu (Trikuta Complex)', city: 'Jammu', code: 'JMU-GBS', enquiryPhone: '0191-2577455', platforms: 40, amenities: hubAmenities, connectingStates: ['Punjab', 'Delhi', 'Himachal Pradesh', 'Haryana'] },
      { name: 'TRC & Batamaloo Bus Stand', city: 'Srinagar', code: 'SXR-TRC', enquiryPhone: '0194-2452690', platforms: 30, amenities: stdAmenities, connectingStates: ['Jammu', 'Ladakh', 'Punjab', 'Delhi'] },
      { name: 'Katra Vaishno Devi Bus Stand', city: 'Katra', code: 'KAT-BS', enquiryPhone: '01991-232049', platforms: 25, amenities: ['24x7 Yatra Slip Counters', 'Dormitories', 'Waiting Hall'], connectingStates: ['Punjab', 'Delhi', 'Haryana', 'Himachal Pradesh'] },
      { name: 'Udhampur Bus Stand', city: 'Udhampur', code: 'UDH', enquiryPhone: '01992-270144', platforms: 18, amenities: stdAmenities, connectingStates: ['Punjab', 'Ladakh'] },
      { name: 'Anantnag Bus Stand', city: 'Anantnag', code: 'ANT', enquiryPhone: '01932-222144', platforms: 14, amenities: stdAmenities, connectingStates: ['Jammu'] },
      { name: 'Baramulla Bus Stand', city: 'Baramulla', code: 'BRM', enquiryPhone: '01952-234144', platforms: 14, amenities: stdAmenities, connectingStates: ['Srinagar'] },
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
      { name: 'Leh General Bus Stand', city: 'Leh', code: 'IXL-GBS', enquiryPhone: '01982-252085', platforms: 15, amenities: ['High Altitude Aid Station', 'Manali & Srinagar Route Desk', 'Warm Rest Lounge'], connectingStates: ['Himachal Pradesh', 'Jammu & Kashmir'] },
      { name: 'Kargil Bus Station', city: 'Kargil', code: 'KRG-BS', enquiryPhone: '01985-232240', platforms: 12, amenities: stdAmenities, connectingStates: ['Jammu & Kashmir', 'Himachal Pradesh'] },
      { name: 'Diskit (Nubra) Bus Stand', city: 'Diskit', code: 'DSK', enquiryPhone: '01980-220144', platforms: 6, amenities: stdAmenities, connectingStates: ['Ladakh'] },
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
      { name: 'ISBT Sector 43', city: 'Chandigarh', code: 'IXC-43', enquiryPhone: '0172-2624813', platforms: 45, amenities: hubAmenities, connectingStates: ['Himachal Pradesh', 'Punjab', 'Jammu & Kashmir', 'Uttarakhand', 'Haryana', 'Delhi'] },
      { name: 'ISBT Sector 17', city: 'Chandigarh', code: 'IXC-17', enquiryPhone: '0172-2704005', platforms: 32, amenities: stdAmenities, connectingStates: ['Haryana', 'Delhi', 'Punjab'] },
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
      { name: 'New Bus Stand (Maraimalai Adigal Salai)', city: 'Puducherry', code: 'PNY-NBS', enquiryPhone: '0413-2201986', platforms: 28, amenities: stdAmenities, connectingStates: ['Tamil Nadu', 'Kerala', 'Karnataka', 'Andhra Pradesh'] },
      { name: 'Karaikal Bus Stand', city: 'Karaikal', code: 'KRK-BS', enquiryPhone: '04368-222340', platforms: 16, amenities: stdAmenities, connectingStates: ['Tamil Nadu'] },
      { name: 'Mahe Bus Stand', city: 'Mahe', code: 'MAH', enquiryPhone: '0490-2332144', platforms: 8, amenities: stdAmenities, connectingStates: ['Kerala'] },
      { name: 'Yanam Bus Stand', city: 'Yanam', code: 'YNM', enquiryPhone: '0884-2321144', platforms: 8, amenities: stdAmenities, connectingStates: ['Andhra Pradesh'] },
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
      { name: 'STS Central Bus Terminus Mohanpura', city: 'Port Blair', code: 'IXZ-MHP', enquiryPhone: '03192-232278', platforms: 14, amenities: ['ATR Express Desk', 'Ferry Jetty Interconnect', 'Waiting Hall'], connectingStates: ['Diglipur', 'Rangat', 'Mayabunder'] },
      { name: 'Diglipur STS Bus Stand', city: 'Diglipur', code: 'DGL', enquiryPhone: '03192-272144', platforms: 6, amenities: stdAmenities, connectingStates: ['Port Blair', 'Mayabunder'] },
      { name: 'Rangat STS Bus Stand', city: 'Rangat', code: 'RGT', enquiryPhone: '03192-274144', platforms: 6, amenities: stdAmenities, connectingStates: ['Port Blair'] },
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
      { name: 'Daman Bus Stand (Nani Daman)', city: 'Daman', code: 'DMN-BS', enquiryPhone: '0260-2254425', platforms: 16, amenities: stdAmenities, connectingStates: ['Gujarat', 'Maharashtra'] },
      { name: 'Silvassa Central Bus Station', city: 'Silvassa', code: 'SLV-CBS', enquiryPhone: '0260-2642100', platforms: 18, amenities: stdAmenities, connectingStates: ['Gujarat', 'Maharashtra'] },
      { name: 'Diu Bus Stand', city: 'Diu', code: 'DIU-BS', enquiryPhone: '02875-252125', platforms: 12, amenities: stdAmenities, connectingStates: ['Gujarat'] },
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
      { name: 'Agatti Airport & Jetty Transit Stand', city: 'Agatti', code: 'AGT', enquiryPhone: '04894-242144', platforms: 4, amenities: ['Island Shuttle Desk'], connectingStates: ['Kavaratti'] },
    ]
  },
];

// Flat indexed catalog of every bus stand across all 28 States and 8 UTs
export const ALL_INDIA_BUS_STANDS: IndexedBusStand[] = INDIA_STATES_AND_UTS.flatMap((region) =>
  region.majorBusStands.map((stand, idx) => ({
    id: `${region.code}-${stand.code}-${idx}`,
    name: stand.name,
    city: stand.city,
    state: region.state,
    stateCode: region.code,
    type: region.type,
    rtcName: region.rtcName,
    code: stand.code,
    enquiryPhone: stand.enquiryPhone,
    platforms: stand.platforms,
    amenities: stand.amenities,
    connectingStates: stand.connectingStates,
    searchKey: `${stand.city} ${stand.name} ${region.state} ${region.code} ${stand.code} ${region.rtcName}`.toLowerCase(),
  }))
);

export function searchAllBusStands(queryText: string, maxResults = 14): IndexedBusStand[] {
  const q = (queryText || '').trim().toLowerCase();
  if (!q) {
    // Prioritize Jharkhand hubs + top national hubs for empty focus state
    const featuredCities = new Set([
      'Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro Steel City', 'Deoghar', 'Hazaribagh',
      'Delhi', 'Bengaluru', 'Mumbai', 'Hyderabad', 'Chennai', 'Kolkata', 'Patna', 'Jaipur',
    ]);
    const seen = new Set<string>();
    const results: IndexedBusStand[] = [];
    for (const s of ALL_INDIA_BUS_STANDS) {
      if (featuredCities.has(s.city) && !seen.has(s.city)) {
        seen.add(s.city);
        results.push(s);
      }
      if (results.length >= maxResults) break;
    }
    return results;
  }

  const startsWithCity: IndexedBusStand[] = [];
  const containsCity: IndexedBusStand[] = [];
  const containsOther: IndexedBusStand[] = [];
  const seenKey = new Set<string>();

  for (const s of ALL_INDIA_BUS_STANDS) {
    const dedup = `${s.city.toLowerCase()}|${s.code.toLowerCase()}`;
    if (seenKey.has(dedup)) continue;

    const cityLow = s.city.toLowerCase();
    const stateLow = s.state.toLowerCase();
    if (cityLow.startsWith(q)) {
      seenKey.add(dedup);
      startsWithCity.push(s);
    } else if (cityLow.includes(q)) {
      seenKey.add(dedup);
      containsCity.push(s);
    } else if (stateLow.includes(q) || s.searchKey.includes(q)) {
      seenKey.add(dedup);
      containsOther.push(s);
    }
  }

  return [...startsWithCity, ...containsCity, ...containsOther].slice(0, maxResults);
}

export const ALL_UNIQUE_CITIES: Array<{ city: string; state: string; stateCode: string; stand: string }> = (() => {
  const map = new Map<string, { city: string; state: string; stateCode: string; stand: string }>();
  for (const s of ALL_INDIA_BUS_STANDS) {
    const key = s.city.toLowerCase();
    if (!map.has(key)) {
      map.set(key, { city: s.city, state: s.state, stateCode: s.stateCode, stand: s.name });
    }
  }
  return Array.from(map.values()).sort((a, b) => a.city.localeCompare(b.city));
})();

export const POPULAR_MAJOR_CITIES = [
  // Featured Jharkhand hubs
  { city: 'Ranchi', state: 'Jharkhand', stand: 'Birsa Munda Bus Terminal (Khadgarha)' },
  { city: 'Jamshedpur', state: 'Jharkhand', stand: 'Jamshedpur Mango Bus Terminus' },
  { city: 'Dhanbad', state: 'Jharkhand', stand: 'Dhanbad Bartand Bus Stand' },
  { city: 'Bokaro Steel City', state: 'Jharkhand', stand: 'Bokaro Naya More Bus Stand' },
  { city: 'Deoghar', state: 'Jharkhand', stand: 'Deoghar ISBT (Baagh Mara)' },
  { city: 'Hazaribagh', state: 'Jharkhand', stand: 'Hazaribagh New Bus Stand (Kora)' },
  // National metro & major hubs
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
  { city: 'Patna', state: 'Bihar', stand: 'Pataliputra Bus Terminal (ISBT Bairiya)' },
  { city: 'Chandigarh', state: 'Chandigarh', stand: 'ISBT Sector 43' },
  { city: 'Kochi', state: 'Kerala', stand: 'Vyttila Mobility Hub' },
  { city: 'Shimla', state: 'Himachal Pradesh', stand: 'Shimla ISBT Tutikandi' },
  { city: 'Dehradun', state: 'Uttarakhand', stand: 'Dehradun ISBT' },
  { city: 'Indore', state: 'Madhya Pradesh', stand: 'Sarwate Bus Stand & AICTSL Hub' },
  { city: 'Bhubaneswar', state: 'Odisha', stand: 'Baramunda ISBT' },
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
  { name: 'JSRTC Birsa Express AC', type: 'RTC' as const, stateCode: 'JH', rating: 4.62, totalRatings: 22400, isVerified: true },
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
  { name: 'BSRTC Rajdhani AC Express', type: 'RTC' as const, stateCode: 'BR', rating: 4.45, totalRatings: 31200, isVerified: true },
  { name: 'Chartered Bus Premium Sleeper', type: 'PRIVATE' as const, rating: 4.65, totalRatings: 38000, isVerified: true },
  { name: 'Hans Travels Multi-Axle Sleeper', type: 'PRIVATE' as const, rating: 4.48, totalRatings: 29000, isVerified: true },
  { name: 'WBTC Royal Cruiser AC Volvo', type: 'RTC' as const, stateCode: 'WB', rating: 4.54, totalRatings: 35000, isVerified: true },
  { name: 'OSRTC Premium AC Rajdhani Bus', type: 'RTC' as const, stateCode: 'OD', rating: 4.50, totalRatings: 28000, isVerified: true },
];
