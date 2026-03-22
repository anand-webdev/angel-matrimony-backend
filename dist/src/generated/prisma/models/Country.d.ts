import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
export type CountryModel = runtime.Types.Result.DefaultSelection<Prisma.$CountryPayload>;
export type AggregateCountry = {
    _count: CountryCountAggregateOutputType | null;
    _avg: CountryAvgAggregateOutputType | null;
    _sum: CountrySumAggregateOutputType | null;
    _min: CountryMinAggregateOutputType | null;
    _max: CountryMaxAggregateOutputType | null;
};
export type CountryAvgAggregateOutputType = {
    id: number | null;
};
export type CountrySumAggregateOutputType = {
    id: number | null;
};
export type CountryMinAggregateOutputType = {
    id: number | null;
    name: string | null;
    slug: string | null;
    code: string | null;
};
export type CountryMaxAggregateOutputType = {
    id: number | null;
    name: string | null;
    slug: string | null;
    code: string | null;
};
export type CountryCountAggregateOutputType = {
    id: number;
    name: number;
    slug: number;
    code: number;
    _all: number;
};
export type CountryAvgAggregateInputType = {
    id?: true;
};
export type CountrySumAggregateInputType = {
    id?: true;
};
export type CountryMinAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
    code?: true;
};
export type CountryMaxAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
    code?: true;
};
export type CountryCountAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
    code?: true;
    _all?: true;
};
export type CountryAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CountryWhereInput;
    orderBy?: Prisma.CountryOrderByWithRelationInput | Prisma.CountryOrderByWithRelationInput[];
    cursor?: Prisma.CountryWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | CountryCountAggregateInputType;
    _avg?: CountryAvgAggregateInputType;
    _sum?: CountrySumAggregateInputType;
    _min?: CountryMinAggregateInputType;
    _max?: CountryMaxAggregateInputType;
};
export type GetCountryAggregateType<T extends CountryAggregateArgs> = {
    [P in keyof T & keyof AggregateCountry]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCountry[P]> : Prisma.GetScalarType<T[P], AggregateCountry[P]>;
};
export type CountryGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CountryWhereInput;
    orderBy?: Prisma.CountryOrderByWithAggregationInput | Prisma.CountryOrderByWithAggregationInput[];
    by: Prisma.CountryScalarFieldEnum[] | Prisma.CountryScalarFieldEnum;
    having?: Prisma.CountryScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CountryCountAggregateInputType | true;
    _avg?: CountryAvgAggregateInputType;
    _sum?: CountrySumAggregateInputType;
    _min?: CountryMinAggregateInputType;
    _max?: CountryMaxAggregateInputType;
};
export type CountryGroupByOutputType = {
    id: number;
    name: string;
    slug: string;
    code: string;
    _count: CountryCountAggregateOutputType | null;
    _avg: CountryAvgAggregateOutputType | null;
    _sum: CountrySumAggregateOutputType | null;
    _min: CountryMinAggregateOutputType | null;
    _max: CountryMaxAggregateOutputType | null;
};
type GetCountryGroupByPayload<T extends CountryGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CountryGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CountryGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CountryGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CountryGroupByOutputType[P]>;
}>>;
export type CountryWhereInput = {
    AND?: Prisma.CountryWhereInput | Prisma.CountryWhereInput[];
    OR?: Prisma.CountryWhereInput[];
    NOT?: Prisma.CountryWhereInput | Prisma.CountryWhereInput[];
    id?: Prisma.IntFilter<"Country"> | number;
    name?: Prisma.StringFilter<"Country"> | string;
    slug?: Prisma.StringFilter<"Country"> | string;
    code?: Prisma.StringFilter<"Country"> | string;
    states?: Prisma.StateListRelationFilter;
    profiles?: Prisma.ProfileListRelationFilter;
    preferredByPreferences?: Prisma.PreferenceListRelationFilter;
};
export type CountryOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    states?: Prisma.StateOrderByRelationAggregateInput;
    profiles?: Prisma.ProfileOrderByRelationAggregateInput;
    preferredByPreferences?: Prisma.PreferenceOrderByRelationAggregateInput;
};
export type CountryWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    name?: string;
    slug?: string;
    code?: string;
    AND?: Prisma.CountryWhereInput | Prisma.CountryWhereInput[];
    OR?: Prisma.CountryWhereInput[];
    NOT?: Prisma.CountryWhereInput | Prisma.CountryWhereInput[];
    states?: Prisma.StateListRelationFilter;
    profiles?: Prisma.ProfileListRelationFilter;
    preferredByPreferences?: Prisma.PreferenceListRelationFilter;
}, "id" | "name" | "slug" | "code">;
export type CountryOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    _count?: Prisma.CountryCountOrderByAggregateInput;
    _avg?: Prisma.CountryAvgOrderByAggregateInput;
    _max?: Prisma.CountryMaxOrderByAggregateInput;
    _min?: Prisma.CountryMinOrderByAggregateInput;
    _sum?: Prisma.CountrySumOrderByAggregateInput;
};
export type CountryScalarWhereWithAggregatesInput = {
    AND?: Prisma.CountryScalarWhereWithAggregatesInput | Prisma.CountryScalarWhereWithAggregatesInput[];
    OR?: Prisma.CountryScalarWhereWithAggregatesInput[];
    NOT?: Prisma.CountryScalarWhereWithAggregatesInput | Prisma.CountryScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Country"> | number;
    name?: Prisma.StringWithAggregatesFilter<"Country"> | string;
    slug?: Prisma.StringWithAggregatesFilter<"Country"> | string;
    code?: Prisma.StringWithAggregatesFilter<"Country"> | string;
};
export type CountryCreateInput = {
    name: string;
    slug: string;
    code: string;
    states?: Prisma.StateCreateNestedManyWithoutCountryInput;
    profiles?: Prisma.ProfileCreateNestedManyWithoutCountryInput;
    preferredByPreferences?: Prisma.PreferenceCreateNestedManyWithoutCountriesInput;
};
export type CountryUncheckedCreateInput = {
    id?: number;
    name: string;
    slug: string;
    code: string;
    states?: Prisma.StateUncheckedCreateNestedManyWithoutCountryInput;
    profiles?: Prisma.ProfileUncheckedCreateNestedManyWithoutCountryInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedCreateNestedManyWithoutCountriesInput;
};
export type CountryUpdateInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    states?: Prisma.StateUpdateManyWithoutCountryNestedInput;
    profiles?: Prisma.ProfileUpdateManyWithoutCountryNestedInput;
    preferredByPreferences?: Prisma.PreferenceUpdateManyWithoutCountriesNestedInput;
};
export type CountryUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    states?: Prisma.StateUncheckedUpdateManyWithoutCountryNestedInput;
    profiles?: Prisma.ProfileUncheckedUpdateManyWithoutCountryNestedInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedUpdateManyWithoutCountriesNestedInput;
};
export type CountryCreateManyInput = {
    id?: number;
    name: string;
    slug: string;
    code: string;
};
export type CountryUpdateManyMutationInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type CountryUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type CountryCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
};
export type CountryAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type CountryMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
};
export type CountryMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
};
export type CountrySumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type CountryScalarRelationFilter = {
    is?: Prisma.CountryWhereInput;
    isNot?: Prisma.CountryWhereInput;
};
export type CountryNullableScalarRelationFilter = {
    is?: Prisma.CountryWhereInput | null;
    isNot?: Prisma.CountryWhereInput | null;
};
export type CountryListRelationFilter = {
    every?: Prisma.CountryWhereInput;
    some?: Prisma.CountryWhereInput;
    none?: Prisma.CountryWhereInput;
};
export type CountryOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type CountryCreateNestedOneWithoutStatesInput = {
    create?: Prisma.XOR<Prisma.CountryCreateWithoutStatesInput, Prisma.CountryUncheckedCreateWithoutStatesInput>;
    connectOrCreate?: Prisma.CountryCreateOrConnectWithoutStatesInput;
    connect?: Prisma.CountryWhereUniqueInput;
};
export type CountryUpdateOneRequiredWithoutStatesNestedInput = {
    create?: Prisma.XOR<Prisma.CountryCreateWithoutStatesInput, Prisma.CountryUncheckedCreateWithoutStatesInput>;
    connectOrCreate?: Prisma.CountryCreateOrConnectWithoutStatesInput;
    upsert?: Prisma.CountryUpsertWithoutStatesInput;
    connect?: Prisma.CountryWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CountryUpdateToOneWithWhereWithoutStatesInput, Prisma.CountryUpdateWithoutStatesInput>, Prisma.CountryUncheckedUpdateWithoutStatesInput>;
};
export type CountryCreateNestedOneWithoutProfilesInput = {
    create?: Prisma.XOR<Prisma.CountryCreateWithoutProfilesInput, Prisma.CountryUncheckedCreateWithoutProfilesInput>;
    connectOrCreate?: Prisma.CountryCreateOrConnectWithoutProfilesInput;
    connect?: Prisma.CountryWhereUniqueInput;
};
export type CountryUpdateOneWithoutProfilesNestedInput = {
    create?: Prisma.XOR<Prisma.CountryCreateWithoutProfilesInput, Prisma.CountryUncheckedCreateWithoutProfilesInput>;
    connectOrCreate?: Prisma.CountryCreateOrConnectWithoutProfilesInput;
    upsert?: Prisma.CountryUpsertWithoutProfilesInput;
    disconnect?: Prisma.CountryWhereInput | boolean;
    delete?: Prisma.CountryWhereInput | boolean;
    connect?: Prisma.CountryWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CountryUpdateToOneWithWhereWithoutProfilesInput, Prisma.CountryUpdateWithoutProfilesInput>, Prisma.CountryUncheckedUpdateWithoutProfilesInput>;
};
export type CountryCreateNestedManyWithoutPreferredByPreferencesInput = {
    create?: Prisma.XOR<Prisma.CountryCreateWithoutPreferredByPreferencesInput, Prisma.CountryUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.CountryCreateWithoutPreferredByPreferencesInput[] | Prisma.CountryUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.CountryCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.CountryCreateOrConnectWithoutPreferredByPreferencesInput[];
    connect?: Prisma.CountryWhereUniqueInput | Prisma.CountryWhereUniqueInput[];
};
export type CountryUncheckedCreateNestedManyWithoutPreferredByPreferencesInput = {
    create?: Prisma.XOR<Prisma.CountryCreateWithoutPreferredByPreferencesInput, Prisma.CountryUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.CountryCreateWithoutPreferredByPreferencesInput[] | Prisma.CountryUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.CountryCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.CountryCreateOrConnectWithoutPreferredByPreferencesInput[];
    connect?: Prisma.CountryWhereUniqueInput | Prisma.CountryWhereUniqueInput[];
};
export type CountryUpdateManyWithoutPreferredByPreferencesNestedInput = {
    create?: Prisma.XOR<Prisma.CountryCreateWithoutPreferredByPreferencesInput, Prisma.CountryUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.CountryCreateWithoutPreferredByPreferencesInput[] | Prisma.CountryUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.CountryCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.CountryCreateOrConnectWithoutPreferredByPreferencesInput[];
    upsert?: Prisma.CountryUpsertWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.CountryUpsertWithWhereUniqueWithoutPreferredByPreferencesInput[];
    set?: Prisma.CountryWhereUniqueInput | Prisma.CountryWhereUniqueInput[];
    disconnect?: Prisma.CountryWhereUniqueInput | Prisma.CountryWhereUniqueInput[];
    delete?: Prisma.CountryWhereUniqueInput | Prisma.CountryWhereUniqueInput[];
    connect?: Prisma.CountryWhereUniqueInput | Prisma.CountryWhereUniqueInput[];
    update?: Prisma.CountryUpdateWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.CountryUpdateWithWhereUniqueWithoutPreferredByPreferencesInput[];
    updateMany?: Prisma.CountryUpdateManyWithWhereWithoutPreferredByPreferencesInput | Prisma.CountryUpdateManyWithWhereWithoutPreferredByPreferencesInput[];
    deleteMany?: Prisma.CountryScalarWhereInput | Prisma.CountryScalarWhereInput[];
};
export type CountryUncheckedUpdateManyWithoutPreferredByPreferencesNestedInput = {
    create?: Prisma.XOR<Prisma.CountryCreateWithoutPreferredByPreferencesInput, Prisma.CountryUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.CountryCreateWithoutPreferredByPreferencesInput[] | Prisma.CountryUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.CountryCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.CountryCreateOrConnectWithoutPreferredByPreferencesInput[];
    upsert?: Prisma.CountryUpsertWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.CountryUpsertWithWhereUniqueWithoutPreferredByPreferencesInput[];
    set?: Prisma.CountryWhereUniqueInput | Prisma.CountryWhereUniqueInput[];
    disconnect?: Prisma.CountryWhereUniqueInput | Prisma.CountryWhereUniqueInput[];
    delete?: Prisma.CountryWhereUniqueInput | Prisma.CountryWhereUniqueInput[];
    connect?: Prisma.CountryWhereUniqueInput | Prisma.CountryWhereUniqueInput[];
    update?: Prisma.CountryUpdateWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.CountryUpdateWithWhereUniqueWithoutPreferredByPreferencesInput[];
    updateMany?: Prisma.CountryUpdateManyWithWhereWithoutPreferredByPreferencesInput | Prisma.CountryUpdateManyWithWhereWithoutPreferredByPreferencesInput[];
    deleteMany?: Prisma.CountryScalarWhereInput | Prisma.CountryScalarWhereInput[];
};
export type CountryCreateWithoutStatesInput = {
    name: string;
    slug: string;
    code: string;
    profiles?: Prisma.ProfileCreateNestedManyWithoutCountryInput;
    preferredByPreferences?: Prisma.PreferenceCreateNestedManyWithoutCountriesInput;
};
export type CountryUncheckedCreateWithoutStatesInput = {
    id?: number;
    name: string;
    slug: string;
    code: string;
    profiles?: Prisma.ProfileUncheckedCreateNestedManyWithoutCountryInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedCreateNestedManyWithoutCountriesInput;
};
export type CountryCreateOrConnectWithoutStatesInput = {
    where: Prisma.CountryWhereUniqueInput;
    create: Prisma.XOR<Prisma.CountryCreateWithoutStatesInput, Prisma.CountryUncheckedCreateWithoutStatesInput>;
};
export type CountryUpsertWithoutStatesInput = {
    update: Prisma.XOR<Prisma.CountryUpdateWithoutStatesInput, Prisma.CountryUncheckedUpdateWithoutStatesInput>;
    create: Prisma.XOR<Prisma.CountryCreateWithoutStatesInput, Prisma.CountryUncheckedCreateWithoutStatesInput>;
    where?: Prisma.CountryWhereInput;
};
export type CountryUpdateToOneWithWhereWithoutStatesInput = {
    where?: Prisma.CountryWhereInput;
    data: Prisma.XOR<Prisma.CountryUpdateWithoutStatesInput, Prisma.CountryUncheckedUpdateWithoutStatesInput>;
};
export type CountryUpdateWithoutStatesInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    profiles?: Prisma.ProfileUpdateManyWithoutCountryNestedInput;
    preferredByPreferences?: Prisma.PreferenceUpdateManyWithoutCountriesNestedInput;
};
export type CountryUncheckedUpdateWithoutStatesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    profiles?: Prisma.ProfileUncheckedUpdateManyWithoutCountryNestedInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedUpdateManyWithoutCountriesNestedInput;
};
export type CountryCreateWithoutProfilesInput = {
    name: string;
    slug: string;
    code: string;
    states?: Prisma.StateCreateNestedManyWithoutCountryInput;
    preferredByPreferences?: Prisma.PreferenceCreateNestedManyWithoutCountriesInput;
};
export type CountryUncheckedCreateWithoutProfilesInput = {
    id?: number;
    name: string;
    slug: string;
    code: string;
    states?: Prisma.StateUncheckedCreateNestedManyWithoutCountryInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedCreateNestedManyWithoutCountriesInput;
};
export type CountryCreateOrConnectWithoutProfilesInput = {
    where: Prisma.CountryWhereUniqueInput;
    create: Prisma.XOR<Prisma.CountryCreateWithoutProfilesInput, Prisma.CountryUncheckedCreateWithoutProfilesInput>;
};
export type CountryUpsertWithoutProfilesInput = {
    update: Prisma.XOR<Prisma.CountryUpdateWithoutProfilesInput, Prisma.CountryUncheckedUpdateWithoutProfilesInput>;
    create: Prisma.XOR<Prisma.CountryCreateWithoutProfilesInput, Prisma.CountryUncheckedCreateWithoutProfilesInput>;
    where?: Prisma.CountryWhereInput;
};
export type CountryUpdateToOneWithWhereWithoutProfilesInput = {
    where?: Prisma.CountryWhereInput;
    data: Prisma.XOR<Prisma.CountryUpdateWithoutProfilesInput, Prisma.CountryUncheckedUpdateWithoutProfilesInput>;
};
export type CountryUpdateWithoutProfilesInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    states?: Prisma.StateUpdateManyWithoutCountryNestedInput;
    preferredByPreferences?: Prisma.PreferenceUpdateManyWithoutCountriesNestedInput;
};
export type CountryUncheckedUpdateWithoutProfilesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    states?: Prisma.StateUncheckedUpdateManyWithoutCountryNestedInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedUpdateManyWithoutCountriesNestedInput;
};
export type CountryCreateWithoutPreferredByPreferencesInput = {
    name: string;
    slug: string;
    code: string;
    states?: Prisma.StateCreateNestedManyWithoutCountryInput;
    profiles?: Prisma.ProfileCreateNestedManyWithoutCountryInput;
};
export type CountryUncheckedCreateWithoutPreferredByPreferencesInput = {
    id?: number;
    name: string;
    slug: string;
    code: string;
    states?: Prisma.StateUncheckedCreateNestedManyWithoutCountryInput;
    profiles?: Prisma.ProfileUncheckedCreateNestedManyWithoutCountryInput;
};
export type CountryCreateOrConnectWithoutPreferredByPreferencesInput = {
    where: Prisma.CountryWhereUniqueInput;
    create: Prisma.XOR<Prisma.CountryCreateWithoutPreferredByPreferencesInput, Prisma.CountryUncheckedCreateWithoutPreferredByPreferencesInput>;
};
export type CountryUpsertWithWhereUniqueWithoutPreferredByPreferencesInput = {
    where: Prisma.CountryWhereUniqueInput;
    update: Prisma.XOR<Prisma.CountryUpdateWithoutPreferredByPreferencesInput, Prisma.CountryUncheckedUpdateWithoutPreferredByPreferencesInput>;
    create: Prisma.XOR<Prisma.CountryCreateWithoutPreferredByPreferencesInput, Prisma.CountryUncheckedCreateWithoutPreferredByPreferencesInput>;
};
export type CountryUpdateWithWhereUniqueWithoutPreferredByPreferencesInput = {
    where: Prisma.CountryWhereUniqueInput;
    data: Prisma.XOR<Prisma.CountryUpdateWithoutPreferredByPreferencesInput, Prisma.CountryUncheckedUpdateWithoutPreferredByPreferencesInput>;
};
export type CountryUpdateManyWithWhereWithoutPreferredByPreferencesInput = {
    where: Prisma.CountryScalarWhereInput;
    data: Prisma.XOR<Prisma.CountryUpdateManyMutationInput, Prisma.CountryUncheckedUpdateManyWithoutPreferredByPreferencesInput>;
};
export type CountryScalarWhereInput = {
    AND?: Prisma.CountryScalarWhereInput | Prisma.CountryScalarWhereInput[];
    OR?: Prisma.CountryScalarWhereInput[];
    NOT?: Prisma.CountryScalarWhereInput | Prisma.CountryScalarWhereInput[];
    id?: Prisma.IntFilter<"Country"> | number;
    name?: Prisma.StringFilter<"Country"> | string;
    slug?: Prisma.StringFilter<"Country"> | string;
    code?: Prisma.StringFilter<"Country"> | string;
};
export type CountryUpdateWithoutPreferredByPreferencesInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    states?: Prisma.StateUpdateManyWithoutCountryNestedInput;
    profiles?: Prisma.ProfileUpdateManyWithoutCountryNestedInput;
};
export type CountryUncheckedUpdateWithoutPreferredByPreferencesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    states?: Prisma.StateUncheckedUpdateManyWithoutCountryNestedInput;
    profiles?: Prisma.ProfileUncheckedUpdateManyWithoutCountryNestedInput;
};
export type CountryUncheckedUpdateManyWithoutPreferredByPreferencesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type CountryCountOutputType = {
    states: number;
    profiles: number;
    preferredByPreferences: number;
};
export type CountryCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    states?: boolean | CountryCountOutputTypeCountStatesArgs;
    profiles?: boolean | CountryCountOutputTypeCountProfilesArgs;
    preferredByPreferences?: boolean | CountryCountOutputTypeCountPreferredByPreferencesArgs;
};
export type CountryCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CountryCountOutputTypeSelect<ExtArgs> | null;
};
export type CountryCountOutputTypeCountStatesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StateWhereInput;
};
export type CountryCountOutputTypeCountProfilesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProfileWhereInput;
};
export type CountryCountOutputTypeCountPreferredByPreferencesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PreferenceWhereInput;
};
export type CountrySelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
    code?: boolean;
    states?: boolean | Prisma.Country$statesArgs<ExtArgs>;
    profiles?: boolean | Prisma.Country$profilesArgs<ExtArgs>;
    preferredByPreferences?: boolean | Prisma.Country$preferredByPreferencesArgs<ExtArgs>;
    _count?: boolean | Prisma.CountryCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["country"]>;
export type CountrySelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
    code?: boolean;
}, ExtArgs["result"]["country"]>;
export type CountrySelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
    code?: boolean;
}, ExtArgs["result"]["country"]>;
export type CountrySelectScalar = {
    id?: boolean;
    name?: boolean;
    slug?: boolean;
    code?: boolean;
};
export type CountryOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "slug" | "code", ExtArgs["result"]["country"]>;
export type CountryInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    states?: boolean | Prisma.Country$statesArgs<ExtArgs>;
    profiles?: boolean | Prisma.Country$profilesArgs<ExtArgs>;
    preferredByPreferences?: boolean | Prisma.Country$preferredByPreferencesArgs<ExtArgs>;
    _count?: boolean | Prisma.CountryCountOutputTypeDefaultArgs<ExtArgs>;
};
export type CountryIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type CountryIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $CountryPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Country";
    objects: {
        states: Prisma.$StatePayload<ExtArgs>[];
        profiles: Prisma.$ProfilePayload<ExtArgs>[];
        preferredByPreferences: Prisma.$PreferencePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        name: string;
        slug: string;
        code: string;
    }, ExtArgs["result"]["country"]>;
    composites: {};
};
export type CountryGetPayload<S extends boolean | null | undefined | CountryDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$CountryPayload, S>;
export type CountryCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<CountryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CountryCountAggregateInputType | true;
};
export interface CountryDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Country'];
        meta: {
            name: 'Country';
        };
    };
    findUnique<T extends CountryFindUniqueArgs>(args: Prisma.SelectSubset<T, CountryFindUniqueArgs<ExtArgs>>): Prisma.Prisma__CountryClient<runtime.Types.Result.GetResult<Prisma.$CountryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends CountryFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, CountryFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__CountryClient<runtime.Types.Result.GetResult<Prisma.$CountryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends CountryFindFirstArgs>(args?: Prisma.SelectSubset<T, CountryFindFirstArgs<ExtArgs>>): Prisma.Prisma__CountryClient<runtime.Types.Result.GetResult<Prisma.$CountryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends CountryFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, CountryFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__CountryClient<runtime.Types.Result.GetResult<Prisma.$CountryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends CountryFindManyArgs>(args?: Prisma.SelectSubset<T, CountryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CountryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends CountryCreateArgs>(args: Prisma.SelectSubset<T, CountryCreateArgs<ExtArgs>>): Prisma.Prisma__CountryClient<runtime.Types.Result.GetResult<Prisma.$CountryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends CountryCreateManyArgs>(args?: Prisma.SelectSubset<T, CountryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends CountryCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, CountryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CountryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends CountryDeleteArgs>(args: Prisma.SelectSubset<T, CountryDeleteArgs<ExtArgs>>): Prisma.Prisma__CountryClient<runtime.Types.Result.GetResult<Prisma.$CountryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends CountryUpdateArgs>(args: Prisma.SelectSubset<T, CountryUpdateArgs<ExtArgs>>): Prisma.Prisma__CountryClient<runtime.Types.Result.GetResult<Prisma.$CountryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends CountryDeleteManyArgs>(args?: Prisma.SelectSubset<T, CountryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends CountryUpdateManyArgs>(args: Prisma.SelectSubset<T, CountryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends CountryUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, CountryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CountryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends CountryUpsertArgs>(args: Prisma.SelectSubset<T, CountryUpsertArgs<ExtArgs>>): Prisma.Prisma__CountryClient<runtime.Types.Result.GetResult<Prisma.$CountryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends CountryCountArgs>(args?: Prisma.Subset<T, CountryCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CountryCountAggregateOutputType> : number>;
    aggregate<T extends CountryAggregateArgs>(args: Prisma.Subset<T, CountryAggregateArgs>): Prisma.PrismaPromise<GetCountryAggregateType<T>>;
    groupBy<T extends CountryGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: CountryGroupByArgs['orderBy'];
    } : {
        orderBy?: CountryGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, CountryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCountryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: CountryFieldRefs;
}
export interface Prisma__CountryClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    states<T extends Prisma.Country$statesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Country$statesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    profiles<T extends Prisma.Country$profilesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Country$profilesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    preferredByPreferences<T extends Prisma.Country$preferredByPreferencesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Country$preferredByPreferencesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PreferencePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface CountryFieldRefs {
    readonly id: Prisma.FieldRef<"Country", 'Int'>;
    readonly name: Prisma.FieldRef<"Country", 'String'>;
    readonly slug: Prisma.FieldRef<"Country", 'String'>;
    readonly code: Prisma.FieldRef<"Country", 'String'>;
}
export type CountryFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CountrySelect<ExtArgs> | null;
    omit?: Prisma.CountryOmit<ExtArgs> | null;
    include?: Prisma.CountryInclude<ExtArgs> | null;
    where: Prisma.CountryWhereUniqueInput;
};
export type CountryFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CountrySelect<ExtArgs> | null;
    omit?: Prisma.CountryOmit<ExtArgs> | null;
    include?: Prisma.CountryInclude<ExtArgs> | null;
    where: Prisma.CountryWhereUniqueInput;
};
export type CountryFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CountrySelect<ExtArgs> | null;
    omit?: Prisma.CountryOmit<ExtArgs> | null;
    include?: Prisma.CountryInclude<ExtArgs> | null;
    where?: Prisma.CountryWhereInput;
    orderBy?: Prisma.CountryOrderByWithRelationInput | Prisma.CountryOrderByWithRelationInput[];
    cursor?: Prisma.CountryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CountryScalarFieldEnum | Prisma.CountryScalarFieldEnum[];
};
export type CountryFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CountrySelect<ExtArgs> | null;
    omit?: Prisma.CountryOmit<ExtArgs> | null;
    include?: Prisma.CountryInclude<ExtArgs> | null;
    where?: Prisma.CountryWhereInput;
    orderBy?: Prisma.CountryOrderByWithRelationInput | Prisma.CountryOrderByWithRelationInput[];
    cursor?: Prisma.CountryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CountryScalarFieldEnum | Prisma.CountryScalarFieldEnum[];
};
export type CountryFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CountrySelect<ExtArgs> | null;
    omit?: Prisma.CountryOmit<ExtArgs> | null;
    include?: Prisma.CountryInclude<ExtArgs> | null;
    where?: Prisma.CountryWhereInput;
    orderBy?: Prisma.CountryOrderByWithRelationInput | Prisma.CountryOrderByWithRelationInput[];
    cursor?: Prisma.CountryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CountryScalarFieldEnum | Prisma.CountryScalarFieldEnum[];
};
export type CountryCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CountrySelect<ExtArgs> | null;
    omit?: Prisma.CountryOmit<ExtArgs> | null;
    include?: Prisma.CountryInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CountryCreateInput, Prisma.CountryUncheckedCreateInput>;
};
export type CountryCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.CountryCreateManyInput | Prisma.CountryCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CountryCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CountrySelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CountryOmit<ExtArgs> | null;
    data: Prisma.CountryCreateManyInput | Prisma.CountryCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CountryUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CountrySelect<ExtArgs> | null;
    omit?: Prisma.CountryOmit<ExtArgs> | null;
    include?: Prisma.CountryInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CountryUpdateInput, Prisma.CountryUncheckedUpdateInput>;
    where: Prisma.CountryWhereUniqueInput;
};
export type CountryUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.CountryUpdateManyMutationInput, Prisma.CountryUncheckedUpdateManyInput>;
    where?: Prisma.CountryWhereInput;
    limit?: number;
};
export type CountryUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CountrySelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CountryOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CountryUpdateManyMutationInput, Prisma.CountryUncheckedUpdateManyInput>;
    where?: Prisma.CountryWhereInput;
    limit?: number;
};
export type CountryUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CountrySelect<ExtArgs> | null;
    omit?: Prisma.CountryOmit<ExtArgs> | null;
    include?: Prisma.CountryInclude<ExtArgs> | null;
    where: Prisma.CountryWhereUniqueInput;
    create: Prisma.XOR<Prisma.CountryCreateInput, Prisma.CountryUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.CountryUpdateInput, Prisma.CountryUncheckedUpdateInput>;
};
export type CountryDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CountrySelect<ExtArgs> | null;
    omit?: Prisma.CountryOmit<ExtArgs> | null;
    include?: Prisma.CountryInclude<ExtArgs> | null;
    where: Prisma.CountryWhereUniqueInput;
};
export type CountryDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CountryWhereInput;
    limit?: number;
};
export type Country$statesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Country$profilesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Country$preferredByPreferencesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type CountryDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CountrySelect<ExtArgs> | null;
    omit?: Prisma.CountryOmit<ExtArgs> | null;
    include?: Prisma.CountryInclude<ExtArgs> | null;
};
export {};
