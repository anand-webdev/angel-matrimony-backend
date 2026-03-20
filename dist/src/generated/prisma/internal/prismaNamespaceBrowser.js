"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NullsOrder = exports.QueryMode = exports.SortOrder = exports.PreferenceScalarFieldEnum = exports.ProfileScalarFieldEnum = exports.UserScalarFieldEnum = exports.TransactionIsolationLevel = exports.ModelName = exports.AnyNull = exports.JsonNull = exports.DbNull = exports.NullTypes = exports.Decimal = void 0;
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
    User: 'User',
    Profile: 'Profile',
    Preference: 'Preference'
};
exports.TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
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
    age: 'age',
    gender: 'gender',
    religion: 'religion',
    denomination: 'denomination',
    caste: 'caste',
    motherTongue: 'motherTongue',
    education: 'education',
    occupation: 'occupation',
    annualIncome: 'annualIncome',
    city: 'city',
    state: 'state',
    country: 'country',
    bio: 'bio',
    photos: 'photos',
    primaryPhoto: 'primaryPhoto',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.PreferenceScalarFieldEnum = {
    id: 'id',
    profileId: 'profileId',
    minAge: 'minAge',
    maxAge: 'maxAge',
    preferredCity: 'preferredCity',
    preferredState: 'preferredState',
    preferredCountry: 'preferredCountry',
    religion: 'religion',
    subCaste: 'subCaste',
    education: 'education',
    profession: 'profession',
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