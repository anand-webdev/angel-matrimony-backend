import { PrismaService } from '../prisma/prisma.service';
import { CreatePreferenceDto, UpdatePreferenceDto } from './dto/preference.dto';
export declare class PreferencesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    private getProfileId;
    private extractIds;
    private buildConnect;
    private buildSet;
    create(userId: string, dto: CreatePreferenceDto): Promise<{
        castes: {
            id: number;
            name: string;
            slug: string;
            religionId: number;
        }[];
        denominations: {
            id: number;
            name: string;
            slug: string;
            religionId: number;
        }[];
        states: {
            id: number;
            name: string;
            slug: string;
            countryId: number;
        }[];
        religions: {
            id: number;
            name: string;
            slug: string;
        }[];
        languages: {
            id: number;
            name: string;
            slug: string;
        }[];
        nakshatras: {
            id: number;
            name: string;
            slug: string;
        }[];
        rasis: {
            id: number;
            name: string;
            slug: string;
        }[];
        countries: {
            id: number;
            name: string;
            slug: string;
            code: string;
        }[];
        cities: {
            id: number;
            name: string;
            slug: string;
            stateId: number;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        education: string | null;
        occupation: string | null;
        annualIncome: string | null;
        profileId: string;
        preferredGender: import("../generated/prisma/enums").Gender | null;
        minAge: number;
        maxAge: number;
        minHeight: number | null;
        maxHeight: number | null;
        physicalStatus: string | null;
        maritalStatuses: import("../generated/prisma/enums").MaritalStatus[];
        eatingHabits: import("../generated/prisma/enums").Diet[];
        drinkingHabits: import("../generated/prisma/enums").DrinkingHabit[];
        smokingHabits: import("../generated/prisma/enums").SmokingHabit[];
        employmentTypes: import("../generated/prisma/enums").EmploymentType[];
    }>;
    findByUser(userId: string): Promise<{
        castes: {
            id: number;
            name: string;
            slug: string;
            religionId: number;
        }[];
        denominations: {
            id: number;
            name: string;
            slug: string;
            religionId: number;
        }[];
        states: {
            id: number;
            name: string;
            slug: string;
            countryId: number;
        }[];
        religions: {
            id: number;
            name: string;
            slug: string;
        }[];
        languages: {
            id: number;
            name: string;
            slug: string;
        }[];
        nakshatras: {
            id: number;
            name: string;
            slug: string;
        }[];
        rasis: {
            id: number;
            name: string;
            slug: string;
        }[];
        countries: {
            id: number;
            name: string;
            slug: string;
            code: string;
        }[];
        cities: {
            id: number;
            name: string;
            slug: string;
            stateId: number;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        education: string | null;
        occupation: string | null;
        annualIncome: string | null;
        profileId: string;
        preferredGender: import("../generated/prisma/enums").Gender | null;
        minAge: number;
        maxAge: number;
        minHeight: number | null;
        maxHeight: number | null;
        physicalStatus: string | null;
        maritalStatuses: import("../generated/prisma/enums").MaritalStatus[];
        eatingHabits: import("../generated/prisma/enums").Diet[];
        drinkingHabits: import("../generated/prisma/enums").DrinkingHabit[];
        smokingHabits: import("../generated/prisma/enums").SmokingHabit[];
        employmentTypes: import("../generated/prisma/enums").EmploymentType[];
    }>;
    update(userId: string, dto: UpdatePreferenceDto): Promise<{
        castes: {
            id: number;
            name: string;
            slug: string;
            religionId: number;
        }[];
        denominations: {
            id: number;
            name: string;
            slug: string;
            religionId: number;
        }[];
        states: {
            id: number;
            name: string;
            slug: string;
            countryId: number;
        }[];
        religions: {
            id: number;
            name: string;
            slug: string;
        }[];
        languages: {
            id: number;
            name: string;
            slug: string;
        }[];
        nakshatras: {
            id: number;
            name: string;
            slug: string;
        }[];
        rasis: {
            id: number;
            name: string;
            slug: string;
        }[];
        countries: {
            id: number;
            name: string;
            slug: string;
            code: string;
        }[];
        cities: {
            id: number;
            name: string;
            slug: string;
            stateId: number;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        education: string | null;
        occupation: string | null;
        annualIncome: string | null;
        profileId: string;
        preferredGender: import("../generated/prisma/enums").Gender | null;
        minAge: number;
        maxAge: number;
        minHeight: number | null;
        maxHeight: number | null;
        physicalStatus: string | null;
        maritalStatuses: import("../generated/prisma/enums").MaritalStatus[];
        eatingHabits: import("../generated/prisma/enums").Diet[];
        drinkingHabits: import("../generated/prisma/enums").DrinkingHabit[];
        smokingHabits: import("../generated/prisma/enums").SmokingHabit[];
        employmentTypes: import("../generated/prisma/enums").EmploymentType[];
    }>;
    remove(userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        education: string | null;
        occupation: string | null;
        annualIncome: string | null;
        profileId: string;
        preferredGender: import("../generated/prisma/enums").Gender | null;
        minAge: number;
        maxAge: number;
        minHeight: number | null;
        maxHeight: number | null;
        physicalStatus: string | null;
        maritalStatuses: import("../generated/prisma/enums").MaritalStatus[];
        eatingHabits: import("../generated/prisma/enums").Diet[];
        drinkingHabits: import("../generated/prisma/enums").DrinkingHabit[];
        smokingHabits: import("../generated/prisma/enums").SmokingHabit[];
        employmentTypes: import("../generated/prisma/enums").EmploymentType[];
    }>;
}
