import { LookupsService } from './lookups.service';
export declare class LookupsController {
    private readonly lookups;
    constructor(lookups: LookupsService);
    getAll(): Promise<{
        religions: {
            id: number;
            name: string;
            slug: string;
        }[];
        denominations: {
            id: number;
            name: string;
            slug: string;
            religionId: number;
        }[];
        languages: {
            id: number;
            name: string;
            slug: string;
        }[];
        castes: {
            id: number;
            name: string;
            slug: string;
            religionId: number;
        }[];
        countries: {
            id: number;
            name: string;
            slug: string;
            code: string;
        }[];
        states: {
            id: number;
            name: string;
            slug: string;
            countryId: number;
        }[];
        cities: {
            id: number;
            name: string;
            slug: string;
            stateId: number;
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
    }>;
    getCastes(religionId?: string): import("../generated/prisma/internal/prismaNamespace").PrismaPromise<{
        id: number;
        name: string;
        slug: string;
        religionId: number;
    }[]>;
    getDenominations(religionId?: string): import("../generated/prisma/internal/prismaNamespace").PrismaPromise<{
        id: number;
        name: string;
        slug: string;
        religionId: number;
    }[]>;
    getStates(countryId?: string): import("../generated/prisma/internal/prismaNamespace").PrismaPromise<{
        id: number;
        name: string;
        slug: string;
        countryId: number;
    }[]>;
    getCities(stateId?: string): import("../generated/prisma/internal/prismaNamespace").PrismaPromise<{
        id: number;
        name: string;
        slug: string;
        stateId: number;
    }[]>;
}
