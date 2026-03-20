import { Gender, Religion, ChristianDenomination, Language } from '../../generated/prisma/client';
export declare class UpsertProfileDto {
    age?: number;
    gender?: Gender;
    religion?: Religion;
    denomination?: ChristianDenomination;
    caste?: string;
    motherTongue?: Language;
    education?: string;
    occupation?: string;
    annualIncome?: string;
    city?: string;
    state?: string;
    country?: string;
    bio?: string;
}
