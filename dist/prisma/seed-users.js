"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const adapter_pg_1 = require("@prisma/adapter-pg");
const client_1 = require("../src/generated/prisma/client");
const faker_1 = require("@faker-js/faker");
const bcrypt = require("bcryptjs");
require('dotenv').config();
const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new adapter_pg_1.PrismaPg(pool);
const prisma = new client_1.PrismaClient({ adapter });
function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}
function pickN(arr, min, max) {
    const n = faker_1.faker.number.int({ min, max: Math.min(max, arr.length) });
    const shuffled = [...arr].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, n);
}
function pickEnum(values) {
    return values[Math.floor(Math.random() * values.length)];
}
function dateOfBirthInRange(minAge, maxAge) {
    const now = new Date();
    const from = new Date(now.getFullYear() - maxAge, now.getMonth(), now.getDate());
    const to = new Date(now.getFullYear() - minAge, now.getMonth(), now.getDate());
    return faker_1.faker.date.between({ from, to });
}
const MALE_FIRST_NAMES = [
    'Arun', 'Balaji', 'Chandran', 'Dinesh', 'Elango', 'Ganesh', 'Hari', 'Iniyan',
    'Jayakumar', 'Karthik', 'Lakshman', 'Murugan', 'Naveen', 'Prabhu', 'Rajan',
    'Senthil', 'Thirumal', 'Udhay', 'Vignesh', 'Yuvaraj', 'Surya', 'Manoj',
    'Ashok', 'Bharath', 'Deepak', 'Gopal', 'Harish', 'Jeeva', 'Kumar', 'Mohan',
    'Nishanth', 'Praveen', 'Ramesh', 'Sathish', 'Tamil', 'Varun', 'Vijay',
    'Anand', 'Bala', 'Durai', 'Guru', 'Ilango', 'Kathir', 'Mani', 'Pandian',
    'Raja', 'Saravanan', 'Thiru', 'Venkat', 'Aravind', 'Pradeep',
];
const FEMALE_FIRST_NAMES = [
    'Aarthi', 'Bhuvana', 'Chithra', 'Divya', 'Ezhilarasi', 'Gayathri', 'Hema',
    'Indira', 'Jaya', 'Kavitha', 'Lakshmi', 'Meena', 'Nithya', 'Oviya', 'Priya',
    'Ranjani', 'Sridevi', 'Tamilselvi', 'Uma', 'Vanitha', 'Yamuna', 'Padma',
    'Anusha', 'Brindha', 'Deepika', 'Geetha', 'Hemalatha', 'Janani', 'Kala',
    'Malathi', 'Nirmala', 'Pooja', 'Radha', 'Saranya', 'Thenmozhi', 'Vasuki',
    'Anitha', 'Devi', 'Gomathi', 'Ilavarasi', 'Kalpana', 'Mythili', 'Pavithra',
    'Revathi', 'Sangeetha', 'Usha', 'Vidhya', 'Abinaya', 'Dharani', 'Kiruthika',
];
const LAST_NAMES = [
    'Nadar', 'Pillai', 'Mudaliar', 'Gounder', 'Thevar', 'Chettiar', 'Naidu',
    'Reddy', 'Yadav', 'Vellalar', 'Rajendran', 'Shanmugam', 'Krishnan',
    'Subramanian', 'Sundaram', 'Natarajan', 'Palani', 'Selvam', 'Velan',
    'Arumugam', 'Balan', 'Chellan', 'Dasan', 'Eswaran', 'Ganesan', 'Haridoss',
    'Iyer', 'Jayaraman', 'Kannan', 'Loganathan',
];
const EDUCATIONS = [
    'B.E. / B.Tech', 'M.E. / M.Tech', 'B.Sc.', 'M.Sc.', 'B.Com', 'M.Com',
    'BBA', 'MBA', 'BCA', 'MCA', 'MBBS', 'B.Pharm', 'B.Ed', 'LLB', 'CA',
    'Diploma', 'Ph.D', 'B.A.', 'M.A.', 'B.Arch',
];
const DEGREES = [
    'Computer Science', 'Mechanical Engineering', 'Electrical Engineering',
    'Civil Engineering', 'Electronics & Communication', 'Information Technology',
    'Commerce', 'Business Administration', 'Medicine', 'Pharmacy', 'Law',
    'Education', 'Arts', 'Architecture', 'Biotechnology',
];
const OCCUPATIONS = [
    'Software Engineer', 'Doctor', 'Teacher', 'Bank Manager', 'Government Officer',
    'Business Owner', 'Chartered Accountant', 'Lawyer', 'Architect', 'Pharmacist',
    'Nurse', 'Civil Engineer', 'Mechanical Engineer', 'Professor', 'Police Officer',
    'Railway Employee', 'Data Analyst', 'Marketing Manager', 'HR Manager',
    'Graphic Designer', 'Content Writer', 'Project Manager',
];
const JOB_TITLES = [
    'Senior Engineer', 'Team Lead', 'Manager', 'Associate', 'Analyst',
    'Consultant', 'Executive', 'Director', 'Specialist', 'Officer',
];
const COMPANIES = [
    'TCS', 'Infosys', 'Wipro', 'HCL Technologies', 'Tech Mahindra', 'L&T',
    'Cognizant', 'Accenture', 'IBM India', 'Reliance Industries',
    'State Bank of India', 'HDFC Bank', 'Apollo Hospitals', 'Byju\'s',
    'Zoho', 'Freshworks', 'Flipkart', 'Amazon India', 'Google India',
];
const INDUSTRIES = [
    'Information Technology', 'Banking & Finance', 'Healthcare', 'Education',
    'Manufacturing', 'Automobile', 'Retail', 'Government', 'Construction',
    'Telecommunications', 'Media', 'Consulting',
];
const INCOME_RANGES = [
    '2-4 Lakh', '4-6 Lakh', '6-8 Lakh', '8-10 Lakh', '10-15 Lakh',
    '15-20 Lakh', '20-30 Lakh', '30-50 Lakh', '50 Lakh+',
];
const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const HOBBIES = [
    'Reading', 'Cooking', 'Travelling', 'Music', 'Dancing', 'Painting',
    'Photography', 'Gardening', 'Yoga', 'Swimming', 'Cricket', 'Badminton',
    'Cycling', 'Writing', 'Meditation', 'Watching movies',
];
const MUSIC_GENRES = ['Tamil film songs', 'Carnatic', 'Devotional', 'Western pop', 'Classical'];
const SPORTS = ['Cricket', 'Badminton', 'Kabaddi', 'Football', 'Tennis', 'Volleyball'];
const CUISINES = ['South Indian', 'North Indian', 'Chinese', 'Italian', 'Continental', 'Street food'];
const GOTHRAMS = [
    'Bharadwaj', 'Kashyap', 'Vasishta', 'Vishwamitra', 'Gautam',
    'Agastya', 'Atri', 'Jamadagni', 'Angiras', 'Kaundinya',
];
const LAGNAS = [
    'Mesha', 'Vrishabha', 'Mithuna', 'Karka', 'Simha', 'Kanya',
    'Tula', 'Vrischika', 'Dhanu', 'Makara', 'Kumbha', 'Meena',
];
const BIO_TEMPLATES = [
    (name, occ) => `Hi, I am ${name}. I am a ${occ} by profession. I come from a traditional yet modern family. Looking for a life partner who values honesty and family.`,
    (name, occ) => `My name is ${name}, and I work as a ${occ}. I enjoy spending time with family and believe in maintaining a balance between tradition and modernity.`,
    (name, occ) => `I am ${name}, a dedicated ${occ}. I am family-oriented and looking for someone who shares similar values and interests.`,
    (name, occ) => `Hello! I'm ${name}. I'm a ${occ} who believes in simple living and high thinking. I value honesty, commitment, and mutual respect in a relationship.`,
    (name, occ) => `I'm ${name}. Working as a ${occ}, I enjoy a healthy work-life balance. I am seeking a caring and understanding partner to share life's journey.`,
];
async function main() {
    console.log('Loading lookup data...');
    const [religions, denominations, castes, languages, nakshatras, rasis, countries] = await Promise.all([
        prisma.religion.findMany(),
        prisma.denomination.findMany(),
        prisma.caste.findMany(),
        prisma.language.findMany(),
        prisma.nakshatra.findMany(),
        prisma.rasi.findMany(),
        prisma.country.findMany(),
    ]);
    if (!religions.length || !languages.length) {
        console.error('No lookup data found. Run `npx ts-node prisma/seed.ts` first.');
        process.exit(1);
    }
    const india = countries.find((c) => c.code === 'IN');
    const states = india
        ? await prisma.state.findMany({ where: { countryId: india.id } })
        : [];
    const cities = states.length
        ? await prisma.city.findMany({ where: { stateId: { in: states.map((s) => s.id) } } })
        : [];
    const citiesByState = new Map();
    for (const city of cities) {
        const arr = citiesByState.get(city.stateId) ?? [];
        arr.push(city);
        citiesByState.set(city.stateId, arr);
    }
    const tamil = languages.find((l) => l.slug === 'tamil');
    const hindu = religions.find((r) => r.slug === 'hindu');
    const christian = religions.find((r) => r.slug === 'christian');
    const tamilNaduStates = states.filter((s) => s.slug.includes('tamil-nadu'));
    console.log(`  Loaded: ${religions.length} religions, ${castes.length} castes, ${languages.length} languages, ${states.length} states, ${cities.length} cities`);
    console.log('');
    console.log('Creating 100 users with profiles and preferences...');
    const hashedPassword = await bcrypt.hash('Password@123', 10);
    const GENDERS = ['MALE', 'FEMALE'];
    const MARITAL_STATUSES = ['NEVER_MARRIED', 'DIVORCED', 'WIDOWED', 'AWAITING_DIVORCE'];
    const BODY_TYPES = ['SLIM', 'AVERAGE', 'ATHLETIC', 'HEAVY'];
    const COMPLEXIONS = ['VERY_FAIR', 'FAIR', 'WHEATISH', 'DARK'];
    const DIETS = ['VEGETARIAN', 'NON_VEGETARIAN', 'EGGETARIAN'];
    const SMOKING_HABITS = ['YES', 'NO', 'OCCASIONALLY'];
    const DRINKING_HABITS = ['YES', 'NO', 'OCCASIONALLY'];
    const FAMILY_TYPES = ['JOINT', 'NUCLEAR'];
    const FAMILY_STATUSES = ['MIDDLE_CLASS', 'UPPER_MIDDLE_CLASS', 'RICH'];
    const FAMILY_VALUES_LIST = ['TRADITIONAL', 'MODERATE', 'LIBERAL'];
    const EMPLOYMENT_TYPES = ['PRIVATE', 'GOVERNMENT', 'BUSINESS', 'SELF_EMPLOYED', 'NOT_WORKING'];
    const PROFILE_CREATED_FOR = ['SELF', 'SON', 'DAUGHTER', 'SIBLING', 'FRIEND'];
    for (let i = 0; i < 100; i++) {
        const gender = pickEnum(GENDERS);
        const firstName = gender === 'MALE' ? pick(MALE_FIRST_NAMES) : pick(FEMALE_FIRST_NAMES);
        const lastName = pick(LAST_NAMES);
        const fullName = `${firstName} ${lastName}`;
        const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${faker_1.faker.number.int({ min: 1, max: 999 })}@example.com`;
        const dob = dateOfBirthInRange(20, 40);
        const maritalStatus = pickEnum(MARITAL_STATUSES);
        const isMarried = maritalStatus !== 'NEVER_MARRIED';
        const state = Math.random() < 0.6 && tamilNaduStates.length
            ? pick(tamilNaduStates)
            : states.length ? pick(states) : null;
        const stateCities = state ? (citiesByState.get(state.id) ?? []) : [];
        const city = stateCities.length ? pick(stateCities) : null;
        const religion = Math.random() < 0.6 && hindu
            ? hindu
            : Math.random() < 0.7 && christian
                ? christian
                : pick(religions);
        const religionCastes = castes.filter((c) => c.religionId === religion.id);
        const caste = religionCastes.length ? pick(religionCastes) : null;
        const denomination = religion.id === christian?.id && denominations.length
            ? pick(denominations)
            : null;
        const motherTongue = Math.random() < 0.7 && tamil
            ? tamil
            : pick(languages);
        const knownLangs = pickN(languages, 1, 3).filter((l) => l.id !== motherTongue.id);
        const nakshatra = pick(nakshatras);
        const rasi = pick(rasis);
        const height = faker_1.faker.number.int({ min: 150, max: 190 });
        const occupation = pick(OCCUPATIONS);
        const education = pick(EDUCATIONS);
        const degree = pick(DEGREES);
        const company = pick(COMPANIES);
        const industry = pick(INDUSTRIES);
        const income = pick(INCOME_RANGES);
        const jobTitle = pick(JOB_TITLES);
        const employmentType = pickEnum(EMPLOYMENT_TYPES);
        const bodyType = pickEnum(BODY_TYPES);
        const complexion = pickEnum(COMPLEXIONS);
        const diet = pickEnum(DIETS);
        const smoking = pickEnum(SMOKING_HABITS);
        const drinking = pickEnum(DRINKING_HABITS);
        const familyType = pickEnum(FAMILY_TYPES);
        const familyStatus = pickEnum(FAMILY_STATUSES);
        const familyValues = pickEnum(FAMILY_VALUES_LIST);
        const fatherName = `${pick(MALE_FIRST_NAMES)} ${lastName}`;
        const motherName = `${pick(FEMALE_FIRST_NAMES)} ${lastName}`;
        const numBrothers = faker_1.faker.number.int({ min: 0, max: 3 });
        const numSisters = faker_1.faker.number.int({ min: 0, max: 3 });
        const marriedSiblings = faker_1.faker.number.int({ min: 0, max: numBrothers + numSisters });
        const photoId1 = `user${i}-a`;
        const photoId2 = `user${i}-b`;
        const photos = [
            `https://i.pravatar.cc/500?u=${photoId1}`,
            `https://i.pravatar.cc/500?u=${photoId2}`,
        ];
        const bioFn = pick(BIO_TEMPLATES);
        const bio = bioFn(firstName, occupation);
        const selectedHobbies = pickN(HOBBIES, 2, 5);
        const gothram = Math.random() < 0.5 ? pick(GOTHRAMS) : null;
        const lagna = pick(LAGNAS);
        const timeOfBirth = `${faker_1.faker.number.int({ min: 1, max: 12 })}:${String(faker_1.faker.number.int({ min: 0, max: 59 })).padStart(2, '0')} ${Math.random() < 0.5 ? 'AM' : 'PM'}`;
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                name: fullName,
                profile: {
                    create: {
                        profileCreatedFor: pickEnum(PROFILE_CREATED_FOR),
                        firstName,
                        lastName,
                        gender,
                        dateOfBirth: dob,
                        maritalStatus,
                        numberOfChildren: isMarried ? faker_1.faker.number.int({ min: 0, max: 3 }) : null,
                        childrenLivingWithYou: isMarried ? Math.random() > 0.5 : null,
                        religionId: religion.id,
                        casteId: caste?.id ?? null,
                        denominationId: denomination?.id ?? null,
                        motherTongueId: motherTongue.id,
                        knownLanguages: knownLangs.length
                            ? { create: knownLangs.map((l) => ({ languageId: l.id })) }
                            : undefined,
                        communityName: caste?.name ?? null,
                        gothram,
                        timeOfBirth,
                        placeOfBirth: city?.name ?? state?.name ?? 'India',
                        rasiId: rasi.id,
                        nakshatraId: nakshatra.id,
                        lagna,
                        chevvaiDosham: Math.random() < 0.3,
                        education,
                        degree,
                        fieldOfStudy: degree,
                        occupation,
                        jobTitle,
                        companyName: company,
                        industry,
                        employmentType,
                        annualIncome: income,
                        workLocation: city?.name ?? 'Chennai',
                        familyType,
                        familyStatus,
                        familyValues,
                        fatherName,
                        fatherOccupation: pick(OCCUPATIONS),
                        motherName,
                        motherOccupation: Math.random() < 0.6 ? 'Homemaker' : pick(OCCUPATIONS),
                        numberOfBrothers: numBrothers,
                        numberOfSisters: numSisters,
                        marriedSiblings,
                        nativePlace: state?.name ?? 'Tamil Nadu',
                        aboutFamily: `We are a ${familyType.toLowerCase()} family from ${state?.name ?? 'Tamil Nadu'}. Father is a ${pick(OCCUPATIONS).toLowerCase()} and mother is a homemaker.`,
                        height,
                        weight: `${faker_1.faker.number.int({ min: 45, max: 95 })} kg`,
                        bodyType,
                        complexion,
                        bloodGroup: pick(BLOOD_GROUPS),
                        physicalDisability: false,
                        diet,
                        smoking,
                        drinking,
                        hobbiesAndInterests: selectedHobbies.join(', '),
                        hobbies: selectedHobbies.slice(0, 3).join(', '),
                        interests: selectedHobbies.slice(2).join(', '),
                        favouriteMusic: pick(MUSIC_GENRES),
                        favouriteSports: pick(SPORTS),
                        favouriteCuisine: pick(CUISINES),
                        countryId: india?.id ?? null,
                        stateId: state?.id ?? null,
                        cityId: city?.id ?? null,
                        citizenship: 'Indian',
                        bio,
                        photos,
                        primaryPhoto: photos[0],
                        preference: {
                            create: {
                                preferredGender: gender === 'MALE' ? 'FEMALE' : 'MALE',
                                minAge: 20,
                                maxAge: gender === 'MALE' ? 35 : 40,
                                minHeight: gender === 'MALE' ? 150 : 155,
                                maxHeight: gender === 'MALE' ? 175 : 185,
                                physicalStatus: 'Normal',
                                annualIncome: pick(INCOME_RANGES),
                                education: pick(EDUCATIONS),
                                occupation: pick(OCCUPATIONS),
                                maritalStatuses: pickN(MARITAL_STATUSES, 1, 2),
                                eatingHabits: pickN(DIETS, 1, 2),
                                drinkingHabits: ['NO', 'OCCASIONALLY'],
                                smokingHabits: ['NO'],
                                employmentTypes: pickN(EMPLOYMENT_TYPES, 1, 3),
                                religions: { connect: pickN(religions, 1, 2).map((r) => ({ id: r.id })) },
                                languages: { connect: pickN(languages, 1, 3).map((l) => ({ id: l.id })) },
                                castes: religionCastes.length
                                    ? { connect: pickN(religionCastes, 1, 3).map((c) => ({ id: c.id })) }
                                    : undefined,
                                nakshatras: { connect: pickN(nakshatras, 1, 4).map((n) => ({ id: n.id })) },
                                rasis: { connect: pickN(rasis, 1, 3).map((r) => ({ id: r.id })) },
                                countries: india ? { connect: [{ id: india.id }] } : undefined,
                                states: state ? { connect: pickN(states, 1, 3).map((s) => ({ id: s.id })) } : undefined,
                            },
                        },
                    },
                },
            },
        });
        const progress = `[${String(i + 1).padStart(3, ' ')}/100]`;
        console.log(`  ${progress} ${fullName} (${gender}, ${email})`);
    }
    console.log('');
    console.log('Seed complete! 100 users created with profiles and preferences.');
    console.log('Default password for all users: Password@123');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(() => prisma.$disconnect());
//# sourceMappingURL=seed-users.js.map