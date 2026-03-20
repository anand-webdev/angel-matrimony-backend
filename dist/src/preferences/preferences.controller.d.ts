import { PreferencesService } from './preferences.service';
import { CreatePreferenceDto, UpdatePreferenceDto } from './dto/preference.dto';
export declare class PreferencesController {
    private readonly preferencesService;
    constructor(preferencesService: PreferencesService);
    create(req: any, dto: CreatePreferenceDto): Promise<{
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
    findMine(req: any): Promise<{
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
    update(req: any, dto: UpdatePreferenceDto): Promise<{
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
    remove(req: any): Promise<{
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
