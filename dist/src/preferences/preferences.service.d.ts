import { PrismaService } from '../prisma/prisma.service';
import { CreatePreferenceDto, UpdatePreferenceDto } from './dto/preference.dto';
export declare class PreferencesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    private getProfileId;
    create(userId: string, dto: CreatePreferenceDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        religion: string | null;
        education: string | null;
        minAge: number;
        maxAge: number;
        preferredCity: string | null;
        preferredState: string | null;
        preferredCountry: string | null;
        subCaste: string | null;
        profession: string | null;
        profileId: string;
    }>;
    findByUser(userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        religion: string | null;
        education: string | null;
        minAge: number;
        maxAge: number;
        preferredCity: string | null;
        preferredState: string | null;
        preferredCountry: string | null;
        subCaste: string | null;
        profession: string | null;
        profileId: string;
    }>;
    update(userId: string, dto: UpdatePreferenceDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        religion: string | null;
        education: string | null;
        minAge: number;
        maxAge: number;
        preferredCity: string | null;
        preferredState: string | null;
        preferredCountry: string | null;
        subCaste: string | null;
        profession: string | null;
        profileId: string;
    }>;
    remove(userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        religion: string | null;
        education: string | null;
        minAge: number;
        maxAge: number;
        preferredCity: string | null;
        preferredState: string | null;
        preferredCountry: string | null;
        subCaste: string | null;
        profession: string | null;
        profileId: string;
    }>;
}
