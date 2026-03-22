import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
export type DenominationModel = runtime.Types.Result.DefaultSelection<Prisma.$DenominationPayload>;
export type AggregateDenomination = {
    _count: DenominationCountAggregateOutputType | null;
    _avg: DenominationAvgAggregateOutputType | null;
    _sum: DenominationSumAggregateOutputType | null;
    _min: DenominationMinAggregateOutputType | null;
    _max: DenominationMaxAggregateOutputType | null;
};
export type DenominationAvgAggregateOutputType = {
    id: number | null;
    religionId: number | null;
};
export type DenominationSumAggregateOutputType = {
    id: number | null;
    religionId: number | null;
};
export type DenominationMinAggregateOutputType = {
    id: number | null;
    name: string | null;
    slug: string | null;
    religionId: number | null;
};
export type DenominationMaxAggregateOutputType = {
    id: number | null;
    name: string | null;
    slug: string | null;
    religionId: number | null;
};
export type DenominationCountAggregateOutputType = {
    id: number;
    name: number;
    slug: number;
    religionId: number;
    _all: number;
};
export type DenominationAvgAggregateInputType = {
    id?: true;
    religionId?: true;
};
export type DenominationSumAggregateInputType = {
    id?: true;
    religionId?: true;
};
export type DenominationMinAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
    religionId?: true;
};
export type DenominationMaxAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
    religionId?: true;
};
export type DenominationCountAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
    religionId?: true;
    _all?: true;
};
export type DenominationAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DenominationWhereInput;
    orderBy?: Prisma.DenominationOrderByWithRelationInput | Prisma.DenominationOrderByWithRelationInput[];
    cursor?: Prisma.DenominationWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | DenominationCountAggregateInputType;
    _avg?: DenominationAvgAggregateInputType;
    _sum?: DenominationSumAggregateInputType;
    _min?: DenominationMinAggregateInputType;
    _max?: DenominationMaxAggregateInputType;
};
export type GetDenominationAggregateType<T extends DenominationAggregateArgs> = {
    [P in keyof T & keyof AggregateDenomination]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateDenomination[P]> : Prisma.GetScalarType<T[P], AggregateDenomination[P]>;
};
export type DenominationGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DenominationWhereInput;
    orderBy?: Prisma.DenominationOrderByWithAggregationInput | Prisma.DenominationOrderByWithAggregationInput[];
    by: Prisma.DenominationScalarFieldEnum[] | Prisma.DenominationScalarFieldEnum;
    having?: Prisma.DenominationScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: DenominationCountAggregateInputType | true;
    _avg?: DenominationAvgAggregateInputType;
    _sum?: DenominationSumAggregateInputType;
    _min?: DenominationMinAggregateInputType;
    _max?: DenominationMaxAggregateInputType;
};
export type DenominationGroupByOutputType = {
    id: number;
    name: string;
    slug: string;
    religionId: number;
    _count: DenominationCountAggregateOutputType | null;
    _avg: DenominationAvgAggregateOutputType | null;
    _sum: DenominationSumAggregateOutputType | null;
    _min: DenominationMinAggregateOutputType | null;
    _max: DenominationMaxAggregateOutputType | null;
};
type GetDenominationGroupByPayload<T extends DenominationGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<DenominationGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof DenominationGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], DenominationGroupByOutputType[P]> : Prisma.GetScalarType<T[P], DenominationGroupByOutputType[P]>;
}>>;
export type DenominationWhereInput = {
    AND?: Prisma.DenominationWhereInput | Prisma.DenominationWhereInput[];
    OR?: Prisma.DenominationWhereInput[];
    NOT?: Prisma.DenominationWhereInput | Prisma.DenominationWhereInput[];
    id?: Prisma.IntFilter<"Denomination"> | number;
    name?: Prisma.StringFilter<"Denomination"> | string;
    slug?: Prisma.StringFilter<"Denomination"> | string;
    religionId?: Prisma.IntFilter<"Denomination"> | number;
    religion?: Prisma.XOR<Prisma.ReligionScalarRelationFilter, Prisma.ReligionWhereInput>;
    profiles?: Prisma.ProfileListRelationFilter;
    preferredByPreferences?: Prisma.PreferenceListRelationFilter;
};
export type DenominationOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    religionId?: Prisma.SortOrder;
    religion?: Prisma.ReligionOrderByWithRelationInput;
    profiles?: Prisma.ProfileOrderByRelationAggregateInput;
    preferredByPreferences?: Prisma.PreferenceOrderByRelationAggregateInput;
};
export type DenominationWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    name?: string;
    slug?: string;
    AND?: Prisma.DenominationWhereInput | Prisma.DenominationWhereInput[];
    OR?: Prisma.DenominationWhereInput[];
    NOT?: Prisma.DenominationWhereInput | Prisma.DenominationWhereInput[];
    religionId?: Prisma.IntFilter<"Denomination"> | number;
    religion?: Prisma.XOR<Prisma.ReligionScalarRelationFilter, Prisma.ReligionWhereInput>;
    profiles?: Prisma.ProfileListRelationFilter;
    preferredByPreferences?: Prisma.PreferenceListRelationFilter;
}, "id" | "name" | "slug">;
export type DenominationOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    religionId?: Prisma.SortOrder;
    _count?: Prisma.DenominationCountOrderByAggregateInput;
    _avg?: Prisma.DenominationAvgOrderByAggregateInput;
    _max?: Prisma.DenominationMaxOrderByAggregateInput;
    _min?: Prisma.DenominationMinOrderByAggregateInput;
    _sum?: Prisma.DenominationSumOrderByAggregateInput;
};
export type DenominationScalarWhereWithAggregatesInput = {
    AND?: Prisma.DenominationScalarWhereWithAggregatesInput | Prisma.DenominationScalarWhereWithAggregatesInput[];
    OR?: Prisma.DenominationScalarWhereWithAggregatesInput[];
    NOT?: Prisma.DenominationScalarWhereWithAggregatesInput | Prisma.DenominationScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Denomination"> | number;
    name?: Prisma.StringWithAggregatesFilter<"Denomination"> | string;
    slug?: Prisma.StringWithAggregatesFilter<"Denomination"> | string;
    religionId?: Prisma.IntWithAggregatesFilter<"Denomination"> | number;
};
export type DenominationCreateInput = {
    name: string;
    slug: string;
    religion: Prisma.ReligionCreateNestedOneWithoutDenominationsInput;
    profiles?: Prisma.ProfileCreateNestedManyWithoutDenominationInput;
    preferredByPreferences?: Prisma.PreferenceCreateNestedManyWithoutDenominationsInput;
};
export type DenominationUncheckedCreateInput = {
    id?: number;
    name: string;
    slug: string;
    religionId: number;
    profiles?: Prisma.ProfileUncheckedCreateNestedManyWithoutDenominationInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedCreateNestedManyWithoutDenominationsInput;
};
export type DenominationUpdateInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    religion?: Prisma.ReligionUpdateOneRequiredWithoutDenominationsNestedInput;
    profiles?: Prisma.ProfileUpdateManyWithoutDenominationNestedInput;
    preferredByPreferences?: Prisma.PreferenceUpdateManyWithoutDenominationsNestedInput;
};
export type DenominationUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    religionId?: Prisma.IntFieldUpdateOperationsInput | number;
    profiles?: Prisma.ProfileUncheckedUpdateManyWithoutDenominationNestedInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedUpdateManyWithoutDenominationsNestedInput;
};
export type DenominationCreateManyInput = {
    id?: number;
    name: string;
    slug: string;
    religionId: number;
};
export type DenominationUpdateManyMutationInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type DenominationUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    religionId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type DenominationListRelationFilter = {
    every?: Prisma.DenominationWhereInput;
    some?: Prisma.DenominationWhereInput;
    none?: Prisma.DenominationWhereInput;
};
export type DenominationOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type DenominationCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    religionId?: Prisma.SortOrder;
};
export type DenominationAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    religionId?: Prisma.SortOrder;
};
export type DenominationMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    religionId?: Prisma.SortOrder;
};
export type DenominationMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    religionId?: Prisma.SortOrder;
};
export type DenominationSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    religionId?: Prisma.SortOrder;
};
export type DenominationNullableScalarRelationFilter = {
    is?: Prisma.DenominationWhereInput | null;
    isNot?: Prisma.DenominationWhereInput | null;
};
export type DenominationCreateNestedManyWithoutReligionInput = {
    create?: Prisma.XOR<Prisma.DenominationCreateWithoutReligionInput, Prisma.DenominationUncheckedCreateWithoutReligionInput> | Prisma.DenominationCreateWithoutReligionInput[] | Prisma.DenominationUncheckedCreateWithoutReligionInput[];
    connectOrCreate?: Prisma.DenominationCreateOrConnectWithoutReligionInput | Prisma.DenominationCreateOrConnectWithoutReligionInput[];
    createMany?: Prisma.DenominationCreateManyReligionInputEnvelope;
    connect?: Prisma.DenominationWhereUniqueInput | Prisma.DenominationWhereUniqueInput[];
};
export type DenominationUncheckedCreateNestedManyWithoutReligionInput = {
    create?: Prisma.XOR<Prisma.DenominationCreateWithoutReligionInput, Prisma.DenominationUncheckedCreateWithoutReligionInput> | Prisma.DenominationCreateWithoutReligionInput[] | Prisma.DenominationUncheckedCreateWithoutReligionInput[];
    connectOrCreate?: Prisma.DenominationCreateOrConnectWithoutReligionInput | Prisma.DenominationCreateOrConnectWithoutReligionInput[];
    createMany?: Prisma.DenominationCreateManyReligionInputEnvelope;
    connect?: Prisma.DenominationWhereUniqueInput | Prisma.DenominationWhereUniqueInput[];
};
export type DenominationUpdateManyWithoutReligionNestedInput = {
    create?: Prisma.XOR<Prisma.DenominationCreateWithoutReligionInput, Prisma.DenominationUncheckedCreateWithoutReligionInput> | Prisma.DenominationCreateWithoutReligionInput[] | Prisma.DenominationUncheckedCreateWithoutReligionInput[];
    connectOrCreate?: Prisma.DenominationCreateOrConnectWithoutReligionInput | Prisma.DenominationCreateOrConnectWithoutReligionInput[];
    upsert?: Prisma.DenominationUpsertWithWhereUniqueWithoutReligionInput | Prisma.DenominationUpsertWithWhereUniqueWithoutReligionInput[];
    createMany?: Prisma.DenominationCreateManyReligionInputEnvelope;
    set?: Prisma.DenominationWhereUniqueInput | Prisma.DenominationWhereUniqueInput[];
    disconnect?: Prisma.DenominationWhereUniqueInput | Prisma.DenominationWhereUniqueInput[];
    delete?: Prisma.DenominationWhereUniqueInput | Prisma.DenominationWhereUniqueInput[];
    connect?: Prisma.DenominationWhereUniqueInput | Prisma.DenominationWhereUniqueInput[];
    update?: Prisma.DenominationUpdateWithWhereUniqueWithoutReligionInput | Prisma.DenominationUpdateWithWhereUniqueWithoutReligionInput[];
    updateMany?: Prisma.DenominationUpdateManyWithWhereWithoutReligionInput | Prisma.DenominationUpdateManyWithWhereWithoutReligionInput[];
    deleteMany?: Prisma.DenominationScalarWhereInput | Prisma.DenominationScalarWhereInput[];
};
export type DenominationUncheckedUpdateManyWithoutReligionNestedInput = {
    create?: Prisma.XOR<Prisma.DenominationCreateWithoutReligionInput, Prisma.DenominationUncheckedCreateWithoutReligionInput> | Prisma.DenominationCreateWithoutReligionInput[] | Prisma.DenominationUncheckedCreateWithoutReligionInput[];
    connectOrCreate?: Prisma.DenominationCreateOrConnectWithoutReligionInput | Prisma.DenominationCreateOrConnectWithoutReligionInput[];
    upsert?: Prisma.DenominationUpsertWithWhereUniqueWithoutReligionInput | Prisma.DenominationUpsertWithWhereUniqueWithoutReligionInput[];
    createMany?: Prisma.DenominationCreateManyReligionInputEnvelope;
    set?: Prisma.DenominationWhereUniqueInput | Prisma.DenominationWhereUniqueInput[];
    disconnect?: Prisma.DenominationWhereUniqueInput | Prisma.DenominationWhereUniqueInput[];
    delete?: Prisma.DenominationWhereUniqueInput | Prisma.DenominationWhereUniqueInput[];
    connect?: Prisma.DenominationWhereUniqueInput | Prisma.DenominationWhereUniqueInput[];
    update?: Prisma.DenominationUpdateWithWhereUniqueWithoutReligionInput | Prisma.DenominationUpdateWithWhereUniqueWithoutReligionInput[];
    updateMany?: Prisma.DenominationUpdateManyWithWhereWithoutReligionInput | Prisma.DenominationUpdateManyWithWhereWithoutReligionInput[];
    deleteMany?: Prisma.DenominationScalarWhereInput | Prisma.DenominationScalarWhereInput[];
};
export type DenominationCreateNestedOneWithoutProfilesInput = {
    create?: Prisma.XOR<Prisma.DenominationCreateWithoutProfilesInput, Prisma.DenominationUncheckedCreateWithoutProfilesInput>;
    connectOrCreate?: Prisma.DenominationCreateOrConnectWithoutProfilesInput;
    connect?: Prisma.DenominationWhereUniqueInput;
};
export type DenominationUpdateOneWithoutProfilesNestedInput = {
    create?: Prisma.XOR<Prisma.DenominationCreateWithoutProfilesInput, Prisma.DenominationUncheckedCreateWithoutProfilesInput>;
    connectOrCreate?: Prisma.DenominationCreateOrConnectWithoutProfilesInput;
    upsert?: Prisma.DenominationUpsertWithoutProfilesInput;
    disconnect?: Prisma.DenominationWhereInput | boolean;
    delete?: Prisma.DenominationWhereInput | boolean;
    connect?: Prisma.DenominationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.DenominationUpdateToOneWithWhereWithoutProfilesInput, Prisma.DenominationUpdateWithoutProfilesInput>, Prisma.DenominationUncheckedUpdateWithoutProfilesInput>;
};
export type DenominationCreateNestedManyWithoutPreferredByPreferencesInput = {
    create?: Prisma.XOR<Prisma.DenominationCreateWithoutPreferredByPreferencesInput, Prisma.DenominationUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.DenominationCreateWithoutPreferredByPreferencesInput[] | Prisma.DenominationUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.DenominationCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.DenominationCreateOrConnectWithoutPreferredByPreferencesInput[];
    connect?: Prisma.DenominationWhereUniqueInput | Prisma.DenominationWhereUniqueInput[];
};
export type DenominationUncheckedCreateNestedManyWithoutPreferredByPreferencesInput = {
    create?: Prisma.XOR<Prisma.DenominationCreateWithoutPreferredByPreferencesInput, Prisma.DenominationUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.DenominationCreateWithoutPreferredByPreferencesInput[] | Prisma.DenominationUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.DenominationCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.DenominationCreateOrConnectWithoutPreferredByPreferencesInput[];
    connect?: Prisma.DenominationWhereUniqueInput | Prisma.DenominationWhereUniqueInput[];
};
export type DenominationUpdateManyWithoutPreferredByPreferencesNestedInput = {
    create?: Prisma.XOR<Prisma.DenominationCreateWithoutPreferredByPreferencesInput, Prisma.DenominationUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.DenominationCreateWithoutPreferredByPreferencesInput[] | Prisma.DenominationUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.DenominationCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.DenominationCreateOrConnectWithoutPreferredByPreferencesInput[];
    upsert?: Prisma.DenominationUpsertWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.DenominationUpsertWithWhereUniqueWithoutPreferredByPreferencesInput[];
    set?: Prisma.DenominationWhereUniqueInput | Prisma.DenominationWhereUniqueInput[];
    disconnect?: Prisma.DenominationWhereUniqueInput | Prisma.DenominationWhereUniqueInput[];
    delete?: Prisma.DenominationWhereUniqueInput | Prisma.DenominationWhereUniqueInput[];
    connect?: Prisma.DenominationWhereUniqueInput | Prisma.DenominationWhereUniqueInput[];
    update?: Prisma.DenominationUpdateWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.DenominationUpdateWithWhereUniqueWithoutPreferredByPreferencesInput[];
    updateMany?: Prisma.DenominationUpdateManyWithWhereWithoutPreferredByPreferencesInput | Prisma.DenominationUpdateManyWithWhereWithoutPreferredByPreferencesInput[];
    deleteMany?: Prisma.DenominationScalarWhereInput | Prisma.DenominationScalarWhereInput[];
};
export type DenominationUncheckedUpdateManyWithoutPreferredByPreferencesNestedInput = {
    create?: Prisma.XOR<Prisma.DenominationCreateWithoutPreferredByPreferencesInput, Prisma.DenominationUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.DenominationCreateWithoutPreferredByPreferencesInput[] | Prisma.DenominationUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.DenominationCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.DenominationCreateOrConnectWithoutPreferredByPreferencesInput[];
    upsert?: Prisma.DenominationUpsertWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.DenominationUpsertWithWhereUniqueWithoutPreferredByPreferencesInput[];
    set?: Prisma.DenominationWhereUniqueInput | Prisma.DenominationWhereUniqueInput[];
    disconnect?: Prisma.DenominationWhereUniqueInput | Prisma.DenominationWhereUniqueInput[];
    delete?: Prisma.DenominationWhereUniqueInput | Prisma.DenominationWhereUniqueInput[];
    connect?: Prisma.DenominationWhereUniqueInput | Prisma.DenominationWhereUniqueInput[];
    update?: Prisma.DenominationUpdateWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.DenominationUpdateWithWhereUniqueWithoutPreferredByPreferencesInput[];
    updateMany?: Prisma.DenominationUpdateManyWithWhereWithoutPreferredByPreferencesInput | Prisma.DenominationUpdateManyWithWhereWithoutPreferredByPreferencesInput[];
    deleteMany?: Prisma.DenominationScalarWhereInput | Prisma.DenominationScalarWhereInput[];
};
export type DenominationCreateWithoutReligionInput = {
    name: string;
    slug: string;
    profiles?: Prisma.ProfileCreateNestedManyWithoutDenominationInput;
    preferredByPreferences?: Prisma.PreferenceCreateNestedManyWithoutDenominationsInput;
};
export type DenominationUncheckedCreateWithoutReligionInput = {
    id?: number;
    name: string;
    slug: string;
    profiles?: Prisma.ProfileUncheckedCreateNestedManyWithoutDenominationInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedCreateNestedManyWithoutDenominationsInput;
};
export type DenominationCreateOrConnectWithoutReligionInput = {
    where: Prisma.DenominationWhereUniqueInput;
    create: Prisma.XOR<Prisma.DenominationCreateWithoutReligionInput, Prisma.DenominationUncheckedCreateWithoutReligionInput>;
};
export type DenominationCreateManyReligionInputEnvelope = {
    data: Prisma.DenominationCreateManyReligionInput | Prisma.DenominationCreateManyReligionInput[];
    skipDuplicates?: boolean;
};
export type DenominationUpsertWithWhereUniqueWithoutReligionInput = {
    where: Prisma.DenominationWhereUniqueInput;
    update: Prisma.XOR<Prisma.DenominationUpdateWithoutReligionInput, Prisma.DenominationUncheckedUpdateWithoutReligionInput>;
    create: Prisma.XOR<Prisma.DenominationCreateWithoutReligionInput, Prisma.DenominationUncheckedCreateWithoutReligionInput>;
};
export type DenominationUpdateWithWhereUniqueWithoutReligionInput = {
    where: Prisma.DenominationWhereUniqueInput;
    data: Prisma.XOR<Prisma.DenominationUpdateWithoutReligionInput, Prisma.DenominationUncheckedUpdateWithoutReligionInput>;
};
export type DenominationUpdateManyWithWhereWithoutReligionInput = {
    where: Prisma.DenominationScalarWhereInput;
    data: Prisma.XOR<Prisma.DenominationUpdateManyMutationInput, Prisma.DenominationUncheckedUpdateManyWithoutReligionInput>;
};
export type DenominationScalarWhereInput = {
    AND?: Prisma.DenominationScalarWhereInput | Prisma.DenominationScalarWhereInput[];
    OR?: Prisma.DenominationScalarWhereInput[];
    NOT?: Prisma.DenominationScalarWhereInput | Prisma.DenominationScalarWhereInput[];
    id?: Prisma.IntFilter<"Denomination"> | number;
    name?: Prisma.StringFilter<"Denomination"> | string;
    slug?: Prisma.StringFilter<"Denomination"> | string;
    religionId?: Prisma.IntFilter<"Denomination"> | number;
};
export type DenominationCreateWithoutProfilesInput = {
    name: string;
    slug: string;
    religion: Prisma.ReligionCreateNestedOneWithoutDenominationsInput;
    preferredByPreferences?: Prisma.PreferenceCreateNestedManyWithoutDenominationsInput;
};
export type DenominationUncheckedCreateWithoutProfilesInput = {
    id?: number;
    name: string;
    slug: string;
    religionId: number;
    preferredByPreferences?: Prisma.PreferenceUncheckedCreateNestedManyWithoutDenominationsInput;
};
export type DenominationCreateOrConnectWithoutProfilesInput = {
    where: Prisma.DenominationWhereUniqueInput;
    create: Prisma.XOR<Prisma.DenominationCreateWithoutProfilesInput, Prisma.DenominationUncheckedCreateWithoutProfilesInput>;
};
export type DenominationUpsertWithoutProfilesInput = {
    update: Prisma.XOR<Prisma.DenominationUpdateWithoutProfilesInput, Prisma.DenominationUncheckedUpdateWithoutProfilesInput>;
    create: Prisma.XOR<Prisma.DenominationCreateWithoutProfilesInput, Prisma.DenominationUncheckedCreateWithoutProfilesInput>;
    where?: Prisma.DenominationWhereInput;
};
export type DenominationUpdateToOneWithWhereWithoutProfilesInput = {
    where?: Prisma.DenominationWhereInput;
    data: Prisma.XOR<Prisma.DenominationUpdateWithoutProfilesInput, Prisma.DenominationUncheckedUpdateWithoutProfilesInput>;
};
export type DenominationUpdateWithoutProfilesInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    religion?: Prisma.ReligionUpdateOneRequiredWithoutDenominationsNestedInput;
    preferredByPreferences?: Prisma.PreferenceUpdateManyWithoutDenominationsNestedInput;
};
export type DenominationUncheckedUpdateWithoutProfilesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    religionId?: Prisma.IntFieldUpdateOperationsInput | number;
    preferredByPreferences?: Prisma.PreferenceUncheckedUpdateManyWithoutDenominationsNestedInput;
};
export type DenominationCreateWithoutPreferredByPreferencesInput = {
    name: string;
    slug: string;
    religion: Prisma.ReligionCreateNestedOneWithoutDenominationsInput;
    profiles?: Prisma.ProfileCreateNestedManyWithoutDenominationInput;
};
export type DenominationUncheckedCreateWithoutPreferredByPreferencesInput = {
    id?: number;
    name: string;
    slug: string;
    religionId: number;
    profiles?: Prisma.ProfileUncheckedCreateNestedManyWithoutDenominationInput;
};
export type DenominationCreateOrConnectWithoutPreferredByPreferencesInput = {
    where: Prisma.DenominationWhereUniqueInput;
    create: Prisma.XOR<Prisma.DenominationCreateWithoutPreferredByPreferencesInput, Prisma.DenominationUncheckedCreateWithoutPreferredByPreferencesInput>;
};
export type DenominationUpsertWithWhereUniqueWithoutPreferredByPreferencesInput = {
    where: Prisma.DenominationWhereUniqueInput;
    update: Prisma.XOR<Prisma.DenominationUpdateWithoutPreferredByPreferencesInput, Prisma.DenominationUncheckedUpdateWithoutPreferredByPreferencesInput>;
    create: Prisma.XOR<Prisma.DenominationCreateWithoutPreferredByPreferencesInput, Prisma.DenominationUncheckedCreateWithoutPreferredByPreferencesInput>;
};
export type DenominationUpdateWithWhereUniqueWithoutPreferredByPreferencesInput = {
    where: Prisma.DenominationWhereUniqueInput;
    data: Prisma.XOR<Prisma.DenominationUpdateWithoutPreferredByPreferencesInput, Prisma.DenominationUncheckedUpdateWithoutPreferredByPreferencesInput>;
};
export type DenominationUpdateManyWithWhereWithoutPreferredByPreferencesInput = {
    where: Prisma.DenominationScalarWhereInput;
    data: Prisma.XOR<Prisma.DenominationUpdateManyMutationInput, Prisma.DenominationUncheckedUpdateManyWithoutPreferredByPreferencesInput>;
};
export type DenominationCreateManyReligionInput = {
    id?: number;
    name: string;
    slug: string;
};
export type DenominationUpdateWithoutReligionInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    profiles?: Prisma.ProfileUpdateManyWithoutDenominationNestedInput;
    preferredByPreferences?: Prisma.PreferenceUpdateManyWithoutDenominationsNestedInput;
};
export type DenominationUncheckedUpdateWithoutReligionInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    profiles?: Prisma.ProfileUncheckedUpdateManyWithoutDenominationNestedInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedUpdateManyWithoutDenominationsNestedInput;
};
export type DenominationUncheckedUpdateManyWithoutReligionInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type DenominationUpdateWithoutPreferredByPreferencesInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    religion?: Prisma.ReligionUpdateOneRequiredWithoutDenominationsNestedInput;
    profiles?: Prisma.ProfileUpdateManyWithoutDenominationNestedInput;
};
export type DenominationUncheckedUpdateWithoutPreferredByPreferencesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    religionId?: Prisma.IntFieldUpdateOperationsInput | number;
    profiles?: Prisma.ProfileUncheckedUpdateManyWithoutDenominationNestedInput;
};
export type DenominationUncheckedUpdateManyWithoutPreferredByPreferencesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    religionId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type DenominationCountOutputType = {
    profiles: number;
    preferredByPreferences: number;
};
export type DenominationCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    profiles?: boolean | DenominationCountOutputTypeCountProfilesArgs;
    preferredByPreferences?: boolean | DenominationCountOutputTypeCountPreferredByPreferencesArgs;
};
export type DenominationCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DenominationCountOutputTypeSelect<ExtArgs> | null;
};
export type DenominationCountOutputTypeCountProfilesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProfileWhereInput;
};
export type DenominationCountOutputTypeCountPreferredByPreferencesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PreferenceWhereInput;
};
export type DenominationSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
    religionId?: boolean;
    religion?: boolean | Prisma.ReligionDefaultArgs<ExtArgs>;
    profiles?: boolean | Prisma.Denomination$profilesArgs<ExtArgs>;
    preferredByPreferences?: boolean | Prisma.Denomination$preferredByPreferencesArgs<ExtArgs>;
    _count?: boolean | Prisma.DenominationCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["denomination"]>;
export type DenominationSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
    religionId?: boolean;
    religion?: boolean | Prisma.ReligionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["denomination"]>;
export type DenominationSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
    religionId?: boolean;
    religion?: boolean | Prisma.ReligionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["denomination"]>;
export type DenominationSelectScalar = {
    id?: boolean;
    name?: boolean;
    slug?: boolean;
    religionId?: boolean;
};
export type DenominationOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "slug" | "religionId", ExtArgs["result"]["denomination"]>;
export type DenominationInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    religion?: boolean | Prisma.ReligionDefaultArgs<ExtArgs>;
    profiles?: boolean | Prisma.Denomination$profilesArgs<ExtArgs>;
    preferredByPreferences?: boolean | Prisma.Denomination$preferredByPreferencesArgs<ExtArgs>;
    _count?: boolean | Prisma.DenominationCountOutputTypeDefaultArgs<ExtArgs>;
};
export type DenominationIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    religion?: boolean | Prisma.ReligionDefaultArgs<ExtArgs>;
};
export type DenominationIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    religion?: boolean | Prisma.ReligionDefaultArgs<ExtArgs>;
};
export type $DenominationPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Denomination";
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
    }, ExtArgs["result"]["denomination"]>;
    composites: {};
};
export type DenominationGetPayload<S extends boolean | null | undefined | DenominationDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$DenominationPayload, S>;
export type DenominationCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<DenominationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: DenominationCountAggregateInputType | true;
};
export interface DenominationDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Denomination'];
        meta: {
            name: 'Denomination';
        };
    };
    findUnique<T extends DenominationFindUniqueArgs>(args: Prisma.SelectSubset<T, DenominationFindUniqueArgs<ExtArgs>>): Prisma.Prisma__DenominationClient<runtime.Types.Result.GetResult<Prisma.$DenominationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends DenominationFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, DenominationFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__DenominationClient<runtime.Types.Result.GetResult<Prisma.$DenominationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends DenominationFindFirstArgs>(args?: Prisma.SelectSubset<T, DenominationFindFirstArgs<ExtArgs>>): Prisma.Prisma__DenominationClient<runtime.Types.Result.GetResult<Prisma.$DenominationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends DenominationFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, DenominationFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__DenominationClient<runtime.Types.Result.GetResult<Prisma.$DenominationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends DenominationFindManyArgs>(args?: Prisma.SelectSubset<T, DenominationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DenominationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends DenominationCreateArgs>(args: Prisma.SelectSubset<T, DenominationCreateArgs<ExtArgs>>): Prisma.Prisma__DenominationClient<runtime.Types.Result.GetResult<Prisma.$DenominationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends DenominationCreateManyArgs>(args?: Prisma.SelectSubset<T, DenominationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends DenominationCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, DenominationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DenominationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends DenominationDeleteArgs>(args: Prisma.SelectSubset<T, DenominationDeleteArgs<ExtArgs>>): Prisma.Prisma__DenominationClient<runtime.Types.Result.GetResult<Prisma.$DenominationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends DenominationUpdateArgs>(args: Prisma.SelectSubset<T, DenominationUpdateArgs<ExtArgs>>): Prisma.Prisma__DenominationClient<runtime.Types.Result.GetResult<Prisma.$DenominationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends DenominationDeleteManyArgs>(args?: Prisma.SelectSubset<T, DenominationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends DenominationUpdateManyArgs>(args: Prisma.SelectSubset<T, DenominationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends DenominationUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, DenominationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DenominationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends DenominationUpsertArgs>(args: Prisma.SelectSubset<T, DenominationUpsertArgs<ExtArgs>>): Prisma.Prisma__DenominationClient<runtime.Types.Result.GetResult<Prisma.$DenominationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends DenominationCountArgs>(args?: Prisma.Subset<T, DenominationCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], DenominationCountAggregateOutputType> : number>;
    aggregate<T extends DenominationAggregateArgs>(args: Prisma.Subset<T, DenominationAggregateArgs>): Prisma.PrismaPromise<GetDenominationAggregateType<T>>;
    groupBy<T extends DenominationGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: DenominationGroupByArgs['orderBy'];
    } : {
        orderBy?: DenominationGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, DenominationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDenominationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: DenominationFieldRefs;
}
export interface Prisma__DenominationClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    religion<T extends Prisma.ReligionDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ReligionDefaultArgs<ExtArgs>>): Prisma.Prisma__ReligionClient<runtime.Types.Result.GetResult<Prisma.$ReligionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    profiles<T extends Prisma.Denomination$profilesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Denomination$profilesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    preferredByPreferences<T extends Prisma.Denomination$preferredByPreferencesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Denomination$preferredByPreferencesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PreferencePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface DenominationFieldRefs {
    readonly id: Prisma.FieldRef<"Denomination", 'Int'>;
    readonly name: Prisma.FieldRef<"Denomination", 'String'>;
    readonly slug: Prisma.FieldRef<"Denomination", 'String'>;
    readonly religionId: Prisma.FieldRef<"Denomination", 'Int'>;
}
export type DenominationFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DenominationSelect<ExtArgs> | null;
    omit?: Prisma.DenominationOmit<ExtArgs> | null;
    include?: Prisma.DenominationInclude<ExtArgs> | null;
    where: Prisma.DenominationWhereUniqueInput;
};
export type DenominationFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DenominationSelect<ExtArgs> | null;
    omit?: Prisma.DenominationOmit<ExtArgs> | null;
    include?: Prisma.DenominationInclude<ExtArgs> | null;
    where: Prisma.DenominationWhereUniqueInput;
};
export type DenominationFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type DenominationFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type DenominationFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type DenominationCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DenominationSelect<ExtArgs> | null;
    omit?: Prisma.DenominationOmit<ExtArgs> | null;
    include?: Prisma.DenominationInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DenominationCreateInput, Prisma.DenominationUncheckedCreateInput>;
};
export type DenominationCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.DenominationCreateManyInput | Prisma.DenominationCreateManyInput[];
    skipDuplicates?: boolean;
};
export type DenominationCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DenominationSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.DenominationOmit<ExtArgs> | null;
    data: Prisma.DenominationCreateManyInput | Prisma.DenominationCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.DenominationIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type DenominationUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DenominationSelect<ExtArgs> | null;
    omit?: Prisma.DenominationOmit<ExtArgs> | null;
    include?: Prisma.DenominationInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DenominationUpdateInput, Prisma.DenominationUncheckedUpdateInput>;
    where: Prisma.DenominationWhereUniqueInput;
};
export type DenominationUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.DenominationUpdateManyMutationInput, Prisma.DenominationUncheckedUpdateManyInput>;
    where?: Prisma.DenominationWhereInput;
    limit?: number;
};
export type DenominationUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DenominationSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.DenominationOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DenominationUpdateManyMutationInput, Prisma.DenominationUncheckedUpdateManyInput>;
    where?: Prisma.DenominationWhereInput;
    limit?: number;
    include?: Prisma.DenominationIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type DenominationUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DenominationSelect<ExtArgs> | null;
    omit?: Prisma.DenominationOmit<ExtArgs> | null;
    include?: Prisma.DenominationInclude<ExtArgs> | null;
    where: Prisma.DenominationWhereUniqueInput;
    create: Prisma.XOR<Prisma.DenominationCreateInput, Prisma.DenominationUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.DenominationUpdateInput, Prisma.DenominationUncheckedUpdateInput>;
};
export type DenominationDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DenominationSelect<ExtArgs> | null;
    omit?: Prisma.DenominationOmit<ExtArgs> | null;
    include?: Prisma.DenominationInclude<ExtArgs> | null;
    where: Prisma.DenominationWhereUniqueInput;
};
export type DenominationDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DenominationWhereInput;
    limit?: number;
};
export type Denomination$profilesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Denomination$preferredByPreferencesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type DenominationDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DenominationSelect<ExtArgs> | null;
    omit?: Prisma.DenominationOmit<ExtArgs> | null;
    include?: Prisma.DenominationInclude<ExtArgs> | null;
};
export {};
