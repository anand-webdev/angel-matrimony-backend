export declare const Gender: {
    readonly MALE: "MALE";
    readonly FEMALE: "FEMALE";
};
export type Gender = (typeof Gender)[keyof typeof Gender];
export declare const MaritalStatus: {
    readonly NEVER_MARRIED: "NEVER_MARRIED";
    readonly DIVORCED: "DIVORCED";
    readonly WIDOWED: "WIDOWED";
    readonly AWAITING_DIVORCE: "AWAITING_DIVORCE";
};
export type MaritalStatus = (typeof MaritalStatus)[keyof typeof MaritalStatus];
export declare const ProfileCreatedFor: {
    readonly SELF: "SELF";
    readonly SON: "SON";
    readonly DAUGHTER: "DAUGHTER";
    readonly SIBLING: "SIBLING";
    readonly FRIEND: "FRIEND";
};
export type ProfileCreatedFor = (typeof ProfileCreatedFor)[keyof typeof ProfileCreatedFor];
export declare const BodyType: {
    readonly SLIM: "SLIM";
    readonly AVERAGE: "AVERAGE";
    readonly ATHLETIC: "ATHLETIC";
    readonly HEAVY: "HEAVY";
};
export type BodyType = (typeof BodyType)[keyof typeof BodyType];
export declare const Complexion: {
    readonly VERY_FAIR: "VERY_FAIR";
    readonly FAIR: "FAIR";
    readonly WHEATISH: "WHEATISH";
    readonly DARK: "DARK";
};
export type Complexion = (typeof Complexion)[keyof typeof Complexion];
export declare const Diet: {
    readonly VEGETARIAN: "VEGETARIAN";
    readonly NON_VEGETARIAN: "NON_VEGETARIAN";
    readonly EGGETARIAN: "EGGETARIAN";
};
export type Diet = (typeof Diet)[keyof typeof Diet];
export declare const SmokingHabit: {
    readonly YES: "YES";
    readonly NO: "NO";
    readonly OCCASIONALLY: "OCCASIONALLY";
};
export type SmokingHabit = (typeof SmokingHabit)[keyof typeof SmokingHabit];
export declare const DrinkingHabit: {
    readonly YES: "YES";
    readonly NO: "NO";
    readonly OCCASIONALLY: "OCCASIONALLY";
};
export type DrinkingHabit = (typeof DrinkingHabit)[keyof typeof DrinkingHabit];
export declare const FamilyType: {
    readonly JOINT: "JOINT";
    readonly NUCLEAR: "NUCLEAR";
};
export type FamilyType = (typeof FamilyType)[keyof typeof FamilyType];
export declare const FamilyStatus: {
    readonly MIDDLE_CLASS: "MIDDLE_CLASS";
    readonly UPPER_MIDDLE_CLASS: "UPPER_MIDDLE_CLASS";
    readonly RICH: "RICH";
};
export type FamilyStatus = (typeof FamilyStatus)[keyof typeof FamilyStatus];
export declare const FamilyValues: {
    readonly TRADITIONAL: "TRADITIONAL";
    readonly MODERATE: "MODERATE";
    readonly LIBERAL: "LIBERAL";
};
export type FamilyValues = (typeof FamilyValues)[keyof typeof FamilyValues];
export declare const EmploymentType: {
    readonly PRIVATE: "PRIVATE";
    readonly GOVERNMENT: "GOVERNMENT";
    readonly BUSINESS: "BUSINESS";
    readonly SELF_EMPLOYED: "SELF_EMPLOYED";
    readonly NOT_WORKING: "NOT_WORKING";
};
export type EmploymentType = (typeof EmploymentType)[keyof typeof EmploymentType];
