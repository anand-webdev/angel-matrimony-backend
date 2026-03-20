export declare class CreatePreferenceDto {
    minAge: number;
    maxAge: number;
    preferredCity?: string;
    preferredState?: string;
    preferredCountry?: string;
    religion?: string;
    subCaste?: string;
    education?: string;
    profession?: string;
}
export declare class UpdatePreferenceDto extends CreatePreferenceDto {
}
