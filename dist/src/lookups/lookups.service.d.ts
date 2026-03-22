import { PrismaService } from '../prisma/prisma.service';
export declare class LookupsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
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
    getCastes(religionId?: number): import("../generated/prisma/internal/prismaNamespace").PrismaPromise<{
        id: number;
        name: string;
        slug: string;
        religionId: number;
    }[]>;
    getStates(countryId?: number): import("../generated/prisma/internal/prismaNamespace").PrismaPromise<{
        id: number;
        name: string;
        slug: string;
        countryId: number;
    }[]>;
    getCities(stateId?: number): import("../generated/prisma/internal/prismaNamespace").PrismaPromise<{
        id: number;
        name: string;
        slug: string;
        stateId: number;
    }[]>;
    getDenominations(religionId?: number): import("../generated/prisma/internal/prismaNamespace").PrismaPromise<{
        id: number;
        name: string;
        slug: string;
        religionId: number;
    }[]>;
}
