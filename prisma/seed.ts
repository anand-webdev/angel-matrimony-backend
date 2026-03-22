import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client';

// eslint-disable-next-line @typescript-eslint/no-require-imports
require('dotenv').config();
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { Pool } = require('pg');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

// ─── Helper ──────────────────────────────────────────────────────────────────
function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[()]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

// ─── Religions ───────────────────────────────────────────────────────────────
const RELIGIONS = [
  'Hindu', 'Christian', 'Muslim', 'Sikh', 'Buddhist', 'Jain', 'Parsi', 'Jewish', 'Other',
];

// ─── Denominations (Christian) ───────────────────────────────────────────────
const DENOMINATIONS = [
  'Born Again', 'Brethren', 'Church of South India', 'Evangelist', 'Jacobite',
  'Knanaya', 'Knanaya Catholic', 'Knanaya Jacobite', 'Latin Catholic', 'Malankara',
  'Marthoma', 'Pentecost', 'Roman Catholic', 'Syrian Catholic', 'Syrian Jacobite',
  'Syrian Orthodox', 'Syro Malabar', 'Church of North India', 'Only Jesus',
  'Unspecified', 'Do Not Wish to Specify', 'Others',
];

// ─── Languages ───────────────────────────────────────────────────────────────
const LANGUAGES = [
  // 22 Scheduled Languages
  'Assamese', 'Bengali', 'Bodo', 'Dogri', 'Gujarati', 'Hindi', 'Kannada',
  'Kashmiri', 'Konkani', 'Maithili', 'Malayalam', 'Manipuri', 'Marathi',
  'Nepali', 'Odia', 'Punjabi', 'Sanskrit', 'Santali', 'Sindhi', 'Tamil',
  'Telugu', 'Urdu',
  // Other widely spoken
  'Awadhi', 'Bhojpuri', 'Chhattisgarhi', 'Haryanvi', 'Rajasthani', 'Tulu',
  'Kodava', 'Badaga', 'Beary', 'Lambadi', 'Sourashtra', 'Bhili', 'Gondi',
  'Kurukh', 'Mundari', 'Khasi', 'Mizo', 'Irula', 'Toda', 'Kota', 'Others',
];

// ─── Nakshatras (27 Stars) ───────────────────────────────────────────────────
const NAKSHATRAS = [
  'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra',
  'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni',
  'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha',
  'Moola', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta',
  'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati',
];

// ─── Rasis (12 Zodiac Signs) ─────────────────────────────────────────────────
const RASIS = [
  'Mesha (Aries)', 'Vrishabha (Taurus)', 'Mithuna (Gemini)', 'Karka (Cancer)',
  'Simha (Leo)', 'Kanya (Virgo)', 'Tula (Libra)', 'Vrischika (Scorpio)',
  'Dhanu (Sagittarius)', 'Makara (Capricorn)', 'Kumbha (Aquarius)', 'Meena (Pisces)',
];

// ─── Castes ─────────────────────────────────────────────────────────────────
const CASTES = [
  'Adi Dravidar',
  'Chettiar / Chettiyar',
  'Thevar / Mukkulathor',
  'Paravar / Bharathar / Fernando',
  'Gounder',
  'Kamma',
  'Kapu',
  'Madiga',
  'Mahar',
  'Mala',
  'Mangalorean',
  'Mudaliar / Mudaliyar',
  'Mukkuvar',
  'Nadar',
  'Naidu',
  'Oraon / Kurukh',
  'Padmashali / Padmasali',
  'Pallar / Devendrakula Vellalar',
  'Parkavakulam / Udayar',
  'Pillai',
  'Pulayar / Cheramar / Cherumar',
  'Rajaka / Vannar',
  'Reddy',
  'Sambavar',
  'SC',
  'Setti Balija',
  'ST',
  'Vaniya Chettiar',
  'Vanniya Kula Kshatriyar',
  'Vellalar',
  'Vishwakarma',
  'Yadav / Yadavar',
  'Others',
  "Don't know caste",
  "Don't wish to specify",
];

// ─── Countries ───────────────────────────────────────────────────────────────
const COUNTRIES: { name: string; code: string }[] = [
  { name: 'India', code: 'IN' },
  { name: 'United States', code: 'US' },
  { name: 'United Kingdom', code: 'GB' },
  { name: 'Canada', code: 'CA' },
  { name: 'Australia', code: 'AU' },
  { name: 'United Arab Emirates', code: 'AE' },
  { name: 'Singapore', code: 'SG' },
  { name: 'Malaysia', code: 'MY' },
  { name: 'Saudi Arabia', code: 'SA' },
  { name: 'Qatar', code: 'QA' },
  { name: 'Kuwait', code: 'KW' },
  { name: 'Bahrain', code: 'BH' },
  { name: 'Oman', code: 'OM' },
  { name: 'Germany', code: 'DE' },
  { name: 'New Zealand', code: 'NZ' },
];

// ─── Indian States & Cities ──────────────────────────────────────────────────
const INDIAN_STATES: { name: string; cities: string[] }[] = [
  { name: 'Andhra Pradesh', cities: ['Visakhapatnam', 'Vijayawada', 'Guntur', 'Tirupati', 'Nellore', 'Kakinada'] },
  { name: 'Arunachal Pradesh', cities: ['Itanagar'] },
  { name: 'Assam', cities: ['Guwahati', 'Silchar', 'Dibrugarh'] },
  { name: 'Bihar', cities: ['Patna', 'Gaya', 'Muzaffarpur', 'Bhagalpur'] },
  { name: 'Chhattisgarh', cities: ['Raipur', 'Bhilai', 'Bilaspur', 'Korba'] },
  { name: 'Goa', cities: ['Panaji', 'Margao', 'Vasco da Gama'] },
  { name: 'Gujarat', cities: ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Gandhinagar'] },
  { name: 'Haryana', cities: ['Gurugram', 'Faridabad', 'Karnal', 'Panipat', 'Ambala'] },
  { name: 'Himachal Pradesh', cities: ['Shimla', 'Dharamshala', 'Manali'] },
  { name: 'Jharkhand', cities: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro'] },
  { name: 'Karnataka', cities: ['Bengaluru', 'Mysuru', 'Mangaluru', 'Hubli', 'Belgaum'] },
  { name: 'Kerala', cities: ['Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Kollam', 'Palakkad', 'Kannur', 'Alappuzha', 'Kottayam'] },
  { name: 'Madhya Pradesh', cities: ['Bhopal', 'Indore', 'Jabalpur', 'Gwalior', 'Ujjain'] },
  { name: 'Maharashtra', cities: ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Thane', 'Aurangabad'] },
  { name: 'Manipur', cities: ['Imphal'] },
  { name: 'Meghalaya', cities: ['Shillong'] },
  { name: 'Mizoram', cities: ['Aizawl'] },
  { name: 'Nagaland', cities: ['Kohima', 'Dimapur'] },
  { name: 'Odisha', cities: ['Bhubaneswar', 'Cuttack', 'Rourkela'] },
  { name: 'Punjab', cities: ['Chandigarh', 'Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala'] },
  { name: 'Rajasthan', cities: ['Jaipur', 'Jodhpur', 'Udaipur', 'Ajmer', 'Kota'] },
  { name: 'Sikkim', cities: ['Gangtok'] },
  { name: 'Tamil Nadu', cities: ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli', 'Erode'] },
  { name: 'Telangana', cities: ['Hyderabad', 'Warangal', 'Karimnagar', 'Nizamabad'] },
  { name: 'Tripura', cities: ['Agartala'] },
  { name: 'Uttar Pradesh', cities: ['Lucknow', 'Kanpur', 'Agra', 'Varanasi', 'Prayagraj', 'Noida', 'Ghaziabad', 'Meerut'] },
  { name: 'Uttarakhand', cities: ['Dehradun', 'Haridwar', 'Rishikesh'] },
  { name: 'West Bengal', cities: ['Kolkata', 'Howrah', 'Siliguri', 'Durgapur', 'Asansol'] },
  // Union Territories
  { name: 'Delhi', cities: ['New Delhi'] },
  { name: 'Chandigarh', cities: ['Chandigarh'] },
  { name: 'Puducherry', cities: ['Puducherry'] },
  { name: 'Jammu and Kashmir', cities: ['Srinagar', 'Jammu'] },
  { name: 'Ladakh', cities: ['Leh'] },
  { name: 'Andaman and Nicobar Islands', cities: ['Port Blair'] },
  { name: 'Dadra and Nagar Haveli and Daman and Diu', cities: ['Silvassa', 'Daman'] },
  { name: 'Lakshadweep', cities: ['Kavaratti'] },
];

// ─── Main seed function ──────────────────────────────────────────────────────
async function main() {
  console.log('Seeding lookup tables...');

  // 1. Religions
  for (const name of RELIGIONS) {
    await prisma.religion.upsert({
      where: { slug: slugify(name) },
      update: { name },
      create: { name, slug: slugify(name) },
    });
  }
  console.log(`  ✓ ${RELIGIONS.length} religions`);

  // 2. Denominations (linked to Christian)
  const christian = await prisma.religion.findUnique({ where: { slug: 'christian' } });
  if (christian) {
    for (const name of DENOMINATIONS) {
      await prisma.denomination.upsert({
        where: { slug: slugify(name) },
        update: { name },
        create: { name, slug: slugify(name), religionId: christian.id },
      });
    }
    console.log(`  ✓ ${DENOMINATIONS.length} denominations`);
  }

  // 3. Castes (linked to Hindu as primary religion)
  const hindu = await prisma.religion.findUnique({ where: { slug: 'hindu' } });
  if (hindu) {
    for (const name of CASTES) {
      const slug = slugify(name);
      await prisma.caste.upsert({
        where: { slug },
        update: { name },
        create: { name, slug, religionId: hindu.id },
      });
    }
    console.log(`  ✓ ${CASTES.length} castes`);
  }

  // 4. Languages
  for (const name of LANGUAGES) {
    await prisma.language.upsert({
      where: { slug: slugify(name) },
      update: { name },
      create: { name, slug: slugify(name) },
    });
  }
  console.log(`  ✓ ${LANGUAGES.length} languages`);

  // 4. Nakshatras
  for (const name of NAKSHATRAS) {
    await prisma.nakshatra.upsert({
      where: { slug: slugify(name) },
      update: { name },
      create: { name, slug: slugify(name) },
    });
  }
  console.log(`  ✓ ${NAKSHATRAS.length} nakshatras`);

  // 5. Rasis
  for (const name of RASIS) {
    await prisma.rasi.upsert({
      where: { slug: slugify(name) },
      update: { name },
      create: { name, slug: slugify(name) },
    });
  }
  console.log(`  ✓ ${RASIS.length} rasis`);

  // 6. Countries
  for (const c of COUNTRIES) {
    await prisma.country.upsert({
      where: { slug: slugify(c.name) },
      update: { name: c.name, code: c.code },
      create: { name: c.name, slug: slugify(c.name), code: c.code },
    });
  }
  console.log(`  ✓ ${COUNTRIES.length} countries`);

  // 7. Indian States & Cities
  const india = await prisma.country.findUnique({ where: { slug: 'india' } });
  if (india) {
    let stateCount = 0;
    let cityCount = 0;
    for (const s of INDIAN_STATES) {
      const stateSlug = `${slugify(s.name)}-${india.code.toLowerCase()}`;
      const state = await prisma.state.upsert({
        where: { slug: stateSlug },
        update: { name: s.name },
        create: { name: s.name, slug: stateSlug, countryId: india.id },
      });
      stateCount++;

      for (const cityName of s.cities) {
        const citySlug = `${slugify(cityName)}-${slugify(s.name)}-${india.code.toLowerCase()}`;
        await prisma.city.upsert({
          where: { slug: citySlug },
          update: { name: cityName },
          create: { name: cityName, slug: citySlug, stateId: state.id },
        });
        cityCount++;
      }
    }
    console.log(`  ✓ ${stateCount} states, ${cityCount} cities`);
  }

  console.log('Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
