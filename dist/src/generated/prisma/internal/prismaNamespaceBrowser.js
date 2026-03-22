"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NullsOrder = exports.QueryMode = exports.SortOrder = exports.PreferenceScalarFieldEnum = exports.ProfileLanguageScalarFieldEnum = exports.ProfileScalarFieldEnum = exports.UserScalarFieldEnum = exports.RasiScalarFieldEnum = exports.NakshatraScalarFieldEnum = exports.CityScalarFieldEnum = exports.StateScalarFieldEnum = exports.CountryScalarFieldEnum = exports.CasteScalarFieldEnum = exports.LanguageScalarFieldEnum = exports.DenominationScalarFieldEnum = exports.ReligionScalarFieldEnum = exports.TransactionIsolationLevel = exports.ModelName = exports.AnyNull = exports.JsonNull = exports.DbNull = exports.NullTypes = exports.Decimal = void 0;
const runtime = require("@prisma/client/runtime/index-browser");
exports.Decimal = runtime.Decimal;
exports.NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
exports.DbNull = runtime.DbNull;
exports.JsonNull = runtime.JsonNull;
exports.AnyNull = runtime.AnyNull;
exports.ModelName = {
    Religion: 'Religion',
    Denomination: 'Denomination',
    Language: 'Language',
    Caste: 'Caste',
    Country: 'Country',
    State: 'State',
    City: 'City',
    Nakshatra: 'Nakshatra',
    Rasi: 'Rasi',
    User: 'User',
    Profile: 'Profile',
    ProfileLanguage: 'ProfileLanguage',
    Preference: 'Preference'
};
exports.TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
exports.ReligionScalarFieldEnum = {
    id: 'id',
    name: 'name',
    slug: 'slug'
};
exports.DenominationScalarFieldEnum = {
    id: 'id',
    name: 'name',
    slug: 'slug',
    religionId: 'religionId'
};
exports.LanguageScalarFieldEnum = {
    id: 'id',
    name: 'name',
    slug: 'slug'
};
exports.CasteScalarFieldEnum = {
    id: 'id',
    name: 'name',
    slug: 'slug',
    religionId: 'religionId'
};
exports.CountryScalarFieldEnum = {
    id: 'id',
    name: 'name',
    slug: 'slug',
    code: 'code'
};
exports.StateScalarFieldEnum = {
    id: 'id',
    name: 'name',
    slug: 'slug',
    countryId: 'countryId'
};
exports.CityScalarFieldEnum = {
    id: 'id',
    name: 'name',
    slug: 'slug',
    stateId: 'stateId'
};
exports.NakshatraScalarFieldEnum = {
    id: 'id',
    name: 'name',
    slug: 'slug'
};
exports.RasiScalarFieldEnum = {
    id: 'id',
    name: 'name',
    slug: 'slug'
};
exports.UserScalarFieldEnum = {
    id: 'id',
    email: 'email',
    password: 'password',
    name: 'name',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.ProfileScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    profileCreatedFor: 'profileCreatedFor',
    firstName: 'firstName',
    lastName: 'lastName',
    gender: 'gender',
    dateOfBirth: 'dateOfBirth',
    maritalStatus: 'maritalStatus',
    numberOfChildren: 'numberOfChildren',
    childrenLivingWithYou: 'childrenLivingWithYou',
    religionId: 'religionId',
    casteId: 'casteId',
    communityName: 'communityName',
    gothram: 'gothram',
    denominationId: 'denominationId',
    sect: 'sect',
    motherTongueId: 'motherTongueId',
    communityPreference: 'communityPreference',
    timeOfBirth: 'timeOfBirth',
    placeOfBirth: 'placeOfBirth',
    rasiId: 'rasiId',
    nakshatraId: 'nakshatraId',
    lagna: 'lagna',
    dasaBhukti: 'dasaBhukti',
    horoscopeChart: 'horoscopeChart',
    chevvaiDosham: 'chevvaiDosham',
    starCompatibility: 'starCompatibility',
    education: 'education',
    degree: 'degree',
    fieldOfStudy: 'fieldOfStudy',
    collegeUniversity: 'collegeUniversity',
    occupation: 'occupation',
    jobTitle: 'jobTitle',
    companyName: 'companyName',
    industry: 'industry',
    employmentType: 'employmentType',
    annualIncome: 'annualIncome',
    workLocation: 'workLocation',
    familyType: 'familyType',
    familyStatus: 'familyStatus',
    familyValues: 'familyValues',
    fatherName: 'fatherName',
    fatherOccupation: 'fatherOccupation',
    motherName: 'motherName',
    motherOccupation: 'motherOccupation',
    numberOfBrothers: 'numberOfBrothers',
    numberOfSisters: 'numberOfSisters',
    marriedSiblings: 'marriedSiblings',
    nativePlace: 'nativePlace',
    familyBackground: 'familyBackground',
    familyLocation: 'familyLocation',
    aboutFamily: 'aboutFamily',
    ancestralOrigin: 'ancestralOrigin',
    height: 'height',
    weight: 'weight',
    bodyType: 'bodyType',
    complexion: 'complexion',
    bloodGroup: 'bloodGroup',
    physicalDisability: 'physicalDisability',
    physicalDisabilityDetails: 'physicalDisabilityDetails',
    diet: 'diet',
    smoking: 'smoking',
    drinking: 'drinking',
    fitnessLevel: 'fitnessLevel',
    hobbiesAndInterests: 'hobbiesAndInterests',
    hobbies: 'hobbies',
    interests: 'interests',
    favouriteMusic: 'favouriteMusic',
    favouriteSports: 'favouriteSports',
    favouriteReads: 'favouriteReads',
    favouriteMovies: 'favouriteMovies',
    favouriteCuisine: 'favouriteCuisine',
    countryId: 'countryId',
    stateId: 'stateId',
    cityId: 'cityId',
    currentAddress: 'currentAddress',
    citizenship: 'citizenship',
    residencyStatus: 'residencyStatus',
    bio: 'bio',
    photos: 'photos',
    primaryPhoto: 'primaryPhoto',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.ProfileLanguageScalarFieldEnum = {
    profileId: 'profileId',
    languageId: 'languageId'
};
exports.PreferenceScalarFieldEnum = {
    id: 'id',
    profileId: 'profileId',
    preferredGender: 'preferredGender',
    minAge: 'minAge',
    maxAge: 'maxAge',
    minHeight: 'minHeight',
    maxHeight: 'maxHeight',
    physicalStatus: 'physicalStatus',
    annualIncome: 'annualIncome',
    education: 'education',
    occupation: 'occupation',
    maritalStatuses: 'maritalStatuses',
    eatingHabits: 'eatingHabits',
    drinkingHabits: 'drinkingHabits',
    smokingHabits: 'smokingHabits',
    employmentTypes: 'employmentTypes',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
exports.QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
exports.NullsOrder = {
    first: 'first',
    last: 'last'
};
//# sourceMappingURL=prismaNamespaceBrowser.js.map