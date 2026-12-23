export interface CityCoord {
  lat: number;
  lng: number;
  state: string;
}

export const INDIA_CENTER: { lat: number; lng: number } = { lat: 22.5937, lng: 78.9629 };

const CITY_ALIASES: Record<string, string> = {
  bangalore: 'bengaluru',
  bombay: 'mumbai',
  madras: 'chennai',
  calcutta: 'kolkata',
  poona: 'pune',
  baroda: 'vadodara',
  cochin: 'kochi',
  trivandrum: 'thiruvananthapuram',
  benares: 'varanasi',
  allahabad: 'prayagraj',
  daltonganj: 'medininagar',
  palamu: 'medininagar',
  tata: 'jamshedpur',
  tatanagar: 'jamshedpur',
  bokaro: 'bokaro steel city',
  aurangabad: 'chhatrapati sambhajinagar',
  gulbarga: 'kalaburagi',
  bijapur: 'vijayapura',
  bellary: 'ballari',
  belgaum: 'belagavi',
  shimoga: 'shivamogga',
  mysore: 'mysuru',
  mangalore: 'mangaluru',
  hubli: 'hubballi',
  hospet: 'hosapete',
  calicut: 'kozhikode',
  trichur: 'thrissur',
  trichy: 'tiruchirappalli',
  tuticorin: 'thoothukudi',
  pondicherry: 'puducherry',
  portblair: 'port blair',
  panjim: 'panaji',
  gurgaon: 'gurugram',
  goa: 'panaji',
  along: 'aalo',
  sohra: 'cherrapunji',
  tilaiya: 'jhumri tilaiya',
  bermo: 'phusro',
  'banshidhar nagar': 'nagar untari',
  ahilyanagar: 'ahmednagar',
  'pt deen dayal upadhyay': 'mughalsarai',
  ddu: 'mughalsarai',
  secunderabad: 'secunderabad',
  'bilaspur (hp)': 'bilaspur hp',
  'bilaspur hp': 'bilaspur hp',
  'aurangabad (bihar)': 'aurangabad bihar',
  'udaipur (tripura)': 'udaipur tr',
  'west singhbhum': 'chaibasa',
};

export const CITY_COORDINATES: Record<string, CityCoord> = {
  // ===== JHARKHAND (All 24 Districts + Key Town Depots) =====
  ranchi: { lat: 23.3441, lng: 85.3096, state: 'Jharkhand' },
  jamshedpur: { lat: 22.8046, lng: 86.2029, state: 'Jharkhand' },
  dhanbad: { lat: 23.7957, lng: 86.4304, state: 'Jharkhand' },
  'bokaro steel city': { lat: 23.6693, lng: 86.1511, state: 'Jharkhand' },
  chas: { lat: 23.6362, lng: 86.1828, state: 'Jharkhand' },
  deoghar: { lat: 24.4823, lng: 86.695, state: 'Jharkhand' },
  hazaribagh: { lat: 23.9925, lng: 85.3637, state: 'Jharkhand' },
  giridih: { lat: 24.1913, lng: 86.2996, state: 'Jharkhand' },
  dumka: { lat: 24.2678, lng: 87.2484, state: 'Jharkhand' },
  medininagar: { lat: 24.0405, lng: 84.0699, state: 'Jharkhand' },
  chaibasa: { lat: 22.5519, lng: 85.8042, state: 'Jharkhand' },
  gumla: { lat: 23.0434, lng: 84.5398, state: 'Jharkhand' },
  lohardaga: { lat: 23.4337, lng: 84.6826, state: 'Jharkhand' },
  ramgarh: { lat: 23.6305, lng: 85.5191, state: 'Jharkhand' },
  koderma: { lat: 24.4673, lng: 85.5936, state: 'Jharkhand' },
  'jhumri tilaiya': { lat: 24.4326, lng: 85.5349, state: 'Jharkhand' },
  chatra: { lat: 24.205, lng: 84.8724, state: 'Jharkhand' },
  garhwa: { lat: 24.162, lng: 83.8065, state: 'Jharkhand' },
  latehar: { lat: 23.7434, lng: 84.5048, state: 'Jharkhand' },
  simdega: { lat: 22.6164, lng: 84.5023, state: 'Jharkhand' },
  khunti: { lat: 23.0715, lng: 85.2787, state: 'Jharkhand' },
  seraikela: { lat: 22.7005, lng: 85.9324, state: 'Jharkhand' },
  jamtara: { lat: 23.9628, lng: 86.8035, state: 'Jharkhand' },
  godda: { lat: 24.8286, lng: 87.2134, state: 'Jharkhand' },
  pakur: { lat: 24.6336, lng: 87.8492, state: 'Jharkhand' },
  sahibganj: { lat: 25.2425, lng: 87.6435, state: 'Jharkhand' },
  phusro: { lat: 23.7605, lng: 85.9958, state: 'Jharkhand' },
  ghatshila: { lat: 22.5879, lng: 86.4793, state: 'Jharkhand' },
  chakradharpur: { lat: 22.6819, lng: 85.6299, state: 'Jharkhand' },
  jharia: { lat: 23.7429, lng: 86.4119, state: 'Jharkhand' },
  madhupur: { lat: 24.2654, lng: 86.647, state: 'Jharkhand' },
  barhi: { lat: 24.2943, lng: 85.4176, state: 'Jharkhand' },
  chandil: { lat: 22.9675, lng: 86.0637, state: 'Jharkhand' },
  rajmahal: { lat: 25.0528, lng: 87.8375, state: 'Jharkhand' },
  'nagar untari': { lat: 24.2877, lng: 83.5015, state: 'Jharkhand' },

  // ===== ANDHRA PRADESH =====
  amaravati: { lat: 16.5131, lng: 80.5165, state: 'Andhra Pradesh' },
  vijayawada: { lat: 16.5062, lng: 80.648, state: 'Andhra Pradesh' },
  visakhapatnam: { lat: 17.7231, lng: 83.3012, state: 'Andhra Pradesh' },
  tirupati: { lat: 13.6288, lng: 79.4192, state: 'Andhra Pradesh' },
  guntur: { lat: 16.3067, lng: 80.4365, state: 'Andhra Pradesh' },
  kurnool: { lat: 15.8281, lng: 78.0373, state: 'Andhra Pradesh' },
  nellore: { lat: 14.4426, lng: 79.9865, state: 'Andhra Pradesh' },
  rajahmundry: { lat: 17.0005, lng: 81.804, state: 'Andhra Pradesh' },
  kakinada: { lat: 16.9891, lng: 82.2475, state: 'Andhra Pradesh' },
  anantapur: { lat: 14.6819, lng: 77.6006, state: 'Andhra Pradesh' },
  kadapa: { lat: 14.4673, lng: 78.8242, state: 'Andhra Pradesh' },
  ongole: { lat: 15.5057, lng: 80.0499, state: 'Andhra Pradesh' },
  eluru: { lat: 16.7107, lng: 81.0952, state: 'Andhra Pradesh' },
  srikakulam: { lat: 18.2949, lng: 83.8938, state: 'Andhra Pradesh' },
  vizianagaram: { lat: 18.1067, lng: 83.3956, state: 'Andhra Pradesh' },
  chittoor: { lat: 13.2172, lng: 79.1003, state: 'Andhra Pradesh' },
  machilipatnam: { lat: 16.1875, lng: 81.1389, state: 'Andhra Pradesh' },

  // ===== ARUNACHAL PRADESH =====
  itanagar: { lat: 27.0844, lng: 93.6053, state: 'Arunachal Pradesh' },
  naharlagun: { lat: 27.1045, lng: 93.6951, state: 'Arunachal Pradesh' },
  pasighat: { lat: 28.066, lng: 95.3264, state: 'Arunachal Pradesh' },
  tawang: { lat: 27.5861, lng: 91.8594, state: 'Arunachal Pradesh' },
  bomdila: { lat: 27.2645, lng: 92.4241, state: 'Arunachal Pradesh' },
  ziro: { lat: 27.5449, lng: 93.8197, state: 'Arunachal Pradesh' },
  tezu: { lat: 27.9136, lng: 96.1669, state: 'Arunachal Pradesh' },
  roing: { lat: 28.1419, lng: 95.8359, state: 'Arunachal Pradesh' },
  aalo: { lat: 28.167, lng: 94.8039, state: 'Arunachal Pradesh' },

  // ===== ASSAM =====
  guwahati: { lat: 26.1445, lng: 91.7362, state: 'Assam' },
  dispur: { lat: 26.1433, lng: 91.7898, state: 'Assam' },
  silchar: { lat: 24.8333, lng: 92.7789, state: 'Assam' },
  dibrugarh: { lat: 27.4728, lng: 94.912, state: 'Assam' },
  jorhat: { lat: 26.7509, lng: 94.2037, state: 'Assam' },
  tezpur: { lat: 26.6528, lng: 92.7926, state: 'Assam' },
  nagaon: { lat: 26.348, lng: 92.6838, state: 'Assam' },
  tinsukia: { lat: 27.4922, lng: 95.3468, state: 'Assam' },
  bongaigaon: { lat: 26.4765, lng: 90.5582, state: 'Assam' },
  goalpara: { lat: 26.1674, lng: 90.6258, state: 'Assam' },
  dhubri: { lat: 26.0207, lng: 89.9743, state: 'Assam' },
  barpeta: { lat: 26.3216, lng: 91.0048, state: 'Assam' },
  sivasagar: { lat: 26.9826, lng: 94.6425, state: 'Assam' },
  lakhimpur: { lat: 27.2355, lng: 94.1045, state: 'Assam' },
  karimganj: { lat: 24.8695, lng: 92.3554, state: 'Assam' },
  diphu: { lat: 25.8407, lng: 93.4312, state: 'Assam' },

  // ===== BIHAR =====
  patna: { lat: 25.5941, lng: 85.1376, state: 'Bihar' },
  muzaffarpur: { lat: 26.1197, lng: 85.391, state: 'Bihar' },
  gaya: { lat: 24.7914, lng: 85.0002, state: 'Bihar' },
  bhagalpur: { lat: 25.2425, lng: 86.9842, state: 'Bihar' },
  darbhanga: { lat: 26.1542, lng: 85.8918, state: 'Bihar' },
  purnia: { lat: 25.7771, lng: 87.4753, state: 'Bihar' },
  begusarai: { lat: 25.4182, lng: 86.1272, state: 'Bihar' },
  arrah: { lat: 25.556, lng: 84.6603, state: 'Bihar' },
  chapra: { lat: 25.781, lng: 84.7499, state: 'Bihar' },
  sasaram: { lat: 24.948, lng: 84.0312, state: 'Bihar' },
  nawada: { lat: 24.8862, lng: 85.5435, state: 'Bihar' },
  'bihar sharif': { lat: 25.1982, lng: 85.5149, state: 'Bihar' },
  katihar: { lat: 25.5393, lng: 87.5719, state: 'Bihar' },
  munger: { lat: 25.3708, lng: 86.4734, state: 'Bihar' },
  motihari: { lat: 26.647, lng: 84.9089, state: 'Bihar' },
  bettiah: { lat: 26.8027, lng: 84.5023, state: 'Bihar' },
  saharsa: { lat: 25.8769, lng: 86.5973, state: 'Bihar' },
  samastipur: { lat: 25.8629, lng: 85.781, state: 'Bihar' },
  sitamarhi: { lat: 26.5887, lng: 85.4906, state: 'Bihar' },
  'aurangabad bihar': { lat: 24.752, lng: 84.3742, state: 'Bihar' },
  jamui: { lat: 24.9225, lng: 86.2248, state: 'Bihar' },
  kishanganj: { lat: 26.0982, lng: 87.9376, state: 'Bihar' },
  siwan: { lat: 26.2243, lng: 84.36, state: 'Bihar' },
  hajipur: { lat: 25.6892, lng: 85.2089, state: 'Bihar' },
  'bodh gaya': { lat: 24.6961, lng: 84.987, state: 'Bihar' },
  banka: { lat: 24.887, lng: 86.9219, state: 'Bihar' },
  jehanabad: { lat: 25.2116, lng: 84.987, state: 'Bihar' },
  dehri: { lat: 24.9136, lng: 84.1859, state: 'Bihar' },
  raxaul: { lat: 26.9794, lng: 84.8511, state: 'Bihar' },

  // ===== CHHATTISGARH =====
  raipur: { lat: 21.2514, lng: 81.6296, state: 'Chhattisgarh' },
  bilaspur: { lat: 22.0797, lng: 82.1409, state: 'Chhattisgarh' },
  durg: { lat: 21.1904, lng: 81.2849, state: 'Chhattisgarh' },
  bhilai: { lat: 21.1938, lng: 81.3509, state: 'Chhattisgarh' },
  korba: { lat: 22.3595, lng: 82.7501, state: 'Chhattisgarh' },
  ambikapur: { lat: 23.1189, lng: 83.1955, state: 'Chhattisgarh' },
  jashpur: { lat: 22.8857, lng: 84.1403, state: 'Chhattisgarh' },
  raigarh: { lat: 21.8974, lng: 83.395, state: 'Chhattisgarh' },
  jagdalpur: { lat: 19.0748, lng: 82.0085, state: 'Chhattisgarh' },
  rajnandgaon: { lat: 21.0972, lng: 81.0319, state: 'Chhattisgarh' },
  dhamtari: { lat: 20.7072, lng: 81.5498, state: 'Chhattisgarh' },
  mahasamund: { lat: 21.1086, lng: 82.0996, state: 'Chhattisgarh' },

  // ===== GOA =====
  panaji: { lat: 15.4909, lng: 73.8278, state: 'Goa' },
  margao: { lat: 15.2832, lng: 73.9862, state: 'Goa' },
  mapusa: { lat: 15.5937, lng: 73.8142, state: 'Goa' },
  'vasco da gama': { lat: 15.3982, lng: 73.8113, state: 'Goa' },
  ponda: { lat: 15.4027, lng: 74.0078, state: 'Goa' },
  canacona: { lat: 15.0173, lng: 74.0277, state: 'Goa' },

  // ===== GUJARAT =====
  ahmedabad: { lat: 23.0145, lng: 72.5918, state: 'Gujarat' },
  gandhinagar: { lat: 23.2156, lng: 72.6369, state: 'Gujarat' },
  vadodara: { lat: 22.3072, lng: 73.1812, state: 'Gujarat' },
  surat: { lat: 21.1702, lng: 72.8311, state: 'Gujarat' },
  rajkot: { lat: 22.3039, lng: 70.8022, state: 'Gujarat' },
  bhavnagar: { lat: 21.7645, lng: 72.1519, state: 'Gujarat' },
  jamnagar: { lat: 22.4707, lng: 70.0577, state: 'Gujarat' },
  junagadh: { lat: 21.5222, lng: 70.4579, state: 'Gujarat' },
  bhuj: { lat: 23.242, lng: 69.6669, state: 'Gujarat' },
  anand: { lat: 22.5645, lng: 72.9289, state: 'Gujarat' },
  vapi: { lat: 20.3714, lng: 72.9046, state: 'Gujarat' },
  navsari: { lat: 20.9467, lng: 72.952, state: 'Gujarat' },
  bharuch: { lat: 21.7051, lng: 72.9959, state: 'Gujarat' },
  mehsana: { lat: 23.588, lng: 72.3693, state: 'Gujarat' },
  palanpur: { lat: 24.1724, lng: 72.4346, state: 'Gujarat' },
  porbandar: { lat: 21.6417, lng: 69.6293, state: 'Gujarat' },
  dwarka: { lat: 22.2442, lng: 68.9685, state: 'Gujarat' },
  somnath: { lat: 20.888, lng: 70.4013, state: 'Gujarat' },
  morbi: { lat: 22.8173, lng: 70.8377, state: 'Gujarat' },
  godhra: { lat: 22.7788, lng: 73.6143, state: 'Gujarat' },

  // ===== HARYANA =====
  gurugram: { lat: 28.4595, lng: 77.0266, state: 'Haryana' },
  faridabad: { lat: 28.4089, lng: 77.3178, state: 'Haryana' },
  ambala: { lat: 30.3752, lng: 76.7821, state: 'Haryana' },
  panipat: { lat: 29.3909, lng: 76.9635, state: 'Haryana' },
  karnal: { lat: 29.6857, lng: 76.9905, state: 'Haryana' },
  hisar: { lat: 29.1492, lng: 75.7217, state: 'Haryana' },
  rohtak: { lat: 28.8955, lng: 76.6066, state: 'Haryana' },
  sonipat: { lat: 28.9931, lng: 77.0151, state: 'Haryana' },
  kurukshetra: { lat: 29.9695, lng: 76.8783, state: 'Haryana' },
  sirsa: { lat: 29.5336, lng: 75.0177, state: 'Haryana' },
  rewari: { lat: 28.199, lng: 76.618, state: 'Haryana' },
  yamunanagar: { lat: 30.129, lng: 77.2674, state: 'Haryana' },
  bhiwani: { lat: 28.7975, lng: 76.1322, state: 'Haryana' },
  panchkula: { lat: 30.6942, lng: 76.8606, state: 'Haryana' },

  // ===== HIMACHAL PRADESH =====
  shimla: { lat: 31.1048, lng: 77.1734, state: 'Himachal Pradesh' },
  manali: { lat: 32.2432, lng: 77.1892, state: 'Himachal Pradesh' },
  dharamshala: { lat: 32.219, lng: 76.3234, state: 'Himachal Pradesh' },
  mandi: { lat: 31.7087, lng: 76.932, state: 'Himachal Pradesh' },
  kullu: { lat: 31.9579, lng: 77.1095, state: 'Himachal Pradesh' },
  solan: { lat: 30.9045, lng: 77.0967, state: 'Himachal Pradesh' },
  una: { lat: 31.4685, lng: 76.2708, state: 'Himachal Pradesh' },
  kangra: { lat: 32.0998, lng: 76.2691, state: 'Himachal Pradesh' },
  hamirpur: { lat: 31.6862, lng: 76.5213, state: 'Himachal Pradesh' },
  'bilaspur hp': { lat: 31.33, lng: 76.7573, state: 'Himachal Pradesh' },
  chamba: { lat: 32.5534, lng: 76.1258, state: 'Himachal Pradesh' },
  dalhousie: { lat: 32.5387, lng: 75.971, state: 'Himachal Pradesh' },
  nahan: { lat: 30.5596, lng: 77.2958, state: 'Himachal Pradesh' },
  keylong: { lat: 32.571, lng: 77.032, state: 'Himachal Pradesh' },

  // ===== KARNATAKA =====
  bengaluru: { lat: 12.9774, lng: 77.5708, state: 'Karnataka' },
  mysuru: { lat: 12.2958, lng: 76.6394, state: 'Karnataka' },
  mangaluru: { lat: 12.9141, lng: 74.856, state: 'Karnataka' },
  hubballi: { lat: 15.3647, lng: 75.124, state: 'Karnataka' },
  belagavi: { lat: 15.8497, lng: 74.4977, state: 'Karnataka' },
  dharwad: { lat: 15.4589, lng: 75.0078, state: 'Karnataka' },
  kalaburagi: { lat: 17.3297, lng: 76.8343, state: 'Karnataka' },
  ballari: { lat: 15.1394, lng: 76.9214, state: 'Karnataka' },
  shivamogga: { lat: 13.9299, lng: 75.5681, state: 'Karnataka' },
  udupi: { lat: 13.3409, lng: 74.7421, state: 'Karnataka' },
  davanagere: { lat: 14.4644, lng: 75.9218, state: 'Karnataka' },
  tumakuru: { lat: 13.3379, lng: 77.1173, state: 'Karnataka' },
  hassan: { lat: 13.0033, lng: 76.1004, state: 'Karnataka' },
  madikeri: { lat: 12.4244, lng: 75.7382, state: 'Karnataka' },
  hosapete: { lat: 15.2689, lng: 76.3909, state: 'Karnataka' },
  vijayapura: { lat: 16.8302, lng: 75.71, state: 'Karnataka' },
  raichur: { lat: 16.2076, lng: 77.3463, state: 'Karnataka' },

  // ===== KERALA =====
  thiruvananthapuram: { lat: 8.4875, lng: 76.9525, state: 'Kerala' },
  kochi: { lat: 9.9699, lng: 76.2901, state: 'Kerala' },
  kozhikode: { lat: 11.2588, lng: 75.7804, state: 'Kerala' },
  thrissur: { lat: 10.5276, lng: 76.2144, state: 'Kerala' },
  kollam: { lat: 8.8932, lng: 76.6141, state: 'Kerala' },
  alappuzha: { lat: 9.4981, lng: 76.3388, state: 'Kerala' },
  kottayam: { lat: 9.5916, lng: 76.5222, state: 'Kerala' },
  kannur: { lat: 11.8745, lng: 75.3704, state: 'Kerala' },
  palakkad: { lat: 10.7867, lng: 76.6548, state: 'Kerala' },
  malappuram: { lat: 11.051, lng: 76.0711, state: 'Kerala' },
  kalpetta: { lat: 11.6103, lng: 76.082, state: 'Kerala' },
  munnar: { lat: 10.0889, lng: 77.0595, state: 'Kerala' },
  kasaragod: { lat: 12.4996, lng: 74.9869, state: 'Kerala' },

  // ===== MADHYA PRADESH =====
  bhopal: { lat: 23.2599, lng: 77.4126, state: 'Madhya Pradesh' },
  indore: { lat: 22.7196, lng: 75.8577, state: 'Madhya Pradesh' },
  gwalior: { lat: 26.2183, lng: 78.1828, state: 'Madhya Pradesh' },
  jabalpur: { lat: 23.1815, lng: 79.9864, state: 'Madhya Pradesh' },
  ujjain: { lat: 23.1765, lng: 75.7885, state: 'Madhya Pradesh' },
  sagar: { lat: 23.8388, lng: 78.7378, state: 'Madhya Pradesh' },
  satna: { lat: 24.6005, lng: 80.8322, state: 'Madhya Pradesh' },
  rewa: { lat: 24.5362, lng: 81.3037, state: 'Madhya Pradesh' },
  ratlam: { lat: 23.3315, lng: 75.0367, state: 'Madhya Pradesh' },
  dewas: { lat: 22.9676, lng: 76.0534, state: 'Madhya Pradesh' },
  singrauli: { lat: 24.1992, lng: 82.6645, state: 'Madhya Pradesh' },
  chhindwara: { lat: 22.0574, lng: 78.9382, state: 'Madhya Pradesh' },
  katni: { lat: 23.8343, lng: 80.3894, state: 'Madhya Pradesh' },
  khandwa: { lat: 21.8314, lng: 76.3498, state: 'Madhya Pradesh' },

  // ===== MAHARASHTRA =====
  mumbai: { lat: 19.0176, lng: 72.8562, state: 'Maharashtra' },
  pune: { lat: 18.5308, lng: 73.8475, state: 'Maharashtra' },
  nagpur: { lat: 21.1458, lng: 79.0882, state: 'Maharashtra' },
  nashik: { lat: 19.9975, lng: 73.7898, state: 'Maharashtra' },
  'chhatrapati sambhajinagar': { lat: 19.8762, lng: 75.3433, state: 'Maharashtra' },
  thane: { lat: 19.2183, lng: 72.9781, state: 'Maharashtra' },
  'navi mumbai': { lat: 19.033, lng: 73.0297, state: 'Maharashtra' },
  kolhapur: { lat: 16.705, lng: 74.2433, state: 'Maharashtra' },
  solapur: { lat: 17.6599, lng: 75.9064, state: 'Maharashtra' },
  amravati: { lat: 20.932, lng: 77.7523, state: 'Maharashtra' },
  akola: { lat: 20.7002, lng: 77.0082, state: 'Maharashtra' },
  jalgaon: { lat: 21.0077, lng: 75.5626, state: 'Maharashtra' },
  nanded: { lat: 19.1383, lng: 77.321, state: 'Maharashtra' },
  latur: { lat: 18.4088, lng: 76.5604, state: 'Maharashtra' },
  satara: { lat: 17.6805, lng: 74.0183, state: 'Maharashtra' },
  sangli: { lat: 16.8524, lng: 74.5815, state: 'Maharashtra' },
  shirdi: { lat: 19.7645, lng: 74.4762, state: 'Maharashtra' },
  ratnagiri: { lat: 16.9902, lng: 73.312, state: 'Maharashtra' },
  ahmednagar: { lat: 19.0948, lng: 74.748, state: 'Maharashtra' },
  chandrapur: { lat: 19.9615, lng: 79.2961, state: 'Maharashtra' },

  // ===== MANIPUR =====
  imphal: { lat: 24.817, lng: 93.9368, state: 'Manipur' },
  churachandpur: { lat: 24.3333, lng: 93.6833, state: 'Manipur' },
  thoubal: { lat: 24.6333, lng: 94.0167, state: 'Manipur' },
  senapati: { lat: 25.271, lng: 94.0209, state: 'Manipur' },

  // ===== MEGHALAYA =====
  shillong: { lat: 25.5788, lng: 91.8933, state: 'Meghalaya' },
  tura: { lat: 25.5141, lng: 90.2032, state: 'Meghalaya' },
  jowai: { lat: 25.4484, lng: 92.2016, state: 'Meghalaya' },
  cherrapunji: { lat: 25.2702, lng: 91.7323, state: 'Meghalaya' },

  // ===== MIZORAM =====
  aizawl: { lat: 23.7271, lng: 92.7176, state: 'Mizoram' },
  lunglei: { lat: 22.8888, lng: 92.7486, state: 'Mizoram' },
  champhai: { lat: 23.4566, lng: 93.3292, state: 'Mizoram' },

  // ===== NAGALAND =====
  kohima: { lat: 25.6751, lng: 94.1086, state: 'Nagaland' },
  dimapur: { lat: 25.9091, lng: 93.7266, state: 'Nagaland' },
  mokokchung: { lat: 26.322, lng: 94.5135, state: 'Nagaland' },
  wokha: { lat: 26.0933, lng: 94.2591, state: 'Nagaland' },

  // ===== ODISHA =====
  bhubaneswar: { lat: 20.2961, lng: 85.8245, state: 'Odisha' },
  cuttack: { lat: 20.4625, lng: 85.883, state: 'Odisha' },
  puri: { lat: 19.8135, lng: 85.8312, state: 'Odisha' },
  rourkela: { lat: 22.2604, lng: 84.8536, state: 'Odisha' },
  berhampur: { lat: 19.315, lng: 84.7941, state: 'Odisha' },
  sambalpur: { lat: 21.4669, lng: 83.9812, state: 'Odisha' },
  balasore: { lat: 21.4934, lng: 86.9135, state: 'Odisha' },
  baripada: { lat: 21.9373, lng: 86.7279, state: 'Odisha' },
  keonjhar: { lat: 21.6289, lng: 85.5817, state: 'Odisha' },
  jharsuguda: { lat: 21.8554, lng: 84.0062, state: 'Odisha' },
  angul: { lat: 20.8409, lng: 85.1012, state: 'Odisha' },
  jeypore: { lat: 18.8565, lng: 82.5677, state: 'Odisha' },
  bhadrak: { lat: 21.0574, lng: 86.4963, state: 'Odisha' },

  // ===== PUNJAB =====
  amritsar: { lat: 31.634, lng: 74.8723, state: 'Punjab' },
  ludhiana: { lat: 30.901, lng: 75.8573, state: 'Punjab' },
  jalandhar: { lat: 31.326, lng: 75.5762, state: 'Punjab' },
  patiala: { lat: 30.3398, lng: 76.3869, state: 'Punjab' },
  bathinda: { lat: 30.211, lng: 74.9455, state: 'Punjab' },
  pathankot: { lat: 32.2643, lng: 75.6421, state: 'Punjab' },
  mohali: { lat: 30.7046, lng: 76.7179, state: 'Punjab' },
  hoshiarpur: { lat: 31.5143, lng: 75.9115, state: 'Punjab' },
  moga: { lat: 30.823, lng: 75.1743, state: 'Punjab' },
  ferozepur: { lat: 30.9331, lng: 74.6225, state: 'Punjab' },
  sangrur: { lat: 30.2458, lng: 75.8421, state: 'Punjab' },
  kapurthala: { lat: 31.379, lng: 75.3842, state: 'Punjab' },

  // ===== RAJASTHAN =====
  jaipur: { lat: 26.9239, lng: 75.7991, state: 'Rajasthan' },
  jodhpur: { lat: 26.2389, lng: 73.0243, state: 'Rajasthan' },
  udaipur: { lat: 24.5854, lng: 73.7125, state: 'Rajasthan' },
  ajmer: { lat: 26.4499, lng: 74.6399, state: 'Rajasthan' },
  kota: { lat: 25.2138, lng: 75.8648, state: 'Rajasthan' },
  bikaner: { lat: 28.0229, lng: 73.3119, state: 'Rajasthan' },
  jaisalmer: { lat: 26.9157, lng: 70.9083, state: 'Rajasthan' },
  alwar: { lat: 27.553, lng: 76.6346, state: 'Rajasthan' },
  bharatpur: { lat: 27.2152, lng: 77.503, state: 'Rajasthan' },
  bhilwara: { lat: 25.3407, lng: 74.6313, state: 'Rajasthan' },
  sikar: { lat: 27.6094, lng: 75.1399, state: 'Rajasthan' },
  'sri ganganagar': { lat: 29.9038, lng: 73.8772, state: 'Rajasthan' },
  'mount abu': { lat: 24.5926, lng: 72.7156, state: 'Rajasthan' },
  pushkar: { lat: 26.4897, lng: 74.5511, state: 'Rajasthan' },
  chittorgarh: { lat: 24.8887, lng: 74.6269, state: 'Rajasthan' },

  // ===== SIKKIM =====
  gangtok: { lat: 27.3389, lng: 88.6065, state: 'Sikkim' },
  namchi: { lat: 27.1672, lng: 88.3638, state: 'Sikkim' },
  pelling: { lat: 27.3198, lng: 88.24, state: 'Sikkim' },
  rangpo: { lat: 27.1764, lng: 88.5327, state: 'Sikkim' },

  // ===== TAMIL NADU =====
  chennai: { lat: 13.0694, lng: 80.205, state: 'Tamil Nadu' },
  madurai: { lat: 9.9252, lng: 78.1198, state: 'Tamil Nadu' },
  coimbatore: { lat: 11.0168, lng: 76.9558, state: 'Tamil Nadu' },
  salem: { lat: 11.6643, lng: 78.146, state: 'Tamil Nadu' },
  tiruchirappalli: { lat: 10.7905, lng: 78.7047, state: 'Tamil Nadu' },
  vellore: { lat: 12.9165, lng: 79.1325, state: 'Tamil Nadu' },
  tirunelveli: { lat: 8.7139, lng: 77.7567, state: 'Tamil Nadu' },
  erode: { lat: 11.341, lng: 77.7172, state: 'Tamil Nadu' },
  thanjavur: { lat: 10.787, lng: 79.1378, state: 'Tamil Nadu' },
  thoothukudi: { lat: 8.7642, lng: 78.1348, state: 'Tamil Nadu' },
  kanyakumari: { lat: 8.0883, lng: 77.5385, state: 'Tamil Nadu' },
  ooty: { lat: 11.4102, lng: 76.695, state: 'Tamil Nadu' },
  kodaikanal: { lat: 10.2381, lng: 77.4892, state: 'Tamil Nadu' },
  rameswaram: { lat: 9.2876, lng: 79.3129, state: 'Tamil Nadu' },
  hosur: { lat: 12.7409, lng: 77.8253, state: 'Tamil Nadu' },
  nagercoil: { lat: 8.1833, lng: 77.4119, state: 'Tamil Nadu' },

  // ===== TELANGANA =====
  hyderabad: { lat: 17.3783, lng: 78.4831, state: 'Telangana' },
  secunderabad: { lat: 17.4399, lng: 78.4983, state: 'Telangana' },
  warangal: { lat: 17.9689, lng: 79.5941, state: 'Telangana' },
  nizamabad: { lat: 18.6725, lng: 78.0941, state: 'Telangana' },
  karimnagar: { lat: 18.4386, lng: 79.1288, state: 'Telangana' },
  khammam: { lat: 17.2473, lng: 80.1514, state: 'Telangana' },
  nalgonda: { lat: 17.0575, lng: 79.269, state: 'Telangana' },
  adilabad: { lat: 19.6641, lng: 78.532, state: 'Telangana' },
  mahbubnagar: { lat: 16.7488, lng: 78.0035, state: 'Telangana' },
  suryapet: { lat: 17.1439, lng: 79.6239, state: 'Telangana' },

  // ===== TRIPURA =====
  agartala: { lat: 23.8315, lng: 91.2868, state: 'Tripura' },
  'udaipur tr': { lat: 23.5333, lng: 91.4833, state: 'Tripura' },
  dharmanagar: { lat: 24.3667, lng: 92.1667, state: 'Tripura' },

  // ===== UTTAR PRADESH =====
  lucknow: { lat: 26.8318, lng: 80.9191, state: 'Uttar Pradesh' },
  varanasi: { lat: 25.3176, lng: 82.9739, state: 'Uttar Pradesh' },
  noida: { lat: 28.5355, lng: 77.391, state: 'Uttar Pradesh' },
  agra: { lat: 27.1767, lng: 78.0081, state: 'Uttar Pradesh' },
  prayagraj: { lat: 25.4358, lng: 81.8463, state: 'Uttar Pradesh' },
  gorakhpur: { lat: 26.7606, lng: 83.3732, state: 'Uttar Pradesh' },
  kanpur: { lat: 26.4499, lng: 80.3319, state: 'Uttar Pradesh' },
  ghaziabad: { lat: 28.6692, lng: 77.4538, state: 'Uttar Pradesh' },
  meerut: { lat: 28.9845, lng: 77.7064, state: 'Uttar Pradesh' },
  mathura: { lat: 27.4924, lng: 77.6737, state: 'Uttar Pradesh' },
  ayodhya: { lat: 26.7922, lng: 82.1998, state: 'Uttar Pradesh' },
  bareilly: { lat: 28.367, lng: 79.4304, state: 'Uttar Pradesh' },
  aligarh: { lat: 27.8974, lng: 78.088, state: 'Uttar Pradesh' },
  moradabad: { lat: 28.8386, lng: 78.7733, state: 'Uttar Pradesh' },
  jhansi: { lat: 25.4484, lng: 78.5685, state: 'Uttar Pradesh' },
  saharanpur: { lat: 29.968, lng: 77.5552, state: 'Uttar Pradesh' },
  mirzapur: { lat: 25.1337, lng: 82.5644, state: 'Uttar Pradesh' },
  robertsganj: { lat: 24.6879, lng: 83.0684, state: 'Uttar Pradesh' },
  mughalsarai: { lat: 25.2817, lng: 83.1194, state: 'Uttar Pradesh' },

  // ===== UTTARAKHAND =====
  dehradun: { lat: 30.3165, lng: 78.0322, state: 'Uttarakhand' },
  haridwar: { lat: 29.9457, lng: 78.1642, state: 'Uttarakhand' },
  rishikesh: { lat: 30.0869, lng: 78.2676, state: 'Uttarakhand' },
  haldwani: { lat: 29.2183, lng: 79.513, state: 'Uttarakhand' },
  nainital: { lat: 29.3919, lng: 79.4542, state: 'Uttarakhand' },
  roorkee: { lat: 29.8543, lng: 77.888, state: 'Uttarakhand' },
  rudrapur: { lat: 28.9875, lng: 79.4141, state: 'Uttarakhand' },
  almora: { lat: 29.5971, lng: 79.6591, state: 'Uttarakhand' },
  mussoorie: { lat: 30.4598, lng: 78.0644, state: 'Uttarakhand' },
  kotdwar: { lat: 29.7464, lng: 78.5236, state: 'Uttarakhand' },

  // ===== WEST BENGAL =====
  kolkata: { lat: 22.5626, lng: 88.3521, state: 'West Bengal' },
  siliguri: { lat: 26.7271, lng: 88.3953, state: 'West Bengal' },
  durgapur: { lat: 23.5204, lng: 87.3119, state: 'West Bengal' },
  asansol: { lat: 23.6739, lng: 86.9524, state: 'West Bengal' },
  kharagpur: { lat: 22.346, lng: 87.232, state: 'West Bengal' },
  howrah: { lat: 22.5958, lng: 88.2636, state: 'West Bengal' },
  darjeeling: { lat: 27.041, lng: 88.2663, state: 'West Bengal' },
  malda: { lat: 25.0108, lng: 88.1411, state: 'West Bengal' },
  bardhaman: { lat: 23.2324, lng: 87.8615, state: 'West Bengal' },
  purulia: { lat: 23.3322, lng: 86.3652, state: 'West Bengal' },
  bankura: { lat: 23.2313, lng: 87.0784, state: 'West Bengal' },
  midnapore: { lat: 22.4257, lng: 87.3199, state: 'West Bengal' },
  baharampur: { lat: 24.0983, lng: 88.2679, state: 'West Bengal' },
  jalpaiguri: { lat: 26.5435, lng: 88.7196, state: 'West Bengal' },
  'cooch behar': { lat: 26.3452, lng: 89.4482, state: 'West Bengal' },
  haldia: { lat: 22.0667, lng: 88.0698, state: 'West Bengal' },
  digha: { lat: 21.6274, lng: 87.5074, state: 'West Bengal' },
  jhargram: { lat: 22.455, lng: 86.9974, state: 'West Bengal' },

  // ===== UNION TERRITORIES =====
  delhi: { lat: 28.6677, lng: 77.2286, state: 'Delhi (NCT)' },
  'new delhi': { lat: 28.6139, lng: 77.209, state: 'Delhi (NCT)' },
  srinagar: { lat: 34.0837, lng: 74.7973, state: 'Jammu & Kashmir' },
  jammu: { lat: 32.7266, lng: 74.857, state: 'Jammu & Kashmir' },
  katra: { lat: 32.9916, lng: 74.9318, state: 'Jammu & Kashmir' },
  udhampur: { lat: 32.916, lng: 75.1416, state: 'Jammu & Kashmir' },
  anantnag: { lat: 33.7311, lng: 75.1487, state: 'Jammu & Kashmir' },
  baramulla: { lat: 34.198, lng: 74.3636, state: 'Jammu & Kashmir' },
  leh: { lat: 34.1526, lng: 77.5771, state: 'Ladakh' },
  kargil: { lat: 34.5539, lng: 76.1349, state: 'Ladakh' },
  diskit: { lat: 34.5425, lng: 77.5562, state: 'Ladakh' },
  chandigarh: { lat: 30.7426, lng: 76.7834, state: 'Chandigarh' },
  puducherry: { lat: 11.9416, lng: 79.8083, state: 'Puducherry' },
  karaikal: { lat: 10.9254, lng: 79.838, state: 'Puducherry' },
  mahe: { lat: 11.7016, lng: 75.5356, state: 'Puducherry' },
  yanam: { lat: 16.7333, lng: 82.2167, state: 'Puducherry' },
  'port blair': { lat: 11.6234, lng: 92.7265, state: 'Andaman & Nicobar Islands' },
  diglipur: { lat: 13.2469, lng: 92.9806, state: 'Andaman & Nicobar Islands' },
  rangat: { lat: 12.4932, lng: 92.9158, state: 'Andaman & Nicobar Islands' },
  daman: { lat: 20.3974, lng: 72.8328, state: 'Dadra & Nagar Haveli and Daman & Diu' },
  silvassa: { lat: 20.2763, lng: 73.0083, state: 'Dadra & Nagar Haveli and Daman & Diu' },
  diu: { lat: 20.7144, lng: 70.9874, state: 'Dadra & Nagar Haveli and Daman & Diu' },
  kavaratti: { lat: 10.5667, lng: 72.6417, state: 'Lakshadweep' },
  agatti: { lat: 10.8532, lng: 72.1943, state: 'Lakshadweep' },
};

/**
 * Normalizes slash-separated labels (e.g. "Amaravati / Vijayawada" -> "Vijayawada")
 * and parenthetical hints for reliable lookups and Maps queries.
 */
export function cleanCityName(raw: string): string {
  const firstSegment = (raw || '').split('/')[0].trim();
  return firstSegment.replace(/\s+/g, ' ');
}

function normalizeLookupKey(raw: string): string {
  const base = cleanCityName(raw)
    .toLowerCase()
    .replace(/,\s*india$/i, '')
    .trim();
  if (CITY_ALIASES[base]) return CITY_ALIASES[base];
  const noParens = base.replace(/\s*\([^)]*\)/g, '').trim();
  if (CITY_ALIASES[noParens]) return CITY_ALIASES[noParens];
  return noParens || base;
}

export function findCityEntry(cityName: string): CityCoord | null {
  if (!cityName) return null;
  const rawParts = cityName.split('/').map((p) => p.trim()).filter(Boolean);
  for (const part of rawParts) {
    const key = normalizeLookupKey(part);
    if (CITY_COORDINATES[key]) return CITY_COORDINATES[key];
  }
  const primaryKey = normalizeLookupKey(cityName);
  if (CITY_COORDINATES[primaryKey]) return CITY_COORDINATES[primaryKey];

  // Fallback substring match favoring longest key match to avoid false positives
  let bestKey: string | null = null;
  for (const k of Object.keys(CITY_COORDINATES)) {
    if (k.length < 3) continue;
    if (primaryKey.includes(k) || k.includes(primaryKey)) {
      if (!bestKey || k.length > bestKey.length) {
        bestKey = k;
      }
    }
  }
  return bestKey ? CITY_COORDINATES[bestKey] : null;
}

export function hasCityCoords(cityName: string): boolean {
  return findCityEntry(cityName) !== null;
}

export function getCityCoords(cityName: string): { lat: number; lng: number } {
  const entry = findCityEntry(cityName);
  return entry ? { lat: entry.lat, lng: entry.lng } : INDIA_CENTER;
}

export function haversineKm(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number }
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h =
    sinLat * sinLat +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinLng * sinLng;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}

export function interpolateLatLng(
  start: { lat: number; lng: number },
  end: { lat: number; lng: number },
  progress: number
): { lat: number; lng: number } {
  const t = Math.max(0, Math.min(1, progress));
  return {
    lat: Number((start.lat + (end.lat - start.lat) * t).toFixed(5)),
    lng: Number((start.lng + (end.lng - start.lng) * t).toFixed(5)),
  };
}
