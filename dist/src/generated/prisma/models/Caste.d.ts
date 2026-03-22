import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
export type CasteModel = runtime.Types.Result.DefaultSelection<Prisma.$CastePayload>;
export type AggregateCaste = {
    _count: CasteCountAggregateOutputType | null;
    _avg: CasteAvgAggregateOutputType | null;
    _sum: CasteSumAggregateOutputType | null;
    _min: CasteMinAggregateOutputType | null;
    _max: CasteMaxAggregateOutputType | null;
};
export type CasteAvgAggregateOutputType = {
    id: number | null;
    religionId: number | null;
};
export type CasteSumAggregateOutputType = {
    id: number | null;
    religionId: number | null;
};
export type CasteMinAggregateOutputType = {
    id: number | null;
    name: string | null;
    slug: string | null;
    religionId: number | null;
};
export type CasteMaxAggregateOutputType = {
    id: number | null;
    name: string | null;
    slug: string | null;
    religionId: number | null;
};
export type CasteCountAggregateOutputType = {
    id: number;
    name: number;
    slug: number;
    religionId: number;
    _all: number;
};
export type CasteAvgAggregateInputType = {
    id?: true;
    religionId?: true;
};
export type CasteSumAggregateInputType = {
    id?: true;
    religionId?: true;
};
export type CasteMinAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
    religionId?: true;
};
export type CasteMaxAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
    religionId?: true;
};
export type CasteCountAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
    religionId?: true;
    _all?: true;
};
export type CasteAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CasteWhereInput;
    orderBy?: Prisma.CasteOrderByWithRelationInput | Prisma.CasteOrderByWithRelationInput[];
    cursor?: Prisma.CasteWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | CasteCountAggregateInputType;
    _avg?: CasteAvgAggregateInputType;
    _sum?: CasteSumAggregateInputType;
    _min?: CasteMinAggregateInputType;
    _max?: CasteMaxAggregateInputType;
};
export type GetCasteAggregateType<T extends CasteAggregateArgs> = {
    [P in keyof T & keyof AggregateCaste]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCaste[P]> : Prisma.GetScalarType<T[P], AggregateCaste[P]>;
};
export type CasteGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CasteWhereInput;
    orderBy?: Prisma.CasteOrderByWithAggregationInput | Prisma.CasteOrderByWithAggregationInput[];
    by: Prisma.CasteScalarFieldEnum[] | Prisma.CasteScalarFieldEnum;
    having?: Prisma.CasteScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CasteCountAggregateInputType | true;
    _avg?: CasteAvgAggregateInputType;
    _sum?: CasteSumAggregateInputType;
    _min?: CasteMinAggregateInputType;
    _max?: CasteMaxAggregateInputType;
};
export type CasteGroupByOutputType = {
    id: number;
    name: string;
    slug: string;
    religionId: number;
    _count: CasteCountAggregateOutputType | null;
    _avg: CasteAvgAggregateOutputType | null;
    _sum: CasteSumAggregateOutputType | null;
    _min: CasteMinAggregateOutputType | null;
    _max: CasteMaxAggregateOutputType | null;
};
type GetCasteGroupByPayload<T extends CasteGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CasteGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CasteGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CasteGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CasteGroupByOutputType[P]>;
}>>;
export type CasteWhereInput = {
    AND?: Prisma.CasteWhereInput | Prisma.CasteWhereInput[];
    OR?: Prisma.CasteWhereInput[];
    NOT?: Prisma.CasteWhereInput | Prisma.CasteWhereInput[];
    id?: Prisma.IntFilter<"Caste"> | number;
    name?: Prisma.StringFilter<"Caste"> | string;
    slug?: Prisma.StringFilter<"Caste"> | string;
    religionId?: Prisma.IntFilter<"Caste"> | number;
    religion?: Prisma.XOR<Prisma.ReligionScalarRelationFilter, Prisma.ReligionWhereInput>;
    profiles?: Prisma.ProfileListRelationFilter;
    preferredByPreferences?: Prisma.PreferenceListRelationFilter;
};
export type CasteOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    religionId?: Prisma.SortOrder;
    religion?: Prisma.ReligionOrderByWithRelationInput;
    profiles?: Prisma.ProfileOrderByRelationAggregateInput;
    preferredByPreferences?: Prisma.PreferenceOrderByRelationAggregateInput;
};
export type CasteWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    slug?: string;
    name_religionId?: Prisma.CasteNameReligionIdCompoundUniqueInput;
    AND?: Prisma.CasteWhereInput | Prisma.CasteWhereInput[];
    OR?: Prisma.CasteWhereInput[];
    NOT?: Prisma.CasteWhereInput | Prisma.CasteWhereInput[];
    name?: Prisma.StringFilter<"Caste"> | string;
    religionId?: Prisma.IntFilter<"Caste"> | number;
    religion?: Prisma.XOR<Prisma.ReligionScalarRelationFilter, Prisma.ReligionWhereInput>;
    profiles?: Prisma.ProfileListRelationFilter;
    preferredByPreferences?: Prisma.PreferenceListRelationFilter;
}, "id" | "slug" | "name_religionId">;
export type CasteOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    religionId?: Prisma.SortOrder;
    _count?: Prisma.CasteCountOrderByAggregateInput;
    _avg?: Prisma.CasteAvgOrderByAggregateInput;
    _max?: Prisma.CasteMaxOrderByAggregateInput;
    _min?: Prisma.CasteMinOrderByAggregateInput;
    _sum?: Prisma.CasteSumOrderByAggregateInput;
};
export type CasteScalarWhereWithAggregatesInput = {
    AND?: Prisma.CasteScalarWhereWithAggregatesInput | Prisma.CasteScalarWhereWithAggregatesInput[];
    OR?: Prisma.CasteScalarWhereWithAggregatesInput[];
    NOT?: Prisma.CasteScalarWhereWithAggregatesInput | Prisma.CasteScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Caste"> | number;
    name?: Prisma.StringWithAggregatesFilter<"Caste"> | string;
    slug?: Prisma.StringWithAggregatesFilter<"Caste"> | string;
    religionId?: Prisma.IntWithAggregatesFilter<"Caste"> | number;
};
export type CasteCreateInput = {
    name: string;
    slug: string;
    religion: Prisma.ReligionCreateNestedOneWithoutCastesInput;
    profiles?: Prisma.ProfileCreateNestedManyWithoutCasteInput;
    preferredByPreferences?: Prisma.PreferenceCreateNestedManyWithoutCastesInput;
};
export type CasteUncheckedCreateInput = {
    id?: number;
    name: string;
    slug: string;
    religionId: number;
    profiles?: Prisma.ProfileUncheckedCreateNestedManyWithoutCasteInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedCreateNestedManyWithoutCastesInput;
};
export type CasteUpdateInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    religion?: Prisma.ReligionUpdateOneRequiredWithoutCastesNestedInput;
    profiles?: Prisma.ProfileUpdateManyWithoutCasteNestedInput;
    preferredByPreferences?: Prisma.PreferenceUpdateManyWithoutCastesNestedInput;
};
export type CasteUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    religionId?: Prisma.IntFieldUpdateOperationsInput | number;
    profiles?: Prisma.ProfileUncheckedUpdateManyWithoutCasteNestedInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedUpdateManyWithoutCastesNestedInput;
};
export type CasteCreateManyInput = {
    id?: number;
    name: string;
    slug: string;
    religionId: number;
};
export type CasteUpdateManyMutationInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type CasteUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    religionId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type CasteListRelationFilter = {
    every?: Prisma.CasteWhereInput;
    some?: Prisma.CasteWhereInput;
    none?: Prisma.CasteWhereInput;
};
export type CasteOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type CasteNameReligionIdCompoundUniqueInput = {
    name: string;
    religionId: number;
};
export type CasteCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    religionId?: Prisma.SortOrder;
};
export type CasteAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    religionId?: Prisma.SortOrder;
};
export type CasteMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    religionId?: Prisma.SortOrder;
};
export type CasteMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    religionId?: Prisma.SortOrder;
};
export type CasteSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    religionId?: Prisma.SortOrder;
};
export type CasteNullableScalarRelationFilter = {
    is?: Prisma.CasteWhereInput | null;
    isNot?: Prisma.CasteWhereInput | null;
};
export type CasteCreateNestedManyWithoutReligionInput = {
    create?: Prisma.XOR<Prisma.CasteCreateWithoutReligionInput, Prisma.CasteUncheckedCreateWithoutReligionInput> | Prisma.CasteCreateWithoutReligionInput[] | Prisma.CasteUncheckedCreateWithoutReligionInput[];
    connectOrCreate?: Prisma.CasteCreateOrConnectWithoutReligionInput | Prisma.CasteCreateOrConnectWithoutReligionInput[];
    createMany?: Prisma.CasteCreateManyReligionInputEnvelope;
    connect?: Prisma.CasteWhereUniqueInput | Prisma.CasteWhereUniqueInput[];
};
export type CasteUncheckedCreateNestedManyWithoutReligionInput = {
    create?: Prisma.XOR<Prisma.CasteCreateWithoutReligionInput, Prisma.CasteUncheckedCreateWithoutReligionInput> | Prisma.CasteCreateWithoutReligionInput[] | Prisma.CasteUncheckedCreateWithoutReligionInput[];
    connectOrCreate?: Prisma.CasteCreateOrConnectWithoutReligionInput | Prisma.CasteCreateOrConnectWithoutReligionInput[];
    createMany?: Prisma.CasteCreateManyReligionInputEnvelope;
    connect?: Prisma.CasteWhereUniqueInput | Prisma.CasteWhereUniqueInput[];
};
export type CasteUpdateManyWithoutReligionNestedInput = {
    create?: Prisma.XOR<Prisma.CasteCreateWithoutReligionInput, Prisma.CasteUncheckedCreateWithoutReligionInput> | Prisma.CasteCreateWithoutReligionInput[] | Prisma.CasteUncheckedCreateWithoutReligionInput[];
    connectOrCreate?: Prisma.CasteCreateOrConnectWithoutReligionInput | Prisma.CasteCreateOrConnectWithoutReligionInput[];
    upsert?: Prisma.CasteUpsertWithWhereUniqueWithoutReligionInput | Prisma.CasteUpsertWithWhereUniqueWithoutReligionInput[];
    createMany?: Prisma.CasteCreateManyReligionInputEnvelope;
    set?: Prisma.CasteWhereUniqueInput | Prisma.CasteWhereUniqueInput[];
    disconnect?: Prisma.CasteWhereUniqueInput | Prisma.CasteWhereUniqueInput[];
    delete?: Prisma.CasteWhereUniqueInput | Prisma.CasteWhereUniqueInput[];
    connect?: Prisma.CasteWhereUniqueInput | Prisma.CasteWhereUniqueInput[];
    update?: Prisma.CasteUpdateWithWhereUniqueWithoutReligionInput | Prisma.CasteUpdateWithWhereUniqueWithoutReligionInput[];
    updateMany?: Prisma.CasteUpdateManyWithWhereWithoutReligionInput | Prisma.CasteUpdateManyWithWhereWithoutReligionInput[];
    deleteMany?: Prisma.CasteScalarWhereInput | Prisma.CasteScalarWhereInput[];
};
export type CasteUncheckedUpdateManyWithoutReligionNestedInput = {
    create?: Prisma.XOR<Prisma.CasteCreateWithoutReligionInput, Prisma.CasteUncheckedCreateWithoutReligionInput> | Prisma.CasteCreateWithoutReligionInput[] | Prisma.CasteUncheckedCreateWithoutReligionInput[];
    connectOrCreate?: Prisma.CasteCreateOrConnectWithoutReligionInput | Prisma.CasteCreateOrConnectWithoutReligionInput[];
    upsert?: Prisma.CasteUpsertWithWhereUniqueWithoutReligionInput | Prisma.CasteUpsertWithWhereUniqueWithoutReligionInput[];
    createMany?: Prisma.CasteCreateManyReligionInputEnvelope;
    set?: Prisma.CasteWhereUniqueInput | Prisma.CasteWhereUniqueInput[];
    disconnect?: Prisma.CasteWhereUniqueInput | Prisma.CasteWhereUniqueInput[];
    delete?: Prisma.CasteWhereUniqueInput | Prisma.CasteWhereUniqueInput[];
    connect?: Prisma.CasteWhereUniqueInput | Prisma.CasteWhereUniqueInput[];
    update?: Prisma.CasteUpdateWithWhereUniqueWithoutReligionInput | Prisma.CasteUpdateWithWhereUniqueWithoutReligionInput[];
    updateMany?: Prisma.CasteUpdateManyWithWhereWithoutReligionInput | Prisma.CasteUpdateManyWithWhereWithoutReligionInput[];
    deleteMany?: Prisma.CasteScalarWhereInput | Prisma.CasteScalarWhereInput[];
};
export type CasteCreateNestedOneWithoutProfilesInput = {
    create?: Prisma.XOR<Prisma.CasteCreateWithoutProfilesInput, Prisma.CasteUncheckedCreateWithoutProfilesInput>;
    connectOrCreate?: Prisma.CasteCreateOrConnectWithoutProfilesInput;
    connect?: Prisma.CasteWhereUniqueInput;
};
export type CasteUpdateOneWithoutProfilesNestedInput = {
    create?: Prisma.XOR<Prisma.CasteCreateWithoutProfilesInput, Prisma.CasteUncheckedCreateWithoutProfilesInput>;
    connectOrCreate?: Prisma.CasteCreateOrConnectWithoutProfilesInput;
    upsert?: Prisma.CasteUpsertWithoutProfilesInput;
    disconnect?: Prisma.CasteWhereInput | boolean;
    delete?: Prisma.CasteWhereInput | boolean;
    connect?: Prisma.CasteWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CasteUpdateToOneWithWhereWithoutProfilesInput, Prisma.CasteUpdateWithoutProfilesInput>, Prisma.CasteUncheckedUpdateWithoutProfilesInput>;
};
export type CasteCreateNestedManyWithoutPreferredByPreferencesInput = {
    create?: Prisma.XOR<Prisma.CasteCreateWithoutPreferredByPreferencesInput, Prisma.CasteUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.CasteCreateWithoutPreferredByPreferencesInput[] | Prisma.CasteUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.CasteCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.CasteCreateOrConnectWithoutPreferredByPreferencesInput[];
    connect?: Prisma.CasteWhereUniqueInput | Prisma.CasteWhereUniqueInput[];
};
export type CasteUncheckedCreateNestedManyWithoutPreferredByPreferencesInput = {
    create?: Prisma.XOR<Prisma.CasteCreateWithoutPreferredByPreferencesInput, Prisma.CasteUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.CasteCreateWithoutPreferredByPreferencesInput[] | Prisma.CasteUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.CasteCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.CasteCreateOrConnectWithoutPreferredByPreferencesInput[];
    connect?: Prisma.CasteWhereUniqueInput | Prisma.CasteWhereUniqueInput[];
};
export type CasteUpdateManyWithoutPreferredByPreferencesNestedInput = {
    create?: Prisma.XOR<Prisma.CasteCreateWithoutPreferredByPreferencesInput, Prisma.CasteUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.CasteCreateWithoutPreferredByPreferencesInput[] | Prisma.CasteUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.CasteCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.CasteCreateOrConnectWithoutPreferredByPreferencesInput[];
    upsert?: Prisma.CasteUpsertWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.CasteUpsertWithWhereUniqueWithoutPreferredByPreferencesInput[];
    set?: Prisma.CasteWhereUniqueInput | Prisma.CasteWhereUniqueInput[];
    disconnect?: Prisma.CasteWhereUniqueInput | Prisma.CasteWhereUniqueInput[];
    delete?: Prisma.CasteWhereUniqueInput | Prisma.CasteWhereUniqueInput[];
    connect?: Prisma.CasteWhereUniqueInput | Prisma.CasteWhereUniqueInput[];
    update?: Prisma.CasteUpdateWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.CasteUpdateWithWhereUniqueWithoutPreferredByPreferencesInput[];
    updateMany?: Prisma.CasteUpdateManyWithWhereWithoutPreferredByPreferencesInput | Prisma.CasteUpdateManyWithWhereWithoutPreferredByPreferencesInput[];
    deleteMany?: Prisma.CasteScalarWhereInput | Prisma.CasteScalarWhereInput[];
};
export type CasteUncheckedUpdateManyWithoutPreferredByPreferencesNestedInput = {
    create?: Prisma.XOR<Prisma.CasteCreateWithoutPreferredByPreferencesInput, Prisma.CasteUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.CasteCreateWithoutPreferredByPreferencesInput[] | Prisma.CasteUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.CasteCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.CasteCreateOrConnectWithoutPreferredByPreferencesInput[];
    upsert?: Prisma.CasteUpsertWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.CasteUpsertWithWhereUniqueWithoutPreferredByPreferencesInput[];
    set?: Prisma.CasteWhereUniqueInput | Prisma.CasteWhereUniqueInput[];
    disconnect?: Prisma.CasteWhereUniqueInput | Prisma.CasteWhereUniqueInput[];
    delete?: Prisma.CasteWhereUniqueInput | Prisma.CasteWhereUniqueInput[];
    connect?: Prisma.CasteWhereUniqueInput | Prisma.CasteWhereUniqueInput[];
    update?: Prisma.CasteUpdateWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.CasteUpdateWithWhereUniqueWithoutPreferredByPreferencesInput[];
    updateMany?: Prisma.CasteUpdateManyWithWhereWithoutPreferredByPreferencesInput | Prisma.CasteUpdateManyWithWhereWithoutPreferredByPreferencesInput[];
    deleteMany?: Prisma.CasteScalarWhereInput | Prisma.CasteScalarWhereInput[];
};
export type CasteCreateWithoutReligionInput = {
    name: string;
    slug: string;
    profiles?: Prisma.ProfileCreateNestedManyWithoutCasteInput;
    preferredByPreferences?: Prisma.PreferenceCreateNestedManyWithoutCastesInput;
};
export type CasteUncheckedCreateWithoutReligionInput = {
    id?: number;
    name: string;
    slug: string;
    profiles?: Prisma.ProfileUncheckedCreateNestedManyWithoutCasteInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedCreateNestedManyWithoutCastesInput;
};
export type CasteCreateOrConnectWithoutReligionInput = {
    where: Prisma.CasteWhereUniqueInput;
    create: Prisma.XOR<Prisma.CasteCreateWithoutReligionInput, Prisma.CasteUncheckedCreateWithoutReligionInput>;
};
export type CasteCreateManyReligionInputEnvelope = {
    data: Prisma.CasteCreateManyReligionInput | Prisma.CasteCreateManyReligionInput[];
    skipDuplicates?: boolean;
};
export type CasteUpsertWithWhereUniqueWithoutReligionInput = {
    where: Prisma.CasteWhereUniqueInput;
    update: Prisma.XOR<Prisma.CasteUpdateWithoutReligionInput, Prisma.CasteUncheckedUpdateWithoutReligionInput>;
    create: Prisma.XOR<Prisma.CasteCreateWithoutReligionInput, Prisma.CasteUncheckedCreateWithoutReligionInput>;
};
export type CasteUpdateWithWhereUniqueWithoutReligionInput = {
    where: Prisma.CasteWhereUniqueInput;
    data: Prisma.XOR<Prisma.CasteUpdateWithoutReligionInput, Prisma.CasteUncheckedUpdateWithoutReligionInput>;
};
export type CasteUpdateManyWithWhereWithoutReligionInput = {
    where: Prisma.CasteScalarWhereInput;
    data: Prisma.XOR<Prisma.CasteUpdateManyMutationInput, Prisma.CasteUncheckedUpdateManyWithoutReligionInput>;
};
export type CasteScalarWhereInput = {
    AND?: Prisma.CasteScalarWhereInput | Prisma.CasteScalarWhereInput[];
    OR?: Prisma.CasteScalarWhereInput[];
    NOT?: Prisma.CasteScalarWhereInput | Prisma.CasteScalarWhereInput[];
    id?: Prisma.IntFilter<"Caste"> | number;
    name?: Prisma.StringFilter<"Caste"> | string;
    slug?: Prisma.StringFilter<"Caste"> | string;
    religionId?: Prisma.IntFilter<"Caste"> | number;
};
export type CasteCreateWithoutProfilesInput = {
    name: string;
    slug: string;
    religion: Prisma.ReligionCreateNestedOneWithoutCastesInput;
    preferredByPreferences?: Prisma.PreferenceCreateNestedManyWithoutCastesInput;
};
export type CasteUncheckedCreateWithoutProfilesInput = {
    id?: number;
    name: string;
    slug: string;
    religionId: number;
    preferredByPreferences?: Prisma.PreferenceUncheckedCreateNestedManyWithoutCastesInput;
};
export type CasteCreateOrConnectWithoutProfilesInput = {
    where: Prisma.CasteWhereUniqueInput;
    create: Prisma.XOR<Prisma.CasteCreateWithoutProfilesInput, Prisma.CasteUncheckedCreateWithoutProfilesInput>;
};
export type CasteUpsertWithoutProfilesInput = {
    update: Prisma.XOR<Prisma.CasteUpdateWithoutProfilesInput, Prisma.CasteUncheckedUpdateWithoutProfilesInput>;
    create: Prisma.XOR<Prisma.CasteCreateWithoutProfilesInput, Prisma.CasteUncheckedCreateWithoutProfilesInput>;
    where?: Prisma.CasteWhereInput;
};
export type CasteUpdateToOneWithWhereWithoutProfilesInput = {
    where?: Prisma.CasteWhereInput;
    data: Prisma.XOR<Prisma.CasteUpdateWithoutProfilesInput, Prisma.CasteUncheckedUpdateWithoutProfilesInput>;
};
export type CasteUpdateWithoutProfilesInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    religion?: Prisma.ReligionUpdateOneRequiredWithoutCastesNestedInput;
    preferredByPreferences?: Prisma.PreferenceUpdateManyWithoutCastesNestedInput;
};
export type CasteUncheckedUpdateWithoutProfilesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    religionId?: Prisma.IntFieldUpdateOperationsInput | number;
    preferredByPreferences?: Prisma.PreferenceUncheckedUpdateManyWithoutCastesNestedInput;
};
export type CasteCreateWithoutPreferredByPreferencesInput = {
    name: string;
    slug: string;
    religion: Prisma.ReligionCreateNestedOneWithoutCastesInput;
    profiles?: Prisma.ProfileCreateNestedManyWithoutCasteInput;
};
export type CasteUncheckedCreateWithoutPreferredByPreferencesInput = {
    id?: number;
    name: string;
    slug: string;
    religionId: number;
    profiles?: Prisma.ProfileUncheckedCreateNestedManyWithoutCasteInput;
};
export type CasteCreateOrConnectWithoutPreferredByPreferencesInput = {
    where: Prisma.CasteWhereUniqueInput;
    create: Prisma.XOR<Prisma.CasteCreateWithoutPreferredByPreferencesInput, Prisma.CasteUncheckedCreateWithoutPreferredByPreferencesInput>;
};
export type CasteUpsertWithWhereUniqueWithoutPreferredByPreferencesInput = {
    where: Prisma.CasteWhereUniqueInput;
    update: Prisma.XOR<Prisma.CasteUpdateWithoutPreferredByPreferencesInput, Prisma.CasteUncheckedUpdateWithoutPreferredByPreferencesInput>;
    create: Prisma.XOR<Prisma.CasteCreateWithoutPreferredByPreferencesInput, Prisma.CasteUncheckedCreateWithoutPreferredByPreferencesInput>;
};
export type CasteUpdateWithWhereUniqueWithoutPreferredByPreferencesInput = {
    where: Prisma.CasteWhereUniqueInput;
    data: Prisma.XOR<Prisma.CasteUpdateWithoutPreferredByPreferencesInput, Prisma.CasteUncheckedUpdateWithoutPreferredByPreferencesInput>;
};
export type CasteUpdateManyWithWhereWithoutPreferredByPreferencesInput = {
    where: Prisma.CasteScalarWhereInput;
    data: Prisma.XOR<Prisma.CasteUpdateManyMutationInput, Prisma.CasteUncheckedUpdateManyWithoutPreferredByPreferencesInput>;
};
export type CasteCreateManyReligionInput = {
    id?: number;
    name: string;
    slug: string;
};
export type CasteUpdateWithoutReligionInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    profiles?: Prisma.ProfileUpdateManyWithoutCasteNestedInput;
    preferredByPreferences?: Prisma.PreferenceUpdateManyWithoutCastesNestedInput;
};
export type CasteUncheckedUpdateWithoutReligionInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    profiles?: Prisma.ProfileUncheckedUpdateManyWithoutCasteNestedInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedUpdateManyWithoutCastesNestedInput;
};
export type CasteUncheckedUpdateManyWithoutReligionInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type CasteUpdateWithoutPreferredByPreferencesInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    religion?: Prisma.ReligionUpdateOneRequiredWithoutCastesNestedInput;
    profiles?: Prisma.ProfileUpdateManyWithoutCasteNestedInput;
};
export type CasteUncheckedUpdateWithoutPreferredByPreferencesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    religionId?: Prisma.IntFieldUpdateOperationsInput | number;
    profiles?: Prisma.ProfileUncheckedUpdateManyWithoutCasteNestedInput;
};
export type CasteUncheckedUpdateManyWithoutPreferredByPreferencesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    religionId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type CasteCountOutputType = {
    profiles: number;
    preferredByPreferences: number;
};
export type CasteCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    profiles?: boolean | CasteCountOutputTypeCountProfilesArgs;
    preferredByPreferences?: boolean | CasteCountOutputTypeCountPreferredByPreferencesArgs;
};
export type CasteCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CasteCountOutputTypeSelect<ExtArgs> | null;
};
export type CasteCountOutputTypeCountProfilesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProfileWhereInput;
};
export type CasteCountOutputTypeCountPreferredByPreferencesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PreferenceWhereInput;
};
export type CasteSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
    religionId?: boolean;
    religion?: boolean | Prisma.ReligionDefaultArgs<ExtArgs>;
    profiles?: boolean | Prisma.Caste$profilesArgs<ExtArgs>;
    preferredByPreferences?: boolean | Prisma.Caste$preferredByPreferencesArgs<ExtArgs>;
    _count?: boolean | Prisma.CasteCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["caste"]>;
export type CasteSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
    religionId?: boolean;
    religion?: boolean | Prisma.ReligionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["caste"]>;
export type CasteSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
    religionId?: boolean;
    religion?: boolean | Prisma.ReligionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["caste"]>;
export type CasteSelectScalar = {
    id?: boolean;
    name?: boolean;
    slug?: boolean;
    religionId?: boolean;
};
export type CasteOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "slug" | "religionId", ExtArgs["result"]["caste"]>;
export type CasteInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    religion?: boolean | Prisma.ReligionDefaultArgs<ExtArgs>;
    profiles?: boolean | Prisma.Caste$profilesArgs<ExtArgs>;
    preferredByPreferences?: boolean | Prisma.Caste$preferredByPreferencesArgs<ExtArgs>;
    _count?: boolean | Prisma.CasteCountOutputTypeDefaultArgs<ExtArgs>;
};
export type CasteIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    religion?: boolean | Prisma.ReligionDefaultArgs<ExtArgs>;
};
export type CasteIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    religion?: boolean | Prisma.ReligionDefaultArgs<ExtArgs>;
};
export type $CastePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Caste";
    objects: {
        religion: Prisma.$ReligionPayload<ExtArgs>;
        profiles: Prisma.$ProfilePayload<ExtArgs>[];
        preferredByPreferences: Prisma.$PreferencePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        name: string;
        slug: string;
        religionId: number;
    }, ExtArgs["result"]["caste"]>;
    composites: {};
};
export type CasteGetPayload<S extends boolean | null | undefined | CasteDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$CastePayload, S>;
export type CasteCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<CasteFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CasteCountAggregateInputType | true;
};
export interface CasteDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Caste'];
        meta: {
            name: 'Caste';
        };
    };
    findUnique<T extends CasteFindUniqueArgs>(args: Prisma.SelectSubset<T, CasteFindUniqueArgs<ExtArgs>>): Prisma.Prisma__CasteClient<runtime.Types.Result.GetResult<Prisma.$CastePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends CasteFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, CasteFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__CasteClient<runtime.Types.Result.GetResult<Prisma.$CastePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends CasteFindFirstArgs>(args?: Prisma.SelectSubset<T, CasteFindFirstArgs<ExtArgs>>): Prisma.Prisma__CasteClient<runtime.Types.Result.GetResult<Prisma.$CastePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends CasteFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, CasteFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__CasteClient<runtime.Types.Result.GetResult<Prisma.$CastePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends CasteFindManyArgs>(args?: Prisma.SelectSubset<T, CasteFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CastePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends CasteCreateArgs>(args: Prisma.SelectSubset<T, CasteCreateArgs<ExtArgs>>): Prisma.Prisma__CasteClient<runtime.Types.Result.GetResult<Prisma.$CastePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends CasteCreateManyArgs>(args?: Prisma.SelectSubset<T, CasteCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends CasteCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, CasteCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CastePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends CasteDeleteArgs>(args: Prisma.SelectSubset<T, CasteDeleteArgs<ExtArgs>>): Prisma.Prisma__CasteClient<runtime.Types.Result.GetResult<Prisma.$CastePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends CasteUpdateArgs>(args: Prisma.SelectSubset<T, CasteUpdateArgs<ExtArgs>>): Prisma.Prisma__CasteClient<runtime.Types.Result.GetResult<Prisma.$CastePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends CasteDeleteManyArgs>(args?: Prisma.SelectSubset<T, CasteDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends CasteUpdateManyArgs>(args: Prisma.SelectSubset<T, CasteUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends CasteUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, CasteUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CastePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends CasteUpsertArgs>(args: Prisma.SelectSubset<T, CasteUpsertArgs<ExtArgs>>): Prisma.Prisma__CasteClient<runtime.Types.Result.GetResult<Prisma.$CastePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends CasteCountArgs>(args?: Prisma.Subset<T, CasteCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CasteCountAggregateOutputType> : number>;
    aggregate<T extends CasteAggregateArgs>(args: Prisma.Subset<T, CasteAggregateArgs>): Prisma.PrismaPromise<GetCasteAggregateType<T>>;
    groupBy<T extends CasteGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: CasteGroupByArgs['orderBy'];
    } : {
        orderBy?: CasteGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, CasteGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCasteGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: CasteFieldRefs;
}
export interface Prisma__CasteClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    religion<T extends Prisma.ReligionDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ReligionDefaultArgs<ExtArgs>>): Prisma.Prisma__ReligionClient<runtime.Types.Result.GetResult<Prisma.$ReligionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    profiles<T extends Prisma.Caste$profilesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Caste$profilesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    preferredByPreferences<T extends Prisma.Caste$preferredByPreferencesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Caste$preferredByPreferencesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PreferencePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface CasteFieldRefs {
    readonly id: Prisma.FieldRef<"Caste", 'Int'>;
    readonly name: Prisma.FieldRef<"Caste", 'String'>;
    readonly slug: Prisma.FieldRef<"Caste", 'String'>;
    readonly religionId: Prisma.FieldRef<"Caste", 'Int'>;
}
export type CasteFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CasteSelect<ExtArgs> | null;
    omit?: Prisma.CasteOmit<ExtArgs> | null;
    include?: Prisma.CasteInclude<ExtArgs> | null;
    where: Prisma.CasteWhereUniqueInput;
};
export type CasteFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CasteSelect<ExtArgs> | null;
    omit?: Prisma.CasteOmit<ExtArgs> | null;
    include?: Prisma.CasteInclude<ExtArgs> | null;
    where: Prisma.CasteWhereUniqueInput;
};
export type CasteFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type CasteFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type CasteFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type CasteCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CasteSelect<ExtArgs> | null;
    omit?: Prisma.CasteOmit<ExtArgs> | null;
    include?: Prisma.CasteInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CasteCreateInput, Prisma.CasteUncheckedCreateInput>;
};
export type CasteCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.CasteCreateManyInput | Prisma.CasteCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CasteCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CasteSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CasteOmit<ExtArgs> | null;
    data: Prisma.CasteCreateManyInput | Prisma.CasteCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.CasteIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type CasteUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CasteSelect<ExtArgs> | null;
    omit?: Prisma.CasteOmit<ExtArgs> | null;
    include?: Prisma.CasteInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CasteUpdateInput, Prisma.CasteUncheckedUpdateInput>;
    where: Prisma.CasteWhereUniqueInput;
};
export type CasteUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.CasteUpdateManyMutationInput, Prisma.CasteUncheckedUpdateManyInput>;
    where?: Prisma.CasteWhereInput;
    limit?: number;
};
export type CasteUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CasteSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CasteOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CasteUpdateManyMutationInput, Prisma.CasteUncheckedUpdateManyInput>;
    where?: Prisma.CasteWhereInput;
    limit?: number;
    include?: Prisma.CasteIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type CasteUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CasteSelect<ExtArgs> | null;
    omit?: Prisma.CasteOmit<ExtArgs> | null;
    include?: Prisma.CasteInclude<ExtArgs> | null;
    where: Prisma.CasteWhereUniqueInput;
    create: Prisma.XOR<Prisma.CasteCreateInput, Prisma.CasteUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.CasteUpdateInput, Prisma.CasteUncheckedUpdateInput>;
};
export type CasteDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CasteSelect<ExtArgs> | null;
    omit?: Prisma.CasteOmit<ExtArgs> | null;
    include?: Prisma.CasteInclude<ExtArgs> | null;
    where: Prisma.CasteWhereUniqueInput;
};
export type CasteDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CasteWhereInput;
    limit?: number;
};
export type Caste$profilesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Caste$preferredByPreferencesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type CasteDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CasteSelect<ExtArgs> | null;
    omit?: Prisma.CasteOmit<ExtArgs> | null;
    include?: Prisma.CasteInclude<ExtArgs> | null;
};
export {};
