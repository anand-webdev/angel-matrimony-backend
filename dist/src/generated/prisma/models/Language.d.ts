import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
export type LanguageModel = runtime.Types.Result.DefaultSelection<Prisma.$LanguagePayload>;
export type AggregateLanguage = {
    _count: LanguageCountAggregateOutputType | null;
    _avg: LanguageAvgAggregateOutputType | null;
    _sum: LanguageSumAggregateOutputType | null;
    _min: LanguageMinAggregateOutputType | null;
    _max: LanguageMaxAggregateOutputType | null;
};
export type LanguageAvgAggregateOutputType = {
    id: number | null;
};
export type LanguageSumAggregateOutputType = {
    id: number | null;
};
export type LanguageMinAggregateOutputType = {
    id: number | null;
    name: string | null;
    slug: string | null;
};
export type LanguageMaxAggregateOutputType = {
    id: number | null;
    name: string | null;
    slug: string | null;
};
export type LanguageCountAggregateOutputType = {
    id: number;
    name: number;
    slug: number;
    _all: number;
};
export type LanguageAvgAggregateInputType = {
    id?: true;
};
export type LanguageSumAggregateInputType = {
    id?: true;
};
export type LanguageMinAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
};
export type LanguageMaxAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
};
export type LanguageCountAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
    _all?: true;
};
export type LanguageAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LanguageWhereInput;
    orderBy?: Prisma.LanguageOrderByWithRelationInput | Prisma.LanguageOrderByWithRelationInput[];
    cursor?: Prisma.LanguageWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | LanguageCountAggregateInputType;
    _avg?: LanguageAvgAggregateInputType;
    _sum?: LanguageSumAggregateInputType;
    _min?: LanguageMinAggregateInputType;
    _max?: LanguageMaxAggregateInputType;
};
export type GetLanguageAggregateType<T extends LanguageAggregateArgs> = {
    [P in keyof T & keyof AggregateLanguage]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateLanguage[P]> : Prisma.GetScalarType<T[P], AggregateLanguage[P]>;
};
export type LanguageGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LanguageWhereInput;
    orderBy?: Prisma.LanguageOrderByWithAggregationInput | Prisma.LanguageOrderByWithAggregationInput[];
    by: Prisma.LanguageScalarFieldEnum[] | Prisma.LanguageScalarFieldEnum;
    having?: Prisma.LanguageScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: LanguageCountAggregateInputType | true;
    _avg?: LanguageAvgAggregateInputType;
    _sum?: LanguageSumAggregateInputType;
    _min?: LanguageMinAggregateInputType;
    _max?: LanguageMaxAggregateInputType;
};
export type LanguageGroupByOutputType = {
    id: number;
    name: string;
    slug: string;
    _count: LanguageCountAggregateOutputType | null;
    _avg: LanguageAvgAggregateOutputType | null;
    _sum: LanguageSumAggregateOutputType | null;
    _min: LanguageMinAggregateOutputType | null;
    _max: LanguageMaxAggregateOutputType | null;
};
type GetLanguageGroupByPayload<T extends LanguageGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<LanguageGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof LanguageGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], LanguageGroupByOutputType[P]> : Prisma.GetScalarType<T[P], LanguageGroupByOutputType[P]>;
}>>;
export type LanguageWhereInput = {
    AND?: Prisma.LanguageWhereInput | Prisma.LanguageWhereInput[];
    OR?: Prisma.LanguageWhereInput[];
    NOT?: Prisma.LanguageWhereInput | Prisma.LanguageWhereInput[];
    id?: Prisma.IntFilter<"Language"> | number;
    name?: Prisma.StringFilter<"Language"> | string;
    slug?: Prisma.StringFilter<"Language"> | string;
    profilesMotherTongue?: Prisma.ProfileListRelationFilter;
    profilesKnown?: Prisma.ProfileLanguageListRelationFilter;
    preferredByPreferences?: Prisma.PreferenceListRelationFilter;
};
export type LanguageOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    profilesMotherTongue?: Prisma.ProfileOrderByRelationAggregateInput;
    profilesKnown?: Prisma.ProfileLanguageOrderByRelationAggregateInput;
    preferredByPreferences?: Prisma.PreferenceOrderByRelationAggregateInput;
};
export type LanguageWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    name?: string;
    slug?: string;
    AND?: Prisma.LanguageWhereInput | Prisma.LanguageWhereInput[];
    OR?: Prisma.LanguageWhereInput[];
    NOT?: Prisma.LanguageWhereInput | Prisma.LanguageWhereInput[];
    profilesMotherTongue?: Prisma.ProfileListRelationFilter;
    profilesKnown?: Prisma.ProfileLanguageListRelationFilter;
    preferredByPreferences?: Prisma.PreferenceListRelationFilter;
}, "id" | "name" | "slug">;
export type LanguageOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    _count?: Prisma.LanguageCountOrderByAggregateInput;
    _avg?: Prisma.LanguageAvgOrderByAggregateInput;
    _max?: Prisma.LanguageMaxOrderByAggregateInput;
    _min?: Prisma.LanguageMinOrderByAggregateInput;
    _sum?: Prisma.LanguageSumOrderByAggregateInput;
};
export type LanguageScalarWhereWithAggregatesInput = {
    AND?: Prisma.LanguageScalarWhereWithAggregatesInput | Prisma.LanguageScalarWhereWithAggregatesInput[];
    OR?: Prisma.LanguageScalarWhereWithAggregatesInput[];
    NOT?: Prisma.LanguageScalarWhereWithAggregatesInput | Prisma.LanguageScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Language"> | number;
    name?: Prisma.StringWithAggregatesFilter<"Language"> | string;
    slug?: Prisma.StringWithAggregatesFilter<"Language"> | string;
};
export type LanguageCreateInput = {
    name: string;
    slug: string;
    profilesMotherTongue?: Prisma.ProfileCreateNestedManyWithoutMotherTongueInput;
    profilesKnown?: Prisma.ProfileLanguageCreateNestedManyWithoutLanguageInput;
    preferredByPreferences?: Prisma.PreferenceCreateNestedManyWithoutLanguagesInput;
};
export type LanguageUncheckedCreateInput = {
    id?: number;
    name: string;
    slug: string;
    profilesMotherTongue?: Prisma.ProfileUncheckedCreateNestedManyWithoutMotherTongueInput;
    profilesKnown?: Prisma.ProfileLanguageUncheckedCreateNestedManyWithoutLanguageInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedCreateNestedManyWithoutLanguagesInput;
};
export type LanguageUpdateInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    profilesMotherTongue?: Prisma.ProfileUpdateManyWithoutMotherTongueNestedInput;
    profilesKnown?: Prisma.ProfileLanguageUpdateManyWithoutLanguageNestedInput;
    preferredByPreferences?: Prisma.PreferenceUpdateManyWithoutLanguagesNestedInput;
};
export type LanguageUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    profilesMotherTongue?: Prisma.ProfileUncheckedUpdateManyWithoutMotherTongueNestedInput;
    profilesKnown?: Prisma.ProfileLanguageUncheckedUpdateManyWithoutLanguageNestedInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedUpdateManyWithoutLanguagesNestedInput;
};
export type LanguageCreateManyInput = {
    id?: number;
    name: string;
    slug: string;
};
export type LanguageUpdateManyMutationInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type LanguageUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type LanguageCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
};
export type LanguageAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type LanguageMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
};
export type LanguageMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
};
export type LanguageSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type LanguageNullableScalarRelationFilter = {
    is?: Prisma.LanguageWhereInput | null;
    isNot?: Prisma.LanguageWhereInput | null;
};
export type LanguageScalarRelationFilter = {
    is?: Prisma.LanguageWhereInput;
    isNot?: Prisma.LanguageWhereInput;
};
export type LanguageListRelationFilter = {
    every?: Prisma.LanguageWhereInput;
    some?: Prisma.LanguageWhereInput;
    none?: Prisma.LanguageWhereInput;
};
export type LanguageOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type LanguageCreateNestedOneWithoutProfilesMotherTongueInput = {
    create?: Prisma.XOR<Prisma.LanguageCreateWithoutProfilesMotherTongueInput, Prisma.LanguageUncheckedCreateWithoutProfilesMotherTongueInput>;
    connectOrCreate?: Prisma.LanguageCreateOrConnectWithoutProfilesMotherTongueInput;
    connect?: Prisma.LanguageWhereUniqueInput;
};
export type LanguageUpdateOneWithoutProfilesMotherTongueNestedInput = {
    create?: Prisma.XOR<Prisma.LanguageCreateWithoutProfilesMotherTongueInput, Prisma.LanguageUncheckedCreateWithoutProfilesMotherTongueInput>;
    connectOrCreate?: Prisma.LanguageCreateOrConnectWithoutProfilesMotherTongueInput;
    upsert?: Prisma.LanguageUpsertWithoutProfilesMotherTongueInput;
    disconnect?: Prisma.LanguageWhereInput | boolean;
    delete?: Prisma.LanguageWhereInput | boolean;
    connect?: Prisma.LanguageWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LanguageUpdateToOneWithWhereWithoutProfilesMotherTongueInput, Prisma.LanguageUpdateWithoutProfilesMotherTongueInput>, Prisma.LanguageUncheckedUpdateWithoutProfilesMotherTongueInput>;
};
export type LanguageCreateNestedOneWithoutProfilesKnownInput = {
    create?: Prisma.XOR<Prisma.LanguageCreateWithoutProfilesKnownInput, Prisma.LanguageUncheckedCreateWithoutProfilesKnownInput>;
    connectOrCreate?: Prisma.LanguageCreateOrConnectWithoutProfilesKnownInput;
    connect?: Prisma.LanguageWhereUniqueInput;
};
export type LanguageUpdateOneRequiredWithoutProfilesKnownNestedInput = {
    create?: Prisma.XOR<Prisma.LanguageCreateWithoutProfilesKnownInput, Prisma.LanguageUncheckedCreateWithoutProfilesKnownInput>;
    connectOrCreate?: Prisma.LanguageCreateOrConnectWithoutProfilesKnownInput;
    upsert?: Prisma.LanguageUpsertWithoutProfilesKnownInput;
    connect?: Prisma.LanguageWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LanguageUpdateToOneWithWhereWithoutProfilesKnownInput, Prisma.LanguageUpdateWithoutProfilesKnownInput>, Prisma.LanguageUncheckedUpdateWithoutProfilesKnownInput>;
};
export type LanguageCreateNestedManyWithoutPreferredByPreferencesInput = {
    create?: Prisma.XOR<Prisma.LanguageCreateWithoutPreferredByPreferencesInput, Prisma.LanguageUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.LanguageCreateWithoutPreferredByPreferencesInput[] | Prisma.LanguageUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.LanguageCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.LanguageCreateOrConnectWithoutPreferredByPreferencesInput[];
    connect?: Prisma.LanguageWhereUniqueInput | Prisma.LanguageWhereUniqueInput[];
};
export type LanguageUncheckedCreateNestedManyWithoutPreferredByPreferencesInput = {
    create?: Prisma.XOR<Prisma.LanguageCreateWithoutPreferredByPreferencesInput, Prisma.LanguageUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.LanguageCreateWithoutPreferredByPreferencesInput[] | Prisma.LanguageUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.LanguageCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.LanguageCreateOrConnectWithoutPreferredByPreferencesInput[];
    connect?: Prisma.LanguageWhereUniqueInput | Prisma.LanguageWhereUniqueInput[];
};
export type LanguageUpdateManyWithoutPreferredByPreferencesNestedInput = {
    create?: Prisma.XOR<Prisma.LanguageCreateWithoutPreferredByPreferencesInput, Prisma.LanguageUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.LanguageCreateWithoutPreferredByPreferencesInput[] | Prisma.LanguageUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.LanguageCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.LanguageCreateOrConnectWithoutPreferredByPreferencesInput[];
    upsert?: Prisma.LanguageUpsertWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.LanguageUpsertWithWhereUniqueWithoutPreferredByPreferencesInput[];
    set?: Prisma.LanguageWhereUniqueInput | Prisma.LanguageWhereUniqueInput[];
    disconnect?: Prisma.LanguageWhereUniqueInput | Prisma.LanguageWhereUniqueInput[];
    delete?: Prisma.LanguageWhereUniqueInput | Prisma.LanguageWhereUniqueInput[];
    connect?: Prisma.LanguageWhereUniqueInput | Prisma.LanguageWhereUniqueInput[];
    update?: Prisma.LanguageUpdateWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.LanguageUpdateWithWhereUniqueWithoutPreferredByPreferencesInput[];
    updateMany?: Prisma.LanguageUpdateManyWithWhereWithoutPreferredByPreferencesInput | Prisma.LanguageUpdateManyWithWhereWithoutPreferredByPreferencesInput[];
    deleteMany?: Prisma.LanguageScalarWhereInput | Prisma.LanguageScalarWhereInput[];
};
export type LanguageUncheckedUpdateManyWithoutPreferredByPreferencesNestedInput = {
    create?: Prisma.XOR<Prisma.LanguageCreateWithoutPreferredByPreferencesInput, Prisma.LanguageUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.LanguageCreateWithoutPreferredByPreferencesInput[] | Prisma.LanguageUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.LanguageCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.LanguageCreateOrConnectWithoutPreferredByPreferencesInput[];
    upsert?: Prisma.LanguageUpsertWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.LanguageUpsertWithWhereUniqueWithoutPreferredByPreferencesInput[];
    set?: Prisma.LanguageWhereUniqueInput | Prisma.LanguageWhereUniqueInput[];
    disconnect?: Prisma.LanguageWhereUniqueInput | Prisma.LanguageWhereUniqueInput[];
    delete?: Prisma.LanguageWhereUniqueInput | Prisma.LanguageWhereUniqueInput[];
    connect?: Prisma.LanguageWhereUniqueInput | Prisma.LanguageWhereUniqueInput[];
    update?: Prisma.LanguageUpdateWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.LanguageUpdateWithWhereUniqueWithoutPreferredByPreferencesInput[];
    updateMany?: Prisma.LanguageUpdateManyWithWhereWithoutPreferredByPreferencesInput | Prisma.LanguageUpdateManyWithWhereWithoutPreferredByPreferencesInput[];
    deleteMany?: Prisma.LanguageScalarWhereInput | Prisma.LanguageScalarWhereInput[];
};
export type LanguageCreateWithoutProfilesMotherTongueInput = {
    name: string;
    slug: string;
    profilesKnown?: Prisma.ProfileLanguageCreateNestedManyWithoutLanguageInput;
    preferredByPreferences?: Prisma.PreferenceCreateNestedManyWithoutLanguagesInput;
};
export type LanguageUncheckedCreateWithoutProfilesMotherTongueInput = {
    id?: number;
    name: string;
    slug: string;
    profilesKnown?: Prisma.ProfileLanguageUncheckedCreateNestedManyWithoutLanguageInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedCreateNestedManyWithoutLanguagesInput;
};
export type LanguageCreateOrConnectWithoutProfilesMotherTongueInput = {
    where: Prisma.LanguageWhereUniqueInput;
    create: Prisma.XOR<Prisma.LanguageCreateWithoutProfilesMotherTongueInput, Prisma.LanguageUncheckedCreateWithoutProfilesMotherTongueInput>;
};
export type LanguageUpsertWithoutProfilesMotherTongueInput = {
    update: Prisma.XOR<Prisma.LanguageUpdateWithoutProfilesMotherTongueInput, Prisma.LanguageUncheckedUpdateWithoutProfilesMotherTongueInput>;
    create: Prisma.XOR<Prisma.LanguageCreateWithoutProfilesMotherTongueInput, Prisma.LanguageUncheckedCreateWithoutProfilesMotherTongueInput>;
    where?: Prisma.LanguageWhereInput;
};
export type LanguageUpdateToOneWithWhereWithoutProfilesMotherTongueInput = {
    where?: Prisma.LanguageWhereInput;
    data: Prisma.XOR<Prisma.LanguageUpdateWithoutProfilesMotherTongueInput, Prisma.LanguageUncheckedUpdateWithoutProfilesMotherTongueInput>;
};
export type LanguageUpdateWithoutProfilesMotherTongueInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    profilesKnown?: Prisma.ProfileLanguageUpdateManyWithoutLanguageNestedInput;
    preferredByPreferences?: Prisma.PreferenceUpdateManyWithoutLanguagesNestedInput;
};
export type LanguageUncheckedUpdateWithoutProfilesMotherTongueInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    profilesKnown?: Prisma.ProfileLanguageUncheckedUpdateManyWithoutLanguageNestedInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedUpdateManyWithoutLanguagesNestedInput;
};
export type LanguageCreateWithoutProfilesKnownInput = {
    name: string;
    slug: string;
    profilesMotherTongue?: Prisma.ProfileCreateNestedManyWithoutMotherTongueInput;
    preferredByPreferences?: Prisma.PreferenceCreateNestedManyWithoutLanguagesInput;
};
export type LanguageUncheckedCreateWithoutProfilesKnownInput = {
    id?: number;
    name: string;
    slug: string;
    profilesMotherTongue?: Prisma.ProfileUncheckedCreateNestedManyWithoutMotherTongueInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedCreateNestedManyWithoutLanguagesInput;
};
export type LanguageCreateOrConnectWithoutProfilesKnownInput = {
    where: Prisma.LanguageWhereUniqueInput;
    create: Prisma.XOR<Prisma.LanguageCreateWithoutProfilesKnownInput, Prisma.LanguageUncheckedCreateWithoutProfilesKnownInput>;
};
export type LanguageUpsertWithoutProfilesKnownInput = {
    update: Prisma.XOR<Prisma.LanguageUpdateWithoutProfilesKnownInput, Prisma.LanguageUncheckedUpdateWithoutProfilesKnownInput>;
    create: Prisma.XOR<Prisma.LanguageCreateWithoutProfilesKnownInput, Prisma.LanguageUncheckedCreateWithoutProfilesKnownInput>;
    where?: Prisma.LanguageWhereInput;
};
export type LanguageUpdateToOneWithWhereWithoutProfilesKnownInput = {
    where?: Prisma.LanguageWhereInput;
    data: Prisma.XOR<Prisma.LanguageUpdateWithoutProfilesKnownInput, Prisma.LanguageUncheckedUpdateWithoutProfilesKnownInput>;
};
export type LanguageUpdateWithoutProfilesKnownInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    profilesMotherTongue?: Prisma.ProfileUpdateManyWithoutMotherTongueNestedInput;
    preferredByPreferences?: Prisma.PreferenceUpdateManyWithoutLanguagesNestedInput;
};
export type LanguageUncheckedUpdateWithoutProfilesKnownInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    profilesMotherTongue?: Prisma.ProfileUncheckedUpdateManyWithoutMotherTongueNestedInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedUpdateManyWithoutLanguagesNestedInput;
};
export type LanguageCreateWithoutPreferredByPreferencesInput = {
    name: string;
    slug: string;
    profilesMotherTongue?: Prisma.ProfileCreateNestedManyWithoutMotherTongueInput;
    profilesKnown?: Prisma.ProfileLanguageCreateNestedManyWithoutLanguageInput;
};
export type LanguageUncheckedCreateWithoutPreferredByPreferencesInput = {
    id?: number;
    name: string;
    slug: string;
    profilesMotherTongue?: Prisma.ProfileUncheckedCreateNestedManyWithoutMotherTongueInput;
    profilesKnown?: Prisma.ProfileLanguageUncheckedCreateNestedManyWithoutLanguageInput;
};
export type LanguageCreateOrConnectWithoutPreferredByPreferencesInput = {
    where: Prisma.LanguageWhereUniqueInput;
    create: Prisma.XOR<Prisma.LanguageCreateWithoutPreferredByPreferencesInput, Prisma.LanguageUncheckedCreateWithoutPreferredByPreferencesInput>;
};
export type LanguageUpsertWithWhereUniqueWithoutPreferredByPreferencesInput = {
    where: Prisma.LanguageWhereUniqueInput;
    update: Prisma.XOR<Prisma.LanguageUpdateWithoutPreferredByPreferencesInput, Prisma.LanguageUncheckedUpdateWithoutPreferredByPreferencesInput>;
    create: Prisma.XOR<Prisma.LanguageCreateWithoutPreferredByPreferencesInput, Prisma.LanguageUncheckedCreateWithoutPreferredByPreferencesInput>;
};
export type LanguageUpdateWithWhereUniqueWithoutPreferredByPreferencesInput = {
    where: Prisma.LanguageWhereUniqueInput;
    data: Prisma.XOR<Prisma.LanguageUpdateWithoutPreferredByPreferencesInput, Prisma.LanguageUncheckedUpdateWithoutPreferredByPreferencesInput>;
};
export type LanguageUpdateManyWithWhereWithoutPreferredByPreferencesInput = {
    where: Prisma.LanguageScalarWhereInput;
    data: Prisma.XOR<Prisma.LanguageUpdateManyMutationInput, Prisma.LanguageUncheckedUpdateManyWithoutPreferredByPreferencesInput>;
};
export type LanguageScalarWhereInput = {
    AND?: Prisma.LanguageScalarWhereInput | Prisma.LanguageScalarWhereInput[];
    OR?: Prisma.LanguageScalarWhereInput[];
    NOT?: Prisma.LanguageScalarWhereInput | Prisma.LanguageScalarWhereInput[];
    id?: Prisma.IntFilter<"Language"> | number;
    name?: Prisma.StringFilter<"Language"> | string;
    slug?: Prisma.StringFilter<"Language"> | string;
};
export type LanguageUpdateWithoutPreferredByPreferencesInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    profilesMotherTongue?: Prisma.ProfileUpdateManyWithoutMotherTongueNestedInput;
    profilesKnown?: Prisma.ProfileLanguageUpdateManyWithoutLanguageNestedInput;
};
export type LanguageUncheckedUpdateWithoutPreferredByPreferencesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    profilesMotherTongue?: Prisma.ProfileUncheckedUpdateManyWithoutMotherTongueNestedInput;
    profilesKnown?: Prisma.ProfileLanguageUncheckedUpdateManyWithoutLanguageNestedInput;
};
export type LanguageUncheckedUpdateManyWithoutPreferredByPreferencesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type LanguageCountOutputType = {
    profilesMotherTongue: number;
    profilesKnown: number;
    preferredByPreferences: number;
};
export type LanguageCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    profilesMotherTongue?: boolean | LanguageCountOutputTypeCountProfilesMotherTongueArgs;
    profilesKnown?: boolean | LanguageCountOutputTypeCountProfilesKnownArgs;
    preferredByPreferences?: boolean | LanguageCountOutputTypeCountPreferredByPreferencesArgs;
};
export type LanguageCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LanguageCountOutputTypeSelect<ExtArgs> | null;
};
export type LanguageCountOutputTypeCountProfilesMotherTongueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProfileWhereInput;
};
export type LanguageCountOutputTypeCountProfilesKnownArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProfileLanguageWhereInput;
};
export type LanguageCountOutputTypeCountPreferredByPreferencesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PreferenceWhereInput;
};
export type LanguageSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
    profilesMotherTongue?: boolean | Prisma.Language$profilesMotherTongueArgs<ExtArgs>;
    profilesKnown?: boolean | Prisma.Language$profilesKnownArgs<ExtArgs>;
    preferredByPreferences?: boolean | Prisma.Language$preferredByPreferencesArgs<ExtArgs>;
    _count?: boolean | Prisma.LanguageCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["language"]>;
export type LanguageSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
}, ExtArgs["result"]["language"]>;
export type LanguageSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
}, ExtArgs["result"]["language"]>;
export type LanguageSelectScalar = {
    id?: boolean;
    name?: boolean;
    slug?: boolean;
};
export type LanguageOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "slug", ExtArgs["result"]["language"]>;
export type LanguageInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    profilesMotherTongue?: boolean | Prisma.Language$profilesMotherTongueArgs<ExtArgs>;
    profilesKnown?: boolean | Prisma.Language$profilesKnownArgs<ExtArgs>;
    preferredByPreferences?: boolean | Prisma.Language$preferredByPreferencesArgs<ExtArgs>;
    _count?: boolean | Prisma.LanguageCountOutputTypeDefaultArgs<ExtArgs>;
};
export type LanguageIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type LanguageIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $LanguagePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Language";
    objects: {
        profilesMotherTongue: Prisma.$ProfilePayload<ExtArgs>[];
        profilesKnown: Prisma.$ProfileLanguagePayload<ExtArgs>[];
        preferredByPreferences: Prisma.$PreferencePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        name: string;
        slug: string;
    }, ExtArgs["result"]["language"]>;
    composites: {};
};
export type LanguageGetPayload<S extends boolean | null | undefined | LanguageDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$LanguagePayload, S>;
export type LanguageCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<LanguageFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: LanguageCountAggregateInputType | true;
};
export interface LanguageDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Language'];
        meta: {
            name: 'Language';
        };
    };
    findUnique<T extends LanguageFindUniqueArgs>(args: Prisma.SelectSubset<T, LanguageFindUniqueArgs<ExtArgs>>): Prisma.Prisma__LanguageClient<runtime.Types.Result.GetResult<Prisma.$LanguagePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends LanguageFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, LanguageFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__LanguageClient<runtime.Types.Result.GetResult<Prisma.$LanguagePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends LanguageFindFirstArgs>(args?: Prisma.SelectSubset<T, LanguageFindFirstArgs<ExtArgs>>): Prisma.Prisma__LanguageClient<runtime.Types.Result.GetResult<Prisma.$LanguagePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends LanguageFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, LanguageFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__LanguageClient<runtime.Types.Result.GetResult<Prisma.$LanguagePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends LanguageFindManyArgs>(args?: Prisma.SelectSubset<T, LanguageFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LanguagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends LanguageCreateArgs>(args: Prisma.SelectSubset<T, LanguageCreateArgs<ExtArgs>>): Prisma.Prisma__LanguageClient<runtime.Types.Result.GetResult<Prisma.$LanguagePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends LanguageCreateManyArgs>(args?: Prisma.SelectSubset<T, LanguageCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends LanguageCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, LanguageCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LanguagePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends LanguageDeleteArgs>(args: Prisma.SelectSubset<T, LanguageDeleteArgs<ExtArgs>>): Prisma.Prisma__LanguageClient<runtime.Types.Result.GetResult<Prisma.$LanguagePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends LanguageUpdateArgs>(args: Prisma.SelectSubset<T, LanguageUpdateArgs<ExtArgs>>): Prisma.Prisma__LanguageClient<runtime.Types.Result.GetResult<Prisma.$LanguagePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends LanguageDeleteManyArgs>(args?: Prisma.SelectSubset<T, LanguageDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends LanguageUpdateManyArgs>(args: Prisma.SelectSubset<T, LanguageUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends LanguageUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, LanguageUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LanguagePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends LanguageUpsertArgs>(args: Prisma.SelectSubset<T, LanguageUpsertArgs<ExtArgs>>): Prisma.Prisma__LanguageClient<runtime.Types.Result.GetResult<Prisma.$LanguagePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends LanguageCountArgs>(args?: Prisma.Subset<T, LanguageCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], LanguageCountAggregateOutputType> : number>;
    aggregate<T extends LanguageAggregateArgs>(args: Prisma.Subset<T, LanguageAggregateArgs>): Prisma.PrismaPromise<GetLanguageAggregateType<T>>;
    groupBy<T extends LanguageGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: LanguageGroupByArgs['orderBy'];
    } : {
        orderBy?: LanguageGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, LanguageGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLanguageGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: LanguageFieldRefs;
}
export interface Prisma__LanguageClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    profilesMotherTongue<T extends Prisma.Language$profilesMotherTongueArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Language$profilesMotherTongueArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    profilesKnown<T extends Prisma.Language$profilesKnownArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Language$profilesKnownArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProfileLanguagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    preferredByPreferences<T extends Prisma.Language$preferredByPreferencesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Language$preferredByPreferencesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PreferencePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface LanguageFieldRefs {
    readonly id: Prisma.FieldRef<"Language", 'Int'>;
    readonly name: Prisma.FieldRef<"Language", 'String'>;
    readonly slug: Prisma.FieldRef<"Language", 'String'>;
}
export type LanguageFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LanguageSelect<ExtArgs> | null;
    omit?: Prisma.LanguageOmit<ExtArgs> | null;
    include?: Prisma.LanguageInclude<ExtArgs> | null;
    where: Prisma.LanguageWhereUniqueInput;
};
export type LanguageFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LanguageSelect<ExtArgs> | null;
    omit?: Prisma.LanguageOmit<ExtArgs> | null;
    include?: Prisma.LanguageInclude<ExtArgs> | null;
    where: Prisma.LanguageWhereUniqueInput;
};
export type LanguageFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LanguageSelect<ExtArgs> | null;
    omit?: Prisma.LanguageOmit<ExtArgs> | null;
    include?: Prisma.LanguageInclude<ExtArgs> | null;
    where?: Prisma.LanguageWhereInput;
    orderBy?: Prisma.LanguageOrderByWithRelationInput | Prisma.LanguageOrderByWithRelationInput[];
    cursor?: Prisma.LanguageWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LanguageScalarFieldEnum | Prisma.LanguageScalarFieldEnum[];
};
export type LanguageFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LanguageSelect<ExtArgs> | null;
    omit?: Prisma.LanguageOmit<ExtArgs> | null;
    include?: Prisma.LanguageInclude<ExtArgs> | null;
    where?: Prisma.LanguageWhereInput;
    orderBy?: Prisma.LanguageOrderByWithRelationInput | Prisma.LanguageOrderByWithRelationInput[];
    cursor?: Prisma.LanguageWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LanguageScalarFieldEnum | Prisma.LanguageScalarFieldEnum[];
};
export type LanguageFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LanguageSelect<ExtArgs> | null;
    omit?: Prisma.LanguageOmit<ExtArgs> | null;
    include?: Prisma.LanguageInclude<ExtArgs> | null;
    where?: Prisma.LanguageWhereInput;
    orderBy?: Prisma.LanguageOrderByWithRelationInput | Prisma.LanguageOrderByWithRelationInput[];
    cursor?: Prisma.LanguageWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LanguageScalarFieldEnum | Prisma.LanguageScalarFieldEnum[];
};
export type LanguageCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LanguageSelect<ExtArgs> | null;
    omit?: Prisma.LanguageOmit<ExtArgs> | null;
    include?: Prisma.LanguageInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LanguageCreateInput, Prisma.LanguageUncheckedCreateInput>;
};
export type LanguageCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.LanguageCreateManyInput | Prisma.LanguageCreateManyInput[];
    skipDuplicates?: boolean;
};
export type LanguageCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LanguageSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.LanguageOmit<ExtArgs> | null;
    data: Prisma.LanguageCreateManyInput | Prisma.LanguageCreateManyInput[];
    skipDuplicates?: boolean;
};
export type LanguageUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LanguageSelect<ExtArgs> | null;
    omit?: Prisma.LanguageOmit<ExtArgs> | null;
    include?: Prisma.LanguageInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LanguageUpdateInput, Prisma.LanguageUncheckedUpdateInput>;
    where: Prisma.LanguageWhereUniqueInput;
};
export type LanguageUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.LanguageUpdateManyMutationInput, Prisma.LanguageUncheckedUpdateManyInput>;
    where?: Prisma.LanguageWhereInput;
    limit?: number;
};
export type LanguageUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LanguageSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.LanguageOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LanguageUpdateManyMutationInput, Prisma.LanguageUncheckedUpdateManyInput>;
    where?: Prisma.LanguageWhereInput;
    limit?: number;
};
export type LanguageUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LanguageSelect<ExtArgs> | null;
    omit?: Prisma.LanguageOmit<ExtArgs> | null;
    include?: Prisma.LanguageInclude<ExtArgs> | null;
    where: Prisma.LanguageWhereUniqueInput;
    create: Prisma.XOR<Prisma.LanguageCreateInput, Prisma.LanguageUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.LanguageUpdateInput, Prisma.LanguageUncheckedUpdateInput>;
};
export type LanguageDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LanguageSelect<ExtArgs> | null;
    omit?: Prisma.LanguageOmit<ExtArgs> | null;
    include?: Prisma.LanguageInclude<ExtArgs> | null;
    where: Prisma.LanguageWhereUniqueInput;
};
export type LanguageDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LanguageWhereInput;
    limit?: number;
};
export type Language$profilesMotherTongueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProfileSelect<ExtArgs> | null;
    omit?: Prisma.ProfileOmit<ExtArgs> | null;
    include?: Prisma.ProfileInclude<ExtArgs> | null;
    where?: Prisma.ProfileWhereInput;
    orderBy?: Prisma.ProfileOrderByWithRelationInput | Prisma.ProfileOrderByWithRelationInput[];
    cursor?: Prisma.ProfileWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProfileScalarFieldEnum | Prisma.ProfileScalarFieldEnum[];
};
export type Language$profilesKnownArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProfileLanguageSelect<ExtArgs> | null;
    omit?: Prisma.ProfileLanguageOmit<ExtArgs> | null;
    include?: Prisma.ProfileLanguageInclude<ExtArgs> | null;
    where?: Prisma.ProfileLanguageWhereInput;
    orderBy?: Prisma.ProfileLanguageOrderByWithRelationInput | Prisma.ProfileLanguageOrderByWithRelationInput[];
    cursor?: Prisma.ProfileLanguageWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProfileLanguageScalarFieldEnum | Prisma.ProfileLanguageScalarFieldEnum[];
};
export type Language$preferredByPreferencesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PreferenceSelect<ExtArgs> | null;
    omit?: Prisma.PreferenceOmit<ExtArgs> | null;
    include?: Prisma.PreferenceInclude<ExtArgs> | null;
    where?: Prisma.PreferenceWhereInput;
    orderBy?: Prisma.PreferenceOrderByWithRelationInput | Prisma.PreferenceOrderByWithRelationInput[];
    cursor?: Prisma.PreferenceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PreferenceScalarFieldEnum | Prisma.PreferenceScalarFieldEnum[];
};
export type LanguageDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LanguageSelect<ExtArgs> | null;
    omit?: Prisma.LanguageOmit<ExtArgs> | null;
    include?: Prisma.LanguageInclude<ExtArgs> | null;
};
export {};
