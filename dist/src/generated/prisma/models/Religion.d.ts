import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
export type ReligionModel = runtime.Types.Result.DefaultSelection<Prisma.$ReligionPayload>;
export type AggregateReligion = {
    _count: ReligionCountAggregateOutputType | null;
    _avg: ReligionAvgAggregateOutputType | null;
    _sum: ReligionSumAggregateOutputType | null;
    _min: ReligionMinAggregateOutputType | null;
    _max: ReligionMaxAggregateOutputType | null;
};
export type ReligionAvgAggregateOutputType = {
    id: number | null;
};
export type ReligionSumAggregateOutputType = {
    id: number | null;
};
export type ReligionMinAggregateOutputType = {
    id: number | null;
    name: string | null;
    slug: string | null;
};
export type ReligionMaxAggregateOutputType = {
    id: number | null;
    name: string | null;
    slug: string | null;
};
export type ReligionCountAggregateOutputType = {
    id: number;
    name: number;
    slug: number;
    _all: number;
};
export type ReligionAvgAggregateInputType = {
    id?: true;
};
export type ReligionSumAggregateInputType = {
    id?: true;
};
export type ReligionMinAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
};
export type ReligionMaxAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
};
export type ReligionCountAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
    _all?: true;
};
export type ReligionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ReligionWhereInput;
    orderBy?: Prisma.ReligionOrderByWithRelationInput | Prisma.ReligionOrderByWithRelationInput[];
    cursor?: Prisma.ReligionWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ReligionCountAggregateInputType;
    _avg?: ReligionAvgAggregateInputType;
    _sum?: ReligionSumAggregateInputType;
    _min?: ReligionMinAggregateInputType;
    _max?: ReligionMaxAggregateInputType;
};
export type GetReligionAggregateType<T extends ReligionAggregateArgs> = {
    [P in keyof T & keyof AggregateReligion]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateReligion[P]> : Prisma.GetScalarType<T[P], AggregateReligion[P]>;
};
export type ReligionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ReligionWhereInput;
    orderBy?: Prisma.ReligionOrderByWithAggregationInput | Prisma.ReligionOrderByWithAggregationInput[];
    by: Prisma.ReligionScalarFieldEnum[] | Prisma.ReligionScalarFieldEnum;
    having?: Prisma.ReligionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ReligionCountAggregateInputType | true;
    _avg?: ReligionAvgAggregateInputType;
    _sum?: ReligionSumAggregateInputType;
    _min?: ReligionMinAggregateInputType;
    _max?: ReligionMaxAggregateInputType;
};
export type ReligionGroupByOutputType = {
    id: number;
    name: string;
    slug: string;
    _count: ReligionCountAggregateOutputType | null;
    _avg: ReligionAvgAggregateOutputType | null;
    _sum: ReligionSumAggregateOutputType | null;
    _min: ReligionMinAggregateOutputType | null;
    _max: ReligionMaxAggregateOutputType | null;
};
type GetReligionGroupByPayload<T extends ReligionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ReligionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ReligionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ReligionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ReligionGroupByOutputType[P]>;
}>>;
export type ReligionWhereInput = {
    AND?: Prisma.ReligionWhereInput | Prisma.ReligionWhereInput[];
    OR?: Prisma.ReligionWhereInput[];
    NOT?: Prisma.ReligionWhereInput | Prisma.ReligionWhereInput[];
    id?: Prisma.IntFilter<"Religion"> | number;
    name?: Prisma.StringFilter<"Religion"> | string;
    slug?: Prisma.StringFilter<"Religion"> | string;
    profiles?: Prisma.ProfileListRelationFilter;
    castes?: Prisma.CasteListRelationFilter;
    denominations?: Prisma.DenominationListRelationFilter;
    preferredByPreferences?: Prisma.PreferenceListRelationFilter;
};
export type ReligionOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    profiles?: Prisma.ProfileOrderByRelationAggregateInput;
    castes?: Prisma.CasteOrderByRelationAggregateInput;
    denominations?: Prisma.DenominationOrderByRelationAggregateInput;
    preferredByPreferences?: Prisma.PreferenceOrderByRelationAggregateInput;
};
export type ReligionWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    name?: string;
    slug?: string;
    AND?: Prisma.ReligionWhereInput | Prisma.ReligionWhereInput[];
    OR?: Prisma.ReligionWhereInput[];
    NOT?: Prisma.ReligionWhereInput | Prisma.ReligionWhereInput[];
    profiles?: Prisma.ProfileListRelationFilter;
    castes?: Prisma.CasteListRelationFilter;
    denominations?: Prisma.DenominationListRelationFilter;
    preferredByPreferences?: Prisma.PreferenceListRelationFilter;
}, "id" | "name" | "slug">;
export type ReligionOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    _count?: Prisma.ReligionCountOrderByAggregateInput;
    _avg?: Prisma.ReligionAvgOrderByAggregateInput;
    _max?: Prisma.ReligionMaxOrderByAggregateInput;
    _min?: Prisma.ReligionMinOrderByAggregateInput;
    _sum?: Prisma.ReligionSumOrderByAggregateInput;
};
export type ReligionScalarWhereWithAggregatesInput = {
    AND?: Prisma.ReligionScalarWhereWithAggregatesInput | Prisma.ReligionScalarWhereWithAggregatesInput[];
    OR?: Prisma.ReligionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ReligionScalarWhereWithAggregatesInput | Prisma.ReligionScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Religion"> | number;
    name?: Prisma.StringWithAggregatesFilter<"Religion"> | string;
    slug?: Prisma.StringWithAggregatesFilter<"Religion"> | string;
};
export type ReligionCreateInput = {
    name: string;
    slug: string;
    profiles?: Prisma.ProfileCreateNestedManyWithoutReligionInput;
    castes?: Prisma.CasteCreateNestedManyWithoutReligionInput;
    denominations?: Prisma.DenominationCreateNestedManyWithoutReligionInput;
    preferredByPreferences?: Prisma.PreferenceCreateNestedManyWithoutReligionsInput;
};
export type ReligionUncheckedCreateInput = {
    id?: number;
    name: string;
    slug: string;
    profiles?: Prisma.ProfileUncheckedCreateNestedManyWithoutReligionInput;
    castes?: Prisma.CasteUncheckedCreateNestedManyWithoutReligionInput;
    denominations?: Prisma.DenominationUncheckedCreateNestedManyWithoutReligionInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedCreateNestedManyWithoutReligionsInput;
};
export type ReligionUpdateInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    profiles?: Prisma.ProfileUpdateManyWithoutReligionNestedInput;
    castes?: Prisma.CasteUpdateManyWithoutReligionNestedInput;
    denominations?: Prisma.DenominationUpdateManyWithoutReligionNestedInput;
    preferredByPreferences?: Prisma.PreferenceUpdateManyWithoutReligionsNestedInput;
};
export type ReligionUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    profiles?: Prisma.ProfileUncheckedUpdateManyWithoutReligionNestedInput;
    castes?: Prisma.CasteUncheckedUpdateManyWithoutReligionNestedInput;
    denominations?: Prisma.DenominationUncheckedUpdateManyWithoutReligionNestedInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedUpdateManyWithoutReligionsNestedInput;
};
export type ReligionCreateManyInput = {
    id?: number;
    name: string;
    slug: string;
};
export type ReligionUpdateManyMutationInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ReligionUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ReligionCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
};
export type ReligionAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type ReligionMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
};
export type ReligionMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
};
export type ReligionSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type ReligionScalarRelationFilter = {
    is?: Prisma.ReligionWhereInput;
    isNot?: Prisma.ReligionWhereInput;
};
export type ReligionNullableScalarRelationFilter = {
    is?: Prisma.ReligionWhereInput | null;
    isNot?: Prisma.ReligionWhereInput | null;
};
export type ReligionListRelationFilter = {
    every?: Prisma.ReligionWhereInput;
    some?: Prisma.ReligionWhereInput;
    none?: Prisma.ReligionWhereInput;
};
export type ReligionOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type ReligionCreateNestedOneWithoutDenominationsInput = {
    create?: Prisma.XOR<Prisma.ReligionCreateWithoutDenominationsInput, Prisma.ReligionUncheckedCreateWithoutDenominationsInput>;
    connectOrCreate?: Prisma.ReligionCreateOrConnectWithoutDenominationsInput;
    connect?: Prisma.ReligionWhereUniqueInput;
};
export type ReligionUpdateOneRequiredWithoutDenominationsNestedInput = {
    create?: Prisma.XOR<Prisma.ReligionCreateWithoutDenominationsInput, Prisma.ReligionUncheckedCreateWithoutDenominationsInput>;
    connectOrCreate?: Prisma.ReligionCreateOrConnectWithoutDenominationsInput;
    upsert?: Prisma.ReligionUpsertWithoutDenominationsInput;
    connect?: Prisma.ReligionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ReligionUpdateToOneWithWhereWithoutDenominationsInput, Prisma.ReligionUpdateWithoutDenominationsInput>, Prisma.ReligionUncheckedUpdateWithoutDenominationsInput>;
};
export type ReligionCreateNestedOneWithoutCastesInput = {
    create?: Prisma.XOR<Prisma.ReligionCreateWithoutCastesInput, Prisma.ReligionUncheckedCreateWithoutCastesInput>;
    connectOrCreate?: Prisma.ReligionCreateOrConnectWithoutCastesInput;
    connect?: Prisma.ReligionWhereUniqueInput;
};
export type ReligionUpdateOneRequiredWithoutCastesNestedInput = {
    create?: Prisma.XOR<Prisma.ReligionCreateWithoutCastesInput, Prisma.ReligionUncheckedCreateWithoutCastesInput>;
    connectOrCreate?: Prisma.ReligionCreateOrConnectWithoutCastesInput;
    upsert?: Prisma.ReligionUpsertWithoutCastesInput;
    connect?: Prisma.ReligionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ReligionUpdateToOneWithWhereWithoutCastesInput, Prisma.ReligionUpdateWithoutCastesInput>, Prisma.ReligionUncheckedUpdateWithoutCastesInput>;
};
export type ReligionCreateNestedOneWithoutProfilesInput = {
    create?: Prisma.XOR<Prisma.ReligionCreateWithoutProfilesInput, Prisma.ReligionUncheckedCreateWithoutProfilesInput>;
    connectOrCreate?: Prisma.ReligionCreateOrConnectWithoutProfilesInput;
    connect?: Prisma.ReligionWhereUniqueInput;
};
export type ReligionUpdateOneWithoutProfilesNestedInput = {
    create?: Prisma.XOR<Prisma.ReligionCreateWithoutProfilesInput, Prisma.ReligionUncheckedCreateWithoutProfilesInput>;
    connectOrCreate?: Prisma.ReligionCreateOrConnectWithoutProfilesInput;
    upsert?: Prisma.ReligionUpsertWithoutProfilesInput;
    disconnect?: Prisma.ReligionWhereInput | boolean;
    delete?: Prisma.ReligionWhereInput | boolean;
    connect?: Prisma.ReligionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ReligionUpdateToOneWithWhereWithoutProfilesInput, Prisma.ReligionUpdateWithoutProfilesInput>, Prisma.ReligionUncheckedUpdateWithoutProfilesInput>;
};
export type ReligionCreateNestedManyWithoutPreferredByPreferencesInput = {
    create?: Prisma.XOR<Prisma.ReligionCreateWithoutPreferredByPreferencesInput, Prisma.ReligionUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.ReligionCreateWithoutPreferredByPreferencesInput[] | Prisma.ReligionUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.ReligionCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.ReligionCreateOrConnectWithoutPreferredByPreferencesInput[];
    connect?: Prisma.ReligionWhereUniqueInput | Prisma.ReligionWhereUniqueInput[];
};
export type ReligionUncheckedCreateNestedManyWithoutPreferredByPreferencesInput = {
    create?: Prisma.XOR<Prisma.ReligionCreateWithoutPreferredByPreferencesInput, Prisma.ReligionUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.ReligionCreateWithoutPreferredByPreferencesInput[] | Prisma.ReligionUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.ReligionCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.ReligionCreateOrConnectWithoutPreferredByPreferencesInput[];
    connect?: Prisma.ReligionWhereUniqueInput | Prisma.ReligionWhereUniqueInput[];
};
export type ReligionUpdateManyWithoutPreferredByPreferencesNestedInput = {
    create?: Prisma.XOR<Prisma.ReligionCreateWithoutPreferredByPreferencesInput, Prisma.ReligionUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.ReligionCreateWithoutPreferredByPreferencesInput[] | Prisma.ReligionUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.ReligionCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.ReligionCreateOrConnectWithoutPreferredByPreferencesInput[];
    upsert?: Prisma.ReligionUpsertWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.ReligionUpsertWithWhereUniqueWithoutPreferredByPreferencesInput[];
    set?: Prisma.ReligionWhereUniqueInput | Prisma.ReligionWhereUniqueInput[];
    disconnect?: Prisma.ReligionWhereUniqueInput | Prisma.ReligionWhereUniqueInput[];
    delete?: Prisma.ReligionWhereUniqueInput | Prisma.ReligionWhereUniqueInput[];
    connect?: Prisma.ReligionWhereUniqueInput | Prisma.ReligionWhereUniqueInput[];
    update?: Prisma.ReligionUpdateWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.ReligionUpdateWithWhereUniqueWithoutPreferredByPreferencesInput[];
    updateMany?: Prisma.ReligionUpdateManyWithWhereWithoutPreferredByPreferencesInput | Prisma.ReligionUpdateManyWithWhereWithoutPreferredByPreferencesInput[];
    deleteMany?: Prisma.ReligionScalarWhereInput | Prisma.ReligionScalarWhereInput[];
};
export type ReligionUncheckedUpdateManyWithoutPreferredByPreferencesNestedInput = {
    create?: Prisma.XOR<Prisma.ReligionCreateWithoutPreferredByPreferencesInput, Prisma.ReligionUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.ReligionCreateWithoutPreferredByPreferencesInput[] | Prisma.ReligionUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.ReligionCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.ReligionCreateOrConnectWithoutPreferredByPreferencesInput[];
    upsert?: Prisma.ReligionUpsertWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.ReligionUpsertWithWhereUniqueWithoutPreferredByPreferencesInput[];
    set?: Prisma.ReligionWhereUniqueInput | Prisma.ReligionWhereUniqueInput[];
    disconnect?: Prisma.ReligionWhereUniqueInput | Prisma.ReligionWhereUniqueInput[];
    delete?: Prisma.ReligionWhereUniqueInput | Prisma.ReligionWhereUniqueInput[];
    connect?: Prisma.ReligionWhereUniqueInput | Prisma.ReligionWhereUniqueInput[];
    update?: Prisma.ReligionUpdateWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.ReligionUpdateWithWhereUniqueWithoutPreferredByPreferencesInput[];
    updateMany?: Prisma.ReligionUpdateManyWithWhereWithoutPreferredByPreferencesInput | Prisma.ReligionUpdateManyWithWhereWithoutPreferredByPreferencesInput[];
    deleteMany?: Prisma.ReligionScalarWhereInput | Prisma.ReligionScalarWhereInput[];
};
export type ReligionCreateWithoutDenominationsInput = {
    name: string;
    slug: string;
    profiles?: Prisma.ProfileCreateNestedManyWithoutReligionInput;
    castes?: Prisma.CasteCreateNestedManyWithoutReligionInput;
    preferredByPreferences?: Prisma.PreferenceCreateNestedManyWithoutReligionsInput;
};
export type ReligionUncheckedCreateWithoutDenominationsInput = {
    id?: number;
    name: string;
    slug: string;
    profiles?: Prisma.ProfileUncheckedCreateNestedManyWithoutReligionInput;
    castes?: Prisma.CasteUncheckedCreateNestedManyWithoutReligionInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedCreateNestedManyWithoutReligionsInput;
};
export type ReligionCreateOrConnectWithoutDenominationsInput = {
    where: Prisma.ReligionWhereUniqueInput;
    create: Prisma.XOR<Prisma.ReligionCreateWithoutDenominationsInput, Prisma.ReligionUncheckedCreateWithoutDenominationsInput>;
};
export type ReligionUpsertWithoutDenominationsInput = {
    update: Prisma.XOR<Prisma.ReligionUpdateWithoutDenominationsInput, Prisma.ReligionUncheckedUpdateWithoutDenominationsInput>;
    create: Prisma.XOR<Prisma.ReligionCreateWithoutDenominationsInput, Prisma.ReligionUncheckedCreateWithoutDenominationsInput>;
    where?: Prisma.ReligionWhereInput;
};
export type ReligionUpdateToOneWithWhereWithoutDenominationsInput = {
    where?: Prisma.ReligionWhereInput;
    data: Prisma.XOR<Prisma.ReligionUpdateWithoutDenominationsInput, Prisma.ReligionUncheckedUpdateWithoutDenominationsInput>;
};
export type ReligionUpdateWithoutDenominationsInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    profiles?: Prisma.ProfileUpdateManyWithoutReligionNestedInput;
    castes?: Prisma.CasteUpdateManyWithoutReligionNestedInput;
    preferredByPreferences?: Prisma.PreferenceUpdateManyWithoutReligionsNestedInput;
};
export type ReligionUncheckedUpdateWithoutDenominationsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    profiles?: Prisma.ProfileUncheckedUpdateManyWithoutReligionNestedInput;
    castes?: Prisma.CasteUncheckedUpdateManyWithoutReligionNestedInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedUpdateManyWithoutReligionsNestedInput;
};
export type ReligionCreateWithoutCastesInput = {
    name: string;
    slug: string;
    profiles?: Prisma.ProfileCreateNestedManyWithoutReligionInput;
    denominations?: Prisma.DenominationCreateNestedManyWithoutReligionInput;
    preferredByPreferences?: Prisma.PreferenceCreateNestedManyWithoutReligionsInput;
};
export type ReligionUncheckedCreateWithoutCastesInput = {
    id?: number;
    name: string;
    slug: string;
    profiles?: Prisma.ProfileUncheckedCreateNestedManyWithoutReligionInput;
    denominations?: Prisma.DenominationUncheckedCreateNestedManyWithoutReligionInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedCreateNestedManyWithoutReligionsInput;
};
export type ReligionCreateOrConnectWithoutCastesInput = {
    where: Prisma.ReligionWhereUniqueInput;
    create: Prisma.XOR<Prisma.ReligionCreateWithoutCastesInput, Prisma.ReligionUncheckedCreateWithoutCastesInput>;
};
export type ReligionUpsertWithoutCastesInput = {
    update: Prisma.XOR<Prisma.ReligionUpdateWithoutCastesInput, Prisma.ReligionUncheckedUpdateWithoutCastesInput>;
    create: Prisma.XOR<Prisma.ReligionCreateWithoutCastesInput, Prisma.ReligionUncheckedCreateWithoutCastesInput>;
    where?: Prisma.ReligionWhereInput;
};
export type ReligionUpdateToOneWithWhereWithoutCastesInput = {
    where?: Prisma.ReligionWhereInput;
    data: Prisma.XOR<Prisma.ReligionUpdateWithoutCastesInput, Prisma.ReligionUncheckedUpdateWithoutCastesInput>;
};
export type ReligionUpdateWithoutCastesInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    profiles?: Prisma.ProfileUpdateManyWithoutReligionNestedInput;
    denominations?: Prisma.DenominationUpdateManyWithoutReligionNestedInput;
    preferredByPreferences?: Prisma.PreferenceUpdateManyWithoutReligionsNestedInput;
};
export type ReligionUncheckedUpdateWithoutCastesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    profiles?: Prisma.ProfileUncheckedUpdateManyWithoutReligionNestedInput;
    denominations?: Prisma.DenominationUncheckedUpdateManyWithoutReligionNestedInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedUpdateManyWithoutReligionsNestedInput;
};
export type ReligionCreateWithoutProfilesInput = {
    name: string;
    slug: string;
    castes?: Prisma.CasteCreateNestedManyWithoutReligionInput;
    denominations?: Prisma.DenominationCreateNestedManyWithoutReligionInput;
    preferredByPreferences?: Prisma.PreferenceCreateNestedManyWithoutReligionsInput;
};
export type ReligionUncheckedCreateWithoutProfilesInput = {
    id?: number;
    name: string;
    slug: string;
    castes?: Prisma.CasteUncheckedCreateNestedManyWithoutReligionInput;
    denominations?: Prisma.DenominationUncheckedCreateNestedManyWithoutReligionInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedCreateNestedManyWithoutReligionsInput;
};
export type ReligionCreateOrConnectWithoutProfilesInput = {
    where: Prisma.ReligionWhereUniqueInput;
    create: Prisma.XOR<Prisma.ReligionCreateWithoutProfilesInput, Prisma.ReligionUncheckedCreateWithoutProfilesInput>;
};
export type ReligionUpsertWithoutProfilesInput = {
    update: Prisma.XOR<Prisma.ReligionUpdateWithoutProfilesInput, Prisma.ReligionUncheckedUpdateWithoutProfilesInput>;
    create: Prisma.XOR<Prisma.ReligionCreateWithoutProfilesInput, Prisma.ReligionUncheckedCreateWithoutProfilesInput>;
    where?: Prisma.ReligionWhereInput;
};
export type ReligionUpdateToOneWithWhereWithoutProfilesInput = {
    where?: Prisma.ReligionWhereInput;
    data: Prisma.XOR<Prisma.ReligionUpdateWithoutProfilesInput, Prisma.ReligionUncheckedUpdateWithoutProfilesInput>;
};
export type ReligionUpdateWithoutProfilesInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    castes?: Prisma.CasteUpdateManyWithoutReligionNestedInput;
    denominations?: Prisma.DenominationUpdateManyWithoutReligionNestedInput;
    preferredByPreferences?: Prisma.PreferenceUpdateManyWithoutReligionsNestedInput;
};
export type ReligionUncheckedUpdateWithoutProfilesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    castes?: Prisma.CasteUncheckedUpdateManyWithoutReligionNestedInput;
    denominations?: Prisma.DenominationUncheckedUpdateManyWithoutReligionNestedInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedUpdateManyWithoutReligionsNestedInput;
};
export type ReligionCreateWithoutPreferredByPreferencesInput = {
    name: string;
    slug: string;
    profiles?: Prisma.ProfileCreateNestedManyWithoutReligionInput;
    castes?: Prisma.CasteCreateNestedManyWithoutReligionInput;
    denominations?: Prisma.DenominationCreateNestedManyWithoutReligionInput;
};
export type ReligionUncheckedCreateWithoutPreferredByPreferencesInput = {
    id?: number;
    name: string;
    slug: string;
    profiles?: Prisma.ProfileUncheckedCreateNestedManyWithoutReligionInput;
    castes?: Prisma.CasteUncheckedCreateNestedManyWithoutReligionInput;
    denominations?: Prisma.DenominationUncheckedCreateNestedManyWithoutReligionInput;
};
export type ReligionCreateOrConnectWithoutPreferredByPreferencesInput = {
    where: Prisma.ReligionWhereUniqueInput;
    create: Prisma.XOR<Prisma.ReligionCreateWithoutPreferredByPreferencesInput, Prisma.ReligionUncheckedCreateWithoutPreferredByPreferencesInput>;
};
export type ReligionUpsertWithWhereUniqueWithoutPreferredByPreferencesInput = {
    where: Prisma.ReligionWhereUniqueInput;
    update: Prisma.XOR<Prisma.ReligionUpdateWithoutPreferredByPreferencesInput, Prisma.ReligionUncheckedUpdateWithoutPreferredByPreferencesInput>;
    create: Prisma.XOR<Prisma.ReligionCreateWithoutPreferredByPreferencesInput, Prisma.ReligionUncheckedCreateWithoutPreferredByPreferencesInput>;
};
export type ReligionUpdateWithWhereUniqueWithoutPreferredByPreferencesInput = {
    where: Prisma.ReligionWhereUniqueInput;
    data: Prisma.XOR<Prisma.ReligionUpdateWithoutPreferredByPreferencesInput, Prisma.ReligionUncheckedUpdateWithoutPreferredByPreferencesInput>;
};
export type ReligionUpdateManyWithWhereWithoutPreferredByPreferencesInput = {
    where: Prisma.ReligionScalarWhereInput;
    data: Prisma.XOR<Prisma.ReligionUpdateManyMutationInput, Prisma.ReligionUncheckedUpdateManyWithoutPreferredByPreferencesInput>;
};
export type ReligionScalarWhereInput = {
    AND?: Prisma.ReligionScalarWhereInput | Prisma.ReligionScalarWhereInput[];
    OR?: Prisma.ReligionScalarWhereInput[];
    NOT?: Prisma.ReligionScalarWhereInput | Prisma.ReligionScalarWhereInput[];
    id?: Prisma.IntFilter<"Religion"> | number;
    name?: Prisma.StringFilter<"Religion"> | string;
    slug?: Prisma.StringFilter<"Religion"> | string;
};
export type ReligionUpdateWithoutPreferredByPreferencesInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    profiles?: Prisma.ProfileUpdateManyWithoutReligionNestedInput;
    castes?: Prisma.CasteUpdateManyWithoutReligionNestedInput;
    denominations?: Prisma.DenominationUpdateManyWithoutReligionNestedInput;
};
export type ReligionUncheckedUpdateWithoutPreferredByPreferencesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    profiles?: Prisma.ProfileUncheckedUpdateManyWithoutReligionNestedInput;
    castes?: Prisma.CasteUncheckedUpdateManyWithoutReligionNestedInput;
    denominations?: Prisma.DenominationUncheckedUpdateManyWithoutReligionNestedInput;
};
export type ReligionUncheckedUpdateManyWithoutPreferredByPreferencesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ReligionCountOutputType = {
    profiles: number;
    castes: number;
    denominations: number;
    preferredByPreferences: number;
};
export type ReligionCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    profiles?: boolean | ReligionCountOutputTypeCountProfilesArgs;
    castes?: boolean | ReligionCountOutputTypeCountCastesArgs;
    denominations?: boolean | ReligionCountOutputTypeCountDenominationsArgs;
    preferredByPreferences?: boolean | ReligionCountOutputTypeCountPreferredByPreferencesArgs;
};
export type ReligionCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReligionCountOutputTypeSelect<ExtArgs> | null;
};
export type ReligionCountOutputTypeCountProfilesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProfileWhereInput;
};
export type ReligionCountOutputTypeCountCastesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CasteWhereInput;
};
export type ReligionCountOutputTypeCountDenominationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DenominationWhereInput;
};
export type ReligionCountOutputTypeCountPreferredByPreferencesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PreferenceWhereInput;
};
export type ReligionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
    profiles?: boolean | Prisma.Religion$profilesArgs<ExtArgs>;
    castes?: boolean | Prisma.Religion$castesArgs<ExtArgs>;
    denominations?: boolean | Prisma.Religion$denominationsArgs<ExtArgs>;
    preferredByPreferences?: boolean | Prisma.Religion$preferredByPreferencesArgs<ExtArgs>;
    _count?: boolean | Prisma.ReligionCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["religion"]>;
export type ReligionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
}, ExtArgs["result"]["religion"]>;
export type ReligionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
}, ExtArgs["result"]["religion"]>;
export type ReligionSelectScalar = {
    id?: boolean;
    name?: boolean;
    slug?: boolean;
};
export type ReligionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "slug", ExtArgs["result"]["religion"]>;
export type ReligionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    profiles?: boolean | Prisma.Religion$profilesArgs<ExtArgs>;
    castes?: boolean | Prisma.Religion$castesArgs<ExtArgs>;
    denominations?: boolean | Prisma.Religion$denominationsArgs<ExtArgs>;
    preferredByPreferences?: boolean | Prisma.Religion$preferredByPreferencesArgs<ExtArgs>;
    _count?: boolean | Prisma.ReligionCountOutputTypeDefaultArgs<ExtArgs>;
};
export type ReligionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type ReligionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $ReligionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Religion";
    objects: {
        profiles: Prisma.$ProfilePayload<ExtArgs>[];
        castes: Prisma.$CastePayload<ExtArgs>[];
        denominations: Prisma.$DenominationPayload<ExtArgs>[];
        preferredByPreferences: Prisma.$PreferencePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        name: string;
        slug: string;
    }, ExtArgs["result"]["religion"]>;
    composites: {};
};
export type ReligionGetPayload<S extends boolean | null | undefined | ReligionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ReligionPayload, S>;
export type ReligionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ReligionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ReligionCountAggregateInputType | true;
};
export interface ReligionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Religion'];
        meta: {
            name: 'Religion';
        };
    };
    findUnique<T extends ReligionFindUniqueArgs>(args: Prisma.SelectSubset<T, ReligionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ReligionClient<runtime.Types.Result.GetResult<Prisma.$ReligionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ReligionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ReligionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ReligionClient<runtime.Types.Result.GetResult<Prisma.$ReligionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ReligionFindFirstArgs>(args?: Prisma.SelectSubset<T, ReligionFindFirstArgs<ExtArgs>>): Prisma.Prisma__ReligionClient<runtime.Types.Result.GetResult<Prisma.$ReligionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ReligionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ReligionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ReligionClient<runtime.Types.Result.GetResult<Prisma.$ReligionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ReligionFindManyArgs>(args?: Prisma.SelectSubset<T, ReligionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ReligionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ReligionCreateArgs>(args: Prisma.SelectSubset<T, ReligionCreateArgs<ExtArgs>>): Prisma.Prisma__ReligionClient<runtime.Types.Result.GetResult<Prisma.$ReligionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ReligionCreateManyArgs>(args?: Prisma.SelectSubset<T, ReligionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ReligionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ReligionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ReligionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ReligionDeleteArgs>(args: Prisma.SelectSubset<T, ReligionDeleteArgs<ExtArgs>>): Prisma.Prisma__ReligionClient<runtime.Types.Result.GetResult<Prisma.$ReligionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ReligionUpdateArgs>(args: Prisma.SelectSubset<T, ReligionUpdateArgs<ExtArgs>>): Prisma.Prisma__ReligionClient<runtime.Types.Result.GetResult<Prisma.$ReligionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ReligionDeleteManyArgs>(args?: Prisma.SelectSubset<T, ReligionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ReligionUpdateManyArgs>(args: Prisma.SelectSubset<T, ReligionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ReligionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ReligionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ReligionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ReligionUpsertArgs>(args: Prisma.SelectSubset<T, ReligionUpsertArgs<ExtArgs>>): Prisma.Prisma__ReligionClient<runtime.Types.Result.GetResult<Prisma.$ReligionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ReligionCountArgs>(args?: Prisma.Subset<T, ReligionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ReligionCountAggregateOutputType> : number>;
    aggregate<T extends ReligionAggregateArgs>(args: Prisma.Subset<T, ReligionAggregateArgs>): Prisma.PrismaPromise<GetReligionAggregateType<T>>;
    groupBy<T extends ReligionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ReligionGroupByArgs['orderBy'];
    } : {
        orderBy?: ReligionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ReligionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetReligionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ReligionFieldRefs;
}
export interface Prisma__ReligionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    profiles<T extends Prisma.Religion$profilesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Religion$profilesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    castes<T extends Prisma.Religion$castesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Religion$castesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CastePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    denominations<T extends Prisma.Religion$denominationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Religion$denominationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DenominationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    preferredByPreferences<T extends Prisma.Religion$preferredByPreferencesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Religion$preferredByPreferencesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PreferencePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ReligionFieldRefs {
    readonly id: Prisma.FieldRef<"Religion", 'Int'>;
    readonly name: Prisma.FieldRef<"Religion", 'String'>;
    readonly slug: Prisma.FieldRef<"Religion", 'String'>;
}
export type ReligionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReligionSelect<ExtArgs> | null;
    omit?: Prisma.ReligionOmit<ExtArgs> | null;
    include?: Prisma.ReligionInclude<ExtArgs> | null;
    where: Prisma.ReligionWhereUniqueInput;
};
export type ReligionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReligionSelect<ExtArgs> | null;
    omit?: Prisma.ReligionOmit<ExtArgs> | null;
    include?: Prisma.ReligionInclude<ExtArgs> | null;
    where: Prisma.ReligionWhereUniqueInput;
};
export type ReligionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReligionSelect<ExtArgs> | null;
    omit?: Prisma.ReligionOmit<ExtArgs> | null;
    include?: Prisma.ReligionInclude<ExtArgs> | null;
    where?: Prisma.ReligionWhereInput;
    orderBy?: Prisma.ReligionOrderByWithRelationInput | Prisma.ReligionOrderByWithRelationInput[];
    cursor?: Prisma.ReligionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ReligionScalarFieldEnum | Prisma.ReligionScalarFieldEnum[];
};
export type ReligionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReligionSelect<ExtArgs> | null;
    omit?: Prisma.ReligionOmit<ExtArgs> | null;
    include?: Prisma.ReligionInclude<ExtArgs> | null;
    where?: Prisma.ReligionWhereInput;
    orderBy?: Prisma.ReligionOrderByWithRelationInput | Prisma.ReligionOrderByWithRelationInput[];
    cursor?: Prisma.ReligionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ReligionScalarFieldEnum | Prisma.ReligionScalarFieldEnum[];
};
export type ReligionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReligionSelect<ExtArgs> | null;
    omit?: Prisma.ReligionOmit<ExtArgs> | null;
    include?: Prisma.ReligionInclude<ExtArgs> | null;
    where?: Prisma.ReligionWhereInput;
    orderBy?: Prisma.ReligionOrderByWithRelationInput | Prisma.ReligionOrderByWithRelationInput[];
    cursor?: Prisma.ReligionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ReligionScalarFieldEnum | Prisma.ReligionScalarFieldEnum[];
};
export type ReligionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReligionSelect<ExtArgs> | null;
    omit?: Prisma.ReligionOmit<ExtArgs> | null;
    include?: Prisma.ReligionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ReligionCreateInput, Prisma.ReligionUncheckedCreateInput>;
};
export type ReligionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ReligionCreateManyInput | Prisma.ReligionCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ReligionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReligionSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ReligionOmit<ExtArgs> | null;
    data: Prisma.ReligionCreateManyInput | Prisma.ReligionCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ReligionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReligionSelect<ExtArgs> | null;
    omit?: Prisma.ReligionOmit<ExtArgs> | null;
    include?: Prisma.ReligionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ReligionUpdateInput, Prisma.ReligionUncheckedUpdateInput>;
    where: Prisma.ReligionWhereUniqueInput;
};
export type ReligionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ReligionUpdateManyMutationInput, Prisma.ReligionUncheckedUpdateManyInput>;
    where?: Prisma.ReligionWhereInput;
    limit?: number;
};
export type ReligionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReligionSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ReligionOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ReligionUpdateManyMutationInput, Prisma.ReligionUncheckedUpdateManyInput>;
    where?: Prisma.ReligionWhereInput;
    limit?: number;
};
export type ReligionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReligionSelect<ExtArgs> | null;
    omit?: Prisma.ReligionOmit<ExtArgs> | null;
    include?: Prisma.ReligionInclude<ExtArgs> | null;
    where: Prisma.ReligionWhereUniqueInput;
    create: Prisma.XOR<Prisma.ReligionCreateInput, Prisma.ReligionUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ReligionUpdateInput, Prisma.ReligionUncheckedUpdateInput>;
};
export type ReligionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReligionSelect<ExtArgs> | null;
    omit?: Prisma.ReligionOmit<ExtArgs> | null;
    include?: Prisma.ReligionInclude<ExtArgs> | null;
    where: Prisma.ReligionWhereUniqueInput;
};
export type ReligionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ReligionWhereInput;
    limit?: number;
};
export type Religion$profilesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Religion$castesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CasteSelect<ExtArgs> | null;
    omit?: Prisma.CasteOmit<ExtArgs> | null;
    include?: Prisma.CasteInclude<ExtArgs> | null;
    where?: Prisma.CasteWhereInput;
    orderBy?: Prisma.CasteOrderByWithRelationInput | Prisma.CasteOrderByWithRelationInput[];
    cursor?: Prisma.CasteWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CasteScalarFieldEnum | Prisma.CasteScalarFieldEnum[];
};
export type Religion$denominationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DenominationSelect<ExtArgs> | null;
    omit?: Prisma.DenominationOmit<ExtArgs> | null;
    include?: Prisma.DenominationInclude<ExtArgs> | null;
    where?: Prisma.DenominationWhereInput;
    orderBy?: Prisma.DenominationOrderByWithRelationInput | Prisma.DenominationOrderByWithRelationInput[];
    cursor?: Prisma.DenominationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DenominationScalarFieldEnum | Prisma.DenominationScalarFieldEnum[];
};
export type Religion$preferredByPreferencesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ReligionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReligionSelect<ExtArgs> | null;
    omit?: Prisma.ReligionOmit<ExtArgs> | null;
    include?: Prisma.ReligionInclude<ExtArgs> | null;
};
export {};
