import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
export type StateModel = runtime.Types.Result.DefaultSelection<Prisma.$StatePayload>;
export type AggregateState = {
    _count: StateCountAggregateOutputType | null;
    _avg: StateAvgAggregateOutputType | null;
    _sum: StateSumAggregateOutputType | null;
    _min: StateMinAggregateOutputType | null;
    _max: StateMaxAggregateOutputType | null;
};
export type StateAvgAggregateOutputType = {
    id: number | null;
    countryId: number | null;
};
export type StateSumAggregateOutputType = {
    id: number | null;
    countryId: number | null;
};
export type StateMinAggregateOutputType = {
    id: number | null;
    name: string | null;
    slug: string | null;
    countryId: number | null;
};
export type StateMaxAggregateOutputType = {
    id: number | null;
    name: string | null;
    slug: string | null;
    countryId: number | null;
};
export type StateCountAggregateOutputType = {
    id: number;
    name: number;
    slug: number;
    countryId: number;
    _all: number;
};
export type StateAvgAggregateInputType = {
    id?: true;
    countryId?: true;
};
export type StateSumAggregateInputType = {
    id?: true;
    countryId?: true;
};
export type StateMinAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
    countryId?: true;
};
export type StateMaxAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
    countryId?: true;
};
export type StateCountAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
    countryId?: true;
    _all?: true;
};
export type StateAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StateWhereInput;
    orderBy?: Prisma.StateOrderByWithRelationInput | Prisma.StateOrderByWithRelationInput[];
    cursor?: Prisma.StateWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | StateCountAggregateInputType;
    _avg?: StateAvgAggregateInputType;
    _sum?: StateSumAggregateInputType;
    _min?: StateMinAggregateInputType;
    _max?: StateMaxAggregateInputType;
};
export type GetStateAggregateType<T extends StateAggregateArgs> = {
    [P in keyof T & keyof AggregateState]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateState[P]> : Prisma.GetScalarType<T[P], AggregateState[P]>;
};
export type StateGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StateWhereInput;
    orderBy?: Prisma.StateOrderByWithAggregationInput | Prisma.StateOrderByWithAggregationInput[];
    by: Prisma.StateScalarFieldEnum[] | Prisma.StateScalarFieldEnum;
    having?: Prisma.StateScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: StateCountAggregateInputType | true;
    _avg?: StateAvgAggregateInputType;
    _sum?: StateSumAggregateInputType;
    _min?: StateMinAggregateInputType;
    _max?: StateMaxAggregateInputType;
};
export type StateGroupByOutputType = {
    id: number;
    name: string;
    slug: string;
    countryId: number;
    _count: StateCountAggregateOutputType | null;
    _avg: StateAvgAggregateOutputType | null;
    _sum: StateSumAggregateOutputType | null;
    _min: StateMinAggregateOutputType | null;
    _max: StateMaxAggregateOutputType | null;
};
type GetStateGroupByPayload<T extends StateGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<StateGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof StateGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], StateGroupByOutputType[P]> : Prisma.GetScalarType<T[P], StateGroupByOutputType[P]>;
}>>;
export type StateWhereInput = {
    AND?: Prisma.StateWhereInput | Prisma.StateWhereInput[];
    OR?: Prisma.StateWhereInput[];
    NOT?: Prisma.StateWhereInput | Prisma.StateWhereInput[];
    id?: Prisma.IntFilter<"State"> | number;
    name?: Prisma.StringFilter<"State"> | string;
    slug?: Prisma.StringFilter<"State"> | string;
    countryId?: Prisma.IntFilter<"State"> | number;
    country?: Prisma.XOR<Prisma.CountryScalarRelationFilter, Prisma.CountryWhereInput>;
    cities?: Prisma.CityListRelationFilter;
    profiles?: Prisma.ProfileListRelationFilter;
    preferredByPreferences?: Prisma.PreferenceListRelationFilter;
};
export type StateOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    countryId?: Prisma.SortOrder;
    country?: Prisma.CountryOrderByWithRelationInput;
    cities?: Prisma.CityOrderByRelationAggregateInput;
    profiles?: Prisma.ProfileOrderByRelationAggregateInput;
    preferredByPreferences?: Prisma.PreferenceOrderByRelationAggregateInput;
};
export type StateWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    slug?: string;
    name_countryId?: Prisma.StateNameCountryIdCompoundUniqueInput;
    AND?: Prisma.StateWhereInput | Prisma.StateWhereInput[];
    OR?: Prisma.StateWhereInput[];
    NOT?: Prisma.StateWhereInput | Prisma.StateWhereInput[];
    name?: Prisma.StringFilter<"State"> | string;
    countryId?: Prisma.IntFilter<"State"> | number;
    country?: Prisma.XOR<Prisma.CountryScalarRelationFilter, Prisma.CountryWhereInput>;
    cities?: Prisma.CityListRelationFilter;
    profiles?: Prisma.ProfileListRelationFilter;
    preferredByPreferences?: Prisma.PreferenceListRelationFilter;
}, "id" | "slug" | "name_countryId">;
export type StateOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    countryId?: Prisma.SortOrder;
    _count?: Prisma.StateCountOrderByAggregateInput;
    _avg?: Prisma.StateAvgOrderByAggregateInput;
    _max?: Prisma.StateMaxOrderByAggregateInput;
    _min?: Prisma.StateMinOrderByAggregateInput;
    _sum?: Prisma.StateSumOrderByAggregateInput;
};
export type StateScalarWhereWithAggregatesInput = {
    AND?: Prisma.StateScalarWhereWithAggregatesInput | Prisma.StateScalarWhereWithAggregatesInput[];
    OR?: Prisma.StateScalarWhereWithAggregatesInput[];
    NOT?: Prisma.StateScalarWhereWithAggregatesInput | Prisma.StateScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"State"> | number;
    name?: Prisma.StringWithAggregatesFilter<"State"> | string;
    slug?: Prisma.StringWithAggregatesFilter<"State"> | string;
    countryId?: Prisma.IntWithAggregatesFilter<"State"> | number;
};
export type StateCreateInput = {
    name: string;
    slug: string;
    country: Prisma.CountryCreateNestedOneWithoutStatesInput;
    cities?: Prisma.CityCreateNestedManyWithoutStateInput;
    profiles?: Prisma.ProfileCreateNestedManyWithoutStateInput;
    preferredByPreferences?: Prisma.PreferenceCreateNestedManyWithoutStatesInput;
};
export type StateUncheckedCreateInput = {
    id?: number;
    name: string;
    slug: string;
    countryId: number;
    cities?: Prisma.CityUncheckedCreateNestedManyWithoutStateInput;
    profiles?: Prisma.ProfileUncheckedCreateNestedManyWithoutStateInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedCreateNestedManyWithoutStatesInput;
};
export type StateUpdateInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    country?: Prisma.CountryUpdateOneRequiredWithoutStatesNestedInput;
    cities?: Prisma.CityUpdateManyWithoutStateNestedInput;
    profiles?: Prisma.ProfileUpdateManyWithoutStateNestedInput;
    preferredByPreferences?: Prisma.PreferenceUpdateManyWithoutStatesNestedInput;
};
export type StateUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    countryId?: Prisma.IntFieldUpdateOperationsInput | number;
    cities?: Prisma.CityUncheckedUpdateManyWithoutStateNestedInput;
    profiles?: Prisma.ProfileUncheckedUpdateManyWithoutStateNestedInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedUpdateManyWithoutStatesNestedInput;
};
export type StateCreateManyInput = {
    id?: number;
    name: string;
    slug: string;
    countryId: number;
};
export type StateUpdateManyMutationInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type StateUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    countryId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type StateListRelationFilter = {
    every?: Prisma.StateWhereInput;
    some?: Prisma.StateWhereInput;
    none?: Prisma.StateWhereInput;
};
export type StateOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type StateNameCountryIdCompoundUniqueInput = {
    name: string;
    countryId: number;
};
export type StateCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    countryId?: Prisma.SortOrder;
};
export type StateAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    countryId?: Prisma.SortOrder;
};
export type StateMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    countryId?: Prisma.SortOrder;
};
export type StateMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    countryId?: Prisma.SortOrder;
};
export type StateSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    countryId?: Prisma.SortOrder;
};
export type StateScalarRelationFilter = {
    is?: Prisma.StateWhereInput;
    isNot?: Prisma.StateWhereInput;
};
export type StateNullableScalarRelationFilter = {
    is?: Prisma.StateWhereInput | null;
    isNot?: Prisma.StateWhereInput | null;
};
export type StateCreateNestedManyWithoutCountryInput = {
    create?: Prisma.XOR<Prisma.StateCreateWithoutCountryInput, Prisma.StateUncheckedCreateWithoutCountryInput> | Prisma.StateCreateWithoutCountryInput[] | Prisma.StateUncheckedCreateWithoutCountryInput[];
    connectOrCreate?: Prisma.StateCreateOrConnectWithoutCountryInput | Prisma.StateCreateOrConnectWithoutCountryInput[];
    createMany?: Prisma.StateCreateManyCountryInputEnvelope;
    connect?: Prisma.StateWhereUniqueInput | Prisma.StateWhereUniqueInput[];
};
export type StateUncheckedCreateNestedManyWithoutCountryInput = {
    create?: Prisma.XOR<Prisma.StateCreateWithoutCountryInput, Prisma.StateUncheckedCreateWithoutCountryInput> | Prisma.StateCreateWithoutCountryInput[] | Prisma.StateUncheckedCreateWithoutCountryInput[];
    connectOrCreate?: Prisma.StateCreateOrConnectWithoutCountryInput | Prisma.StateCreateOrConnectWithoutCountryInput[];
    createMany?: Prisma.StateCreateManyCountryInputEnvelope;
    connect?: Prisma.StateWhereUniqueInput | Prisma.StateWhereUniqueInput[];
};
export type StateUpdateManyWithoutCountryNestedInput = {
    create?: Prisma.XOR<Prisma.StateCreateWithoutCountryInput, Prisma.StateUncheckedCreateWithoutCountryInput> | Prisma.StateCreateWithoutCountryInput[] | Prisma.StateUncheckedCreateWithoutCountryInput[];
    connectOrCreate?: Prisma.StateCreateOrConnectWithoutCountryInput | Prisma.StateCreateOrConnectWithoutCountryInput[];
    upsert?: Prisma.StateUpsertWithWhereUniqueWithoutCountryInput | Prisma.StateUpsertWithWhereUniqueWithoutCountryInput[];
    createMany?: Prisma.StateCreateManyCountryInputEnvelope;
    set?: Prisma.StateWhereUniqueInput | Prisma.StateWhereUniqueInput[];
    disconnect?: Prisma.StateWhereUniqueInput | Prisma.StateWhereUniqueInput[];
    delete?: Prisma.StateWhereUniqueInput | Prisma.StateWhereUniqueInput[];
    connect?: Prisma.StateWhereUniqueInput | Prisma.StateWhereUniqueInput[];
    update?: Prisma.StateUpdateWithWhereUniqueWithoutCountryInput | Prisma.StateUpdateWithWhereUniqueWithoutCountryInput[];
    updateMany?: Prisma.StateUpdateManyWithWhereWithoutCountryInput | Prisma.StateUpdateManyWithWhereWithoutCountryInput[];
    deleteMany?: Prisma.StateScalarWhereInput | Prisma.StateScalarWhereInput[];
};
export type StateUncheckedUpdateManyWithoutCountryNestedInput = {
    create?: Prisma.XOR<Prisma.StateCreateWithoutCountryInput, Prisma.StateUncheckedCreateWithoutCountryInput> | Prisma.StateCreateWithoutCountryInput[] | Prisma.StateUncheckedCreateWithoutCountryInput[];
    connectOrCreate?: Prisma.StateCreateOrConnectWithoutCountryInput | Prisma.StateCreateOrConnectWithoutCountryInput[];
    upsert?: Prisma.StateUpsertWithWhereUniqueWithoutCountryInput | Prisma.StateUpsertWithWhereUniqueWithoutCountryInput[];
    createMany?: Prisma.StateCreateManyCountryInputEnvelope;
    set?: Prisma.StateWhereUniqueInput | Prisma.StateWhereUniqueInput[];
    disconnect?: Prisma.StateWhereUniqueInput | Prisma.StateWhereUniqueInput[];
    delete?: Prisma.StateWhereUniqueInput | Prisma.StateWhereUniqueInput[];
    connect?: Prisma.StateWhereUniqueInput | Prisma.StateWhereUniqueInput[];
    update?: Prisma.StateUpdateWithWhereUniqueWithoutCountryInput | Prisma.StateUpdateWithWhereUniqueWithoutCountryInput[];
    updateMany?: Prisma.StateUpdateManyWithWhereWithoutCountryInput | Prisma.StateUpdateManyWithWhereWithoutCountryInput[];
    deleteMany?: Prisma.StateScalarWhereInput | Prisma.StateScalarWhereInput[];
};
export type StateCreateNestedOneWithoutCitiesInput = {
    create?: Prisma.XOR<Prisma.StateCreateWithoutCitiesInput, Prisma.StateUncheckedCreateWithoutCitiesInput>;
    connectOrCreate?: Prisma.StateCreateOrConnectWithoutCitiesInput;
    connect?: Prisma.StateWhereUniqueInput;
};
export type StateUpdateOneRequiredWithoutCitiesNestedInput = {
    create?: Prisma.XOR<Prisma.StateCreateWithoutCitiesInput, Prisma.StateUncheckedCreateWithoutCitiesInput>;
    connectOrCreate?: Prisma.StateCreateOrConnectWithoutCitiesInput;
    upsert?: Prisma.StateUpsertWithoutCitiesInput;
    connect?: Prisma.StateWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.StateUpdateToOneWithWhereWithoutCitiesInput, Prisma.StateUpdateWithoutCitiesInput>, Prisma.StateUncheckedUpdateWithoutCitiesInput>;
};
export type StateCreateNestedOneWithoutProfilesInput = {
    create?: Prisma.XOR<Prisma.StateCreateWithoutProfilesInput, Prisma.StateUncheckedCreateWithoutProfilesInput>;
    connectOrCreate?: Prisma.StateCreateOrConnectWithoutProfilesInput;
    connect?: Prisma.StateWhereUniqueInput;
};
export type StateUpdateOneWithoutProfilesNestedInput = {
    create?: Prisma.XOR<Prisma.StateCreateWithoutProfilesInput, Prisma.StateUncheckedCreateWithoutProfilesInput>;
    connectOrCreate?: Prisma.StateCreateOrConnectWithoutProfilesInput;
    upsert?: Prisma.StateUpsertWithoutProfilesInput;
    disconnect?: Prisma.StateWhereInput | boolean;
    delete?: Prisma.StateWhereInput | boolean;
    connect?: Prisma.StateWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.StateUpdateToOneWithWhereWithoutProfilesInput, Prisma.StateUpdateWithoutProfilesInput>, Prisma.StateUncheckedUpdateWithoutProfilesInput>;
};
export type StateCreateNestedManyWithoutPreferredByPreferencesInput = {
    create?: Prisma.XOR<Prisma.StateCreateWithoutPreferredByPreferencesInput, Prisma.StateUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.StateCreateWithoutPreferredByPreferencesInput[] | Prisma.StateUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.StateCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.StateCreateOrConnectWithoutPreferredByPreferencesInput[];
    connect?: Prisma.StateWhereUniqueInput | Prisma.StateWhereUniqueInput[];
};
export type StateUncheckedCreateNestedManyWithoutPreferredByPreferencesInput = {
    create?: Prisma.XOR<Prisma.StateCreateWithoutPreferredByPreferencesInput, Prisma.StateUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.StateCreateWithoutPreferredByPreferencesInput[] | Prisma.StateUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.StateCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.StateCreateOrConnectWithoutPreferredByPreferencesInput[];
    connect?: Prisma.StateWhereUniqueInput | Prisma.StateWhereUniqueInput[];
};
export type StateUpdateManyWithoutPreferredByPreferencesNestedInput = {
    create?: Prisma.XOR<Prisma.StateCreateWithoutPreferredByPreferencesInput, Prisma.StateUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.StateCreateWithoutPreferredByPreferencesInput[] | Prisma.StateUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.StateCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.StateCreateOrConnectWithoutPreferredByPreferencesInput[];
    upsert?: Prisma.StateUpsertWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.StateUpsertWithWhereUniqueWithoutPreferredByPreferencesInput[];
    set?: Prisma.StateWhereUniqueInput | Prisma.StateWhereUniqueInput[];
    disconnect?: Prisma.StateWhereUniqueInput | Prisma.StateWhereUniqueInput[];
    delete?: Prisma.StateWhereUniqueInput | Prisma.StateWhereUniqueInput[];
    connect?: Prisma.StateWhereUniqueInput | Prisma.StateWhereUniqueInput[];
    update?: Prisma.StateUpdateWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.StateUpdateWithWhereUniqueWithoutPreferredByPreferencesInput[];
    updateMany?: Prisma.StateUpdateManyWithWhereWithoutPreferredByPreferencesInput | Prisma.StateUpdateManyWithWhereWithoutPreferredByPreferencesInput[];
    deleteMany?: Prisma.StateScalarWhereInput | Prisma.StateScalarWhereInput[];
};
export type StateUncheckedUpdateManyWithoutPreferredByPreferencesNestedInput = {
    create?: Prisma.XOR<Prisma.StateCreateWithoutPreferredByPreferencesInput, Prisma.StateUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.StateCreateWithoutPreferredByPreferencesInput[] | Prisma.StateUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.StateCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.StateCreateOrConnectWithoutPreferredByPreferencesInput[];
    upsert?: Prisma.StateUpsertWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.StateUpsertWithWhereUniqueWithoutPreferredByPreferencesInput[];
    set?: Prisma.StateWhereUniqueInput | Prisma.StateWhereUniqueInput[];
    disconnect?: Prisma.StateWhereUniqueInput | Prisma.StateWhereUniqueInput[];
    delete?: Prisma.StateWhereUniqueInput | Prisma.StateWhereUniqueInput[];
    connect?: Prisma.StateWhereUniqueInput | Prisma.StateWhereUniqueInput[];
    update?: Prisma.StateUpdateWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.StateUpdateWithWhereUniqueWithoutPreferredByPreferencesInput[];
    updateMany?: Prisma.StateUpdateManyWithWhereWithoutPreferredByPreferencesInput | Prisma.StateUpdateManyWithWhereWithoutPreferredByPreferencesInput[];
    deleteMany?: Prisma.StateScalarWhereInput | Prisma.StateScalarWhereInput[];
};
export type StateCreateWithoutCountryInput = {
    name: string;
    slug: string;
    cities?: Prisma.CityCreateNestedManyWithoutStateInput;
    profiles?: Prisma.ProfileCreateNestedManyWithoutStateInput;
    preferredByPreferences?: Prisma.PreferenceCreateNestedManyWithoutStatesInput;
};
export type StateUncheckedCreateWithoutCountryInput = {
    id?: number;
    name: string;
    slug: string;
    cities?: Prisma.CityUncheckedCreateNestedManyWithoutStateInput;
    profiles?: Prisma.ProfileUncheckedCreateNestedManyWithoutStateInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedCreateNestedManyWithoutStatesInput;
};
export type StateCreateOrConnectWithoutCountryInput = {
    where: Prisma.StateWhereUniqueInput;
    create: Prisma.XOR<Prisma.StateCreateWithoutCountryInput, Prisma.StateUncheckedCreateWithoutCountryInput>;
};
export type StateCreateManyCountryInputEnvelope = {
    data: Prisma.StateCreateManyCountryInput | Prisma.StateCreateManyCountryInput[];
    skipDuplicates?: boolean;
};
export type StateUpsertWithWhereUniqueWithoutCountryInput = {
    where: Prisma.StateWhereUniqueInput;
    update: Prisma.XOR<Prisma.StateUpdateWithoutCountryInput, Prisma.StateUncheckedUpdateWithoutCountryInput>;
    create: Prisma.XOR<Prisma.StateCreateWithoutCountryInput, Prisma.StateUncheckedCreateWithoutCountryInput>;
};
export type StateUpdateWithWhereUniqueWithoutCountryInput = {
    where: Prisma.StateWhereUniqueInput;
    data: Prisma.XOR<Prisma.StateUpdateWithoutCountryInput, Prisma.StateUncheckedUpdateWithoutCountryInput>;
};
export type StateUpdateManyWithWhereWithoutCountryInput = {
    where: Prisma.StateScalarWhereInput;
    data: Prisma.XOR<Prisma.StateUpdateManyMutationInput, Prisma.StateUncheckedUpdateManyWithoutCountryInput>;
};
export type StateScalarWhereInput = {
    AND?: Prisma.StateScalarWhereInput | Prisma.StateScalarWhereInput[];
    OR?: Prisma.StateScalarWhereInput[];
    NOT?: Prisma.StateScalarWhereInput | Prisma.StateScalarWhereInput[];
    id?: Prisma.IntFilter<"State"> | number;
    name?: Prisma.StringFilter<"State"> | string;
    slug?: Prisma.StringFilter<"State"> | string;
    countryId?: Prisma.IntFilter<"State"> | number;
};
export type StateCreateWithoutCitiesInput = {
    name: string;
    slug: string;
    country: Prisma.CountryCreateNestedOneWithoutStatesInput;
    profiles?: Prisma.ProfileCreateNestedManyWithoutStateInput;
    preferredByPreferences?: Prisma.PreferenceCreateNestedManyWithoutStatesInput;
};
export type StateUncheckedCreateWithoutCitiesInput = {
    id?: number;
    name: string;
    slug: string;
    countryId: number;
    profiles?: Prisma.ProfileUncheckedCreateNestedManyWithoutStateInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedCreateNestedManyWithoutStatesInput;
};
export type StateCreateOrConnectWithoutCitiesInput = {
    where: Prisma.StateWhereUniqueInput;
    create: Prisma.XOR<Prisma.StateCreateWithoutCitiesInput, Prisma.StateUncheckedCreateWithoutCitiesInput>;
};
export type StateUpsertWithoutCitiesInput = {
    update: Prisma.XOR<Prisma.StateUpdateWithoutCitiesInput, Prisma.StateUncheckedUpdateWithoutCitiesInput>;
    create: Prisma.XOR<Prisma.StateCreateWithoutCitiesInput, Prisma.StateUncheckedCreateWithoutCitiesInput>;
    where?: Prisma.StateWhereInput;
};
export type StateUpdateToOneWithWhereWithoutCitiesInput = {
    where?: Prisma.StateWhereInput;
    data: Prisma.XOR<Prisma.StateUpdateWithoutCitiesInput, Prisma.StateUncheckedUpdateWithoutCitiesInput>;
};
export type StateUpdateWithoutCitiesInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    country?: Prisma.CountryUpdateOneRequiredWithoutStatesNestedInput;
    profiles?: Prisma.ProfileUpdateManyWithoutStateNestedInput;
    preferredByPreferences?: Prisma.PreferenceUpdateManyWithoutStatesNestedInput;
};
export type StateUncheckedUpdateWithoutCitiesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    countryId?: Prisma.IntFieldUpdateOperationsInput | number;
    profiles?: Prisma.ProfileUncheckedUpdateManyWithoutStateNestedInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedUpdateManyWithoutStatesNestedInput;
};
export type StateCreateWithoutProfilesInput = {
    name: string;
    slug: string;
    country: Prisma.CountryCreateNestedOneWithoutStatesInput;
    cities?: Prisma.CityCreateNestedManyWithoutStateInput;
    preferredByPreferences?: Prisma.PreferenceCreateNestedManyWithoutStatesInput;
};
export type StateUncheckedCreateWithoutProfilesInput = {
    id?: number;
    name: string;
    slug: string;
    countryId: number;
    cities?: Prisma.CityUncheckedCreateNestedManyWithoutStateInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedCreateNestedManyWithoutStatesInput;
};
export type StateCreateOrConnectWithoutProfilesInput = {
    where: Prisma.StateWhereUniqueInput;
    create: Prisma.XOR<Prisma.StateCreateWithoutProfilesInput, Prisma.StateUncheckedCreateWithoutProfilesInput>;
};
export type StateUpsertWithoutProfilesInput = {
    update: Prisma.XOR<Prisma.StateUpdateWithoutProfilesInput, Prisma.StateUncheckedUpdateWithoutProfilesInput>;
    create: Prisma.XOR<Prisma.StateCreateWithoutProfilesInput, Prisma.StateUncheckedCreateWithoutProfilesInput>;
    where?: Prisma.StateWhereInput;
};
export type StateUpdateToOneWithWhereWithoutProfilesInput = {
    where?: Prisma.StateWhereInput;
    data: Prisma.XOR<Prisma.StateUpdateWithoutProfilesInput, Prisma.StateUncheckedUpdateWithoutProfilesInput>;
};
export type StateUpdateWithoutProfilesInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    country?: Prisma.CountryUpdateOneRequiredWithoutStatesNestedInput;
    cities?: Prisma.CityUpdateManyWithoutStateNestedInput;
    preferredByPreferences?: Prisma.PreferenceUpdateManyWithoutStatesNestedInput;
};
export type StateUncheckedUpdateWithoutProfilesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    countryId?: Prisma.IntFieldUpdateOperationsInput | number;
    cities?: Prisma.CityUncheckedUpdateManyWithoutStateNestedInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedUpdateManyWithoutStatesNestedInput;
};
export type StateCreateWithoutPreferredByPreferencesInput = {
    name: string;
    slug: string;
    country: Prisma.CountryCreateNestedOneWithoutStatesInput;
    cities?: Prisma.CityCreateNestedManyWithoutStateInput;
    profiles?: Prisma.ProfileCreateNestedManyWithoutStateInput;
};
export type StateUncheckedCreateWithoutPreferredByPreferencesInput = {
    id?: number;
    name: string;
    slug: string;
    countryId: number;
    cities?: Prisma.CityUncheckedCreateNestedManyWithoutStateInput;
    profiles?: Prisma.ProfileUncheckedCreateNestedManyWithoutStateInput;
};
export type StateCreateOrConnectWithoutPreferredByPreferencesInput = {
    where: Prisma.StateWhereUniqueInput;
    create: Prisma.XOR<Prisma.StateCreateWithoutPreferredByPreferencesInput, Prisma.StateUncheckedCreateWithoutPreferredByPreferencesInput>;
};
export type StateUpsertWithWhereUniqueWithoutPreferredByPreferencesInput = {
    where: Prisma.StateWhereUniqueInput;
    update: Prisma.XOR<Prisma.StateUpdateWithoutPreferredByPreferencesInput, Prisma.StateUncheckedUpdateWithoutPreferredByPreferencesInput>;
    create: Prisma.XOR<Prisma.StateCreateWithoutPreferredByPreferencesInput, Prisma.StateUncheckedCreateWithoutPreferredByPreferencesInput>;
};
export type StateUpdateWithWhereUniqueWithoutPreferredByPreferencesInput = {
    where: Prisma.StateWhereUniqueInput;
    data: Prisma.XOR<Prisma.StateUpdateWithoutPreferredByPreferencesInput, Prisma.StateUncheckedUpdateWithoutPreferredByPreferencesInput>;
};
export type StateUpdateManyWithWhereWithoutPreferredByPreferencesInput = {
    where: Prisma.StateScalarWhereInput;
    data: Prisma.XOR<Prisma.StateUpdateManyMutationInput, Prisma.StateUncheckedUpdateManyWithoutPreferredByPreferencesInput>;
};
export type StateCreateManyCountryInput = {
    id?: number;
    name: string;
    slug: string;
};
export type StateUpdateWithoutCountryInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    cities?: Prisma.CityUpdateManyWithoutStateNestedInput;
    profiles?: Prisma.ProfileUpdateManyWithoutStateNestedInput;
    preferredByPreferences?: Prisma.PreferenceUpdateManyWithoutStatesNestedInput;
};
export type StateUncheckedUpdateWithoutCountryInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    cities?: Prisma.CityUncheckedUpdateManyWithoutStateNestedInput;
    profiles?: Prisma.ProfileUncheckedUpdateManyWithoutStateNestedInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedUpdateManyWithoutStatesNestedInput;
};
export type StateUncheckedUpdateManyWithoutCountryInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type StateUpdateWithoutPreferredByPreferencesInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    country?: Prisma.CountryUpdateOneRequiredWithoutStatesNestedInput;
    cities?: Prisma.CityUpdateManyWithoutStateNestedInput;
    profiles?: Prisma.ProfileUpdateManyWithoutStateNestedInput;
};
export type StateUncheckedUpdateWithoutPreferredByPreferencesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    countryId?: Prisma.IntFieldUpdateOperationsInput | number;
    cities?: Prisma.CityUncheckedUpdateManyWithoutStateNestedInput;
    profiles?: Prisma.ProfileUncheckedUpdateManyWithoutStateNestedInput;
};
export type StateUncheckedUpdateManyWithoutPreferredByPreferencesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    countryId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type StateCountOutputType = {
    cities: number;
    profiles: number;
    preferredByPreferences: number;
};
export type StateCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    cities?: boolean | StateCountOutputTypeCountCitiesArgs;
    profiles?: boolean | StateCountOutputTypeCountProfilesArgs;
    preferredByPreferences?: boolean | StateCountOutputTypeCountPreferredByPreferencesArgs;
};
export type StateCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StateCountOutputTypeSelect<ExtArgs> | null;
};
export type StateCountOutputTypeCountCitiesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CityWhereInput;
};
export type StateCountOutputTypeCountProfilesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProfileWhereInput;
};
export type StateCountOutputTypeCountPreferredByPreferencesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PreferenceWhereInput;
};
export type StateSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
    countryId?: boolean;
    country?: boolean | Prisma.CountryDefaultArgs<ExtArgs>;
    cities?: boolean | Prisma.State$citiesArgs<ExtArgs>;
    profiles?: boolean | Prisma.State$profilesArgs<ExtArgs>;
    preferredByPreferences?: boolean | Prisma.State$preferredByPreferencesArgs<ExtArgs>;
    _count?: boolean | Prisma.StateCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["state"]>;
export type StateSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
    countryId?: boolean;
    country?: boolean | Prisma.CountryDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["state"]>;
export type StateSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
    countryId?: boolean;
    country?: boolean | Prisma.CountryDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["state"]>;
export type StateSelectScalar = {
    id?: boolean;
    name?: boolean;
    slug?: boolean;
    countryId?: boolean;
};
export type StateOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "slug" | "countryId", ExtArgs["result"]["state"]>;
export type StateInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    country?: boolean | Prisma.CountryDefaultArgs<ExtArgs>;
    cities?: boolean | Prisma.State$citiesArgs<ExtArgs>;
    profiles?: boolean | Prisma.State$profilesArgs<ExtArgs>;
    preferredByPreferences?: boolean | Prisma.State$preferredByPreferencesArgs<ExtArgs>;
    _count?: boolean | Prisma.StateCountOutputTypeDefaultArgs<ExtArgs>;
};
export type StateIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    country?: boolean | Prisma.CountryDefaultArgs<ExtArgs>;
};
export type StateIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    country?: boolean | Prisma.CountryDefaultArgs<ExtArgs>;
};
export type $StatePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "State";
    objects: {
        country: Prisma.$CountryPayload<ExtArgs>;
        cities: Prisma.$CityPayload<ExtArgs>[];
        profiles: Prisma.$ProfilePayload<ExtArgs>[];
        preferredByPreferences: Prisma.$PreferencePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        name: string;
        slug: string;
        countryId: number;
    }, ExtArgs["result"]["state"]>;
    composites: {};
};
export type StateGetPayload<S extends boolean | null | undefined | StateDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$StatePayload, S>;
export type StateCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<StateFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: StateCountAggregateInputType | true;
};
export interface StateDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['State'];
        meta: {
            name: 'State';
        };
    };
    findUnique<T extends StateFindUniqueArgs>(args: Prisma.SelectSubset<T, StateFindUniqueArgs<ExtArgs>>): Prisma.Prisma__StateClient<runtime.Types.Result.GetResult<Prisma.$StatePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends StateFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, StateFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__StateClient<runtime.Types.Result.GetResult<Prisma.$StatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends StateFindFirstArgs>(args?: Prisma.SelectSubset<T, StateFindFirstArgs<ExtArgs>>): Prisma.Prisma__StateClient<runtime.Types.Result.GetResult<Prisma.$StatePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends StateFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, StateFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__StateClient<runtime.Types.Result.GetResult<Prisma.$StatePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends StateFindManyArgs>(args?: Prisma.SelectSubset<T, StateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends StateCreateArgs>(args: Prisma.SelectSubset<T, StateCreateArgs<ExtArgs>>): Prisma.Prisma__StateClient<runtime.Types.Result.GetResult<Prisma.$StatePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends StateCreateManyArgs>(args?: Prisma.SelectSubset<T, StateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends StateCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, StateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StatePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends StateDeleteArgs>(args: Prisma.SelectSubset<T, StateDeleteArgs<ExtArgs>>): Prisma.Prisma__StateClient<runtime.Types.Result.GetResult<Prisma.$StatePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends StateUpdateArgs>(args: Prisma.SelectSubset<T, StateUpdateArgs<ExtArgs>>): Prisma.Prisma__StateClient<runtime.Types.Result.GetResult<Prisma.$StatePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends StateDeleteManyArgs>(args?: Prisma.SelectSubset<T, StateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends StateUpdateManyArgs>(args: Prisma.SelectSubset<T, StateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends StateUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, StateUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StatePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends StateUpsertArgs>(args: Prisma.SelectSubset<T, StateUpsertArgs<ExtArgs>>): Prisma.Prisma__StateClient<runtime.Types.Result.GetResult<Prisma.$StatePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends StateCountArgs>(args?: Prisma.Subset<T, StateCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], StateCountAggregateOutputType> : number>;
    aggregate<T extends StateAggregateArgs>(args: Prisma.Subset<T, StateAggregateArgs>): Prisma.PrismaPromise<GetStateAggregateType<T>>;
    groupBy<T extends StateGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: StateGroupByArgs['orderBy'];
    } : {
        orderBy?: StateGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, StateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: StateFieldRefs;
}
export interface Prisma__StateClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    country<T extends Prisma.CountryDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CountryDefaultArgs<ExtArgs>>): Prisma.Prisma__CountryClient<runtime.Types.Result.GetResult<Prisma.$CountryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    cities<T extends Prisma.State$citiesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.State$citiesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CityPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    profiles<T extends Prisma.State$profilesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.State$profilesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    preferredByPreferences<T extends Prisma.State$preferredByPreferencesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.State$preferredByPreferencesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PreferencePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface StateFieldRefs {
    readonly id: Prisma.FieldRef<"State", 'Int'>;
    readonly name: Prisma.FieldRef<"State", 'String'>;
    readonly slug: Prisma.FieldRef<"State", 'String'>;
    readonly countryId: Prisma.FieldRef<"State", 'Int'>;
}
export type StateFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StateSelect<ExtArgs> | null;
    omit?: Prisma.StateOmit<ExtArgs> | null;
    include?: Prisma.StateInclude<ExtArgs> | null;
    where: Prisma.StateWhereUniqueInput;
};
export type StateFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StateSelect<ExtArgs> | null;
    omit?: Prisma.StateOmit<ExtArgs> | null;
    include?: Prisma.StateInclude<ExtArgs> | null;
    where: Prisma.StateWhereUniqueInput;
};
export type StateFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StateSelect<ExtArgs> | null;
    omit?: Prisma.StateOmit<ExtArgs> | null;
    include?: Prisma.StateInclude<ExtArgs> | null;
    where?: Prisma.StateWhereInput;
    orderBy?: Prisma.StateOrderByWithRelationInput | Prisma.StateOrderByWithRelationInput[];
    cursor?: Prisma.StateWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StateScalarFieldEnum | Prisma.StateScalarFieldEnum[];
};
export type StateFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StateSelect<ExtArgs> | null;
    omit?: Prisma.StateOmit<ExtArgs> | null;
    include?: Prisma.StateInclude<ExtArgs> | null;
    where?: Prisma.StateWhereInput;
    orderBy?: Prisma.StateOrderByWithRelationInput | Prisma.StateOrderByWithRelationInput[];
    cursor?: Prisma.StateWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StateScalarFieldEnum | Prisma.StateScalarFieldEnum[];
};
export type StateFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StateSelect<ExtArgs> | null;
    omit?: Prisma.StateOmit<ExtArgs> | null;
    include?: Prisma.StateInclude<ExtArgs> | null;
    where?: Prisma.StateWhereInput;
    orderBy?: Prisma.StateOrderByWithRelationInput | Prisma.StateOrderByWithRelationInput[];
    cursor?: Prisma.StateWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StateScalarFieldEnum | Prisma.StateScalarFieldEnum[];
};
export type StateCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StateSelect<ExtArgs> | null;
    omit?: Prisma.StateOmit<ExtArgs> | null;
    include?: Prisma.StateInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StateCreateInput, Prisma.StateUncheckedCreateInput>;
};
export type StateCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.StateCreateManyInput | Prisma.StateCreateManyInput[];
    skipDuplicates?: boolean;
};
export type StateCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StateSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.StateOmit<ExtArgs> | null;
    data: Prisma.StateCreateManyInput | Prisma.StateCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.StateIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type StateUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StateSelect<ExtArgs> | null;
    omit?: Prisma.StateOmit<ExtArgs> | null;
    include?: Prisma.StateInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StateUpdateInput, Prisma.StateUncheckedUpdateInput>;
    where: Prisma.StateWhereUniqueInput;
};
export type StateUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.StateUpdateManyMutationInput, Prisma.StateUncheckedUpdateManyInput>;
    where?: Prisma.StateWhereInput;
    limit?: number;
};
export type StateUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StateSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.StateOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StateUpdateManyMutationInput, Prisma.StateUncheckedUpdateManyInput>;
    where?: Prisma.StateWhereInput;
    limit?: number;
    include?: Prisma.StateIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type StateUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StateSelect<ExtArgs> | null;
    omit?: Prisma.StateOmit<ExtArgs> | null;
    include?: Prisma.StateInclude<ExtArgs> | null;
    where: Prisma.StateWhereUniqueInput;
    create: Prisma.XOR<Prisma.StateCreateInput, Prisma.StateUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.StateUpdateInput, Prisma.StateUncheckedUpdateInput>;
};
export type StateDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StateSelect<ExtArgs> | null;
    omit?: Prisma.StateOmit<ExtArgs> | null;
    include?: Prisma.StateInclude<ExtArgs> | null;
    where: Prisma.StateWhereUniqueInput;
};
export type StateDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StateWhereInput;
    limit?: number;
};
export type State$citiesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CitySelect<ExtArgs> | null;
    omit?: Prisma.CityOmit<ExtArgs> | null;
    include?: Prisma.CityInclude<ExtArgs> | null;
    where?: Prisma.CityWhereInput;
    orderBy?: Prisma.CityOrderByWithRelationInput | Prisma.CityOrderByWithRelationInput[];
    cursor?: Prisma.CityWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CityScalarFieldEnum | Prisma.CityScalarFieldEnum[];
};
export type State$profilesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type State$preferredByPreferencesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type StateDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StateSelect<ExtArgs> | null;
    omit?: Prisma.StateOmit<ExtArgs> | null;
    include?: Prisma.StateInclude<ExtArgs> | null;
};
export {};
