import { Gender, MaritalStatus, Diet, DrinkingHabit, SmokingHabit, EmploymentType } from '../../generated/prisma/client';
export declare class CreatePreferenceDto {
    preferredGender?: Gender;
    minAge: number;
    maxAge: number;
    minHeight?: number;
    maxHeight?: number;
    physicalStatus?: string;
    annualIncome?: string;
    education?: string;
    occupation?: string;
    maritalStatuses?: MaritalStatus[];
    eatingHabits?: Diet[];
    drinkingHabits?: DrinkingHabit[];
    smokingHabits?: SmokingHabit[];
    employmentTypes?: EmploymentType[];
    religionIds?: number[];
    denominationIds?: number[];
    languageIds?: number[];
    casteIds?: number[];
    nakshatraIds?: number[];
    rasiIds?: number[];
    countryIds?: number[];
    stateIds?: number[];
    cityIds?: number[];
}
export declare class UpdatePreferenceDto extends CreatePreferenceDto {
}
