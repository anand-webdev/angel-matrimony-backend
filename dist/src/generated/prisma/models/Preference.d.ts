import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
export type PreferenceModel = runtime.Types.Result.DefaultSelection<Prisma.$PreferencePayload>;
export type AggregatePreference = {
    _count: PreferenceCountAggregateOutputType | null;
    _avg: PreferenceAvgAggregateOutputType | null;
    _sum: PreferenceSumAggregateOutputType | null;
    _min: PreferenceMinAggregateOutputType | null;
    _max: PreferenceMaxAggregateOutputType | null;
};
export type PreferenceAvgAggregateOutputType = {
    minAge: number | null;
    maxAge: number | null;
};
export type PreferenceSumAggregateOutputType = {
    minAge: number | null;
    maxAge: number | null;
};
export type PreferenceMinAggregateOutputType = {
    id: string | null;
    profileId: string | null;
    minAge: number | null;
    maxAge: number | null;
    preferredCity: string | null;
    preferredState: string | null;
    preferredCountry: string | null;
    religion: string | null;
    subCaste: string | null;
    education: string | null;
    profession: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type PreferenceMaxAggregateOutputType = {
    id: string | null;
    profileId: string | null;
    minAge: number | null;
    maxAge: number | null;
    preferredCity: string | null;
    preferredState: string | null;
    preferredCountry: string | null;
    religion: string | null;
    subCaste: string | null;
    education: string | null;
    profession: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type PreferenceCountAggregateOutputType = {
    id: number;
    profileId: number;
    minAge: number;
    maxAge: number;
    preferredCity: number;
    preferredState: number;
    preferredCountry: number;
    religion: number;
    subCaste: number;
    education: number;
    profession: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type PreferenceAvgAggregateInputType = {
    minAge?: true;
    maxAge?: true;
};
export type PreferenceSumAggregateInputType = {
    minAge?: true;
    maxAge?: true;
};
export type PreferenceMinAggregateInputType = {
    id?: true;
    profileId?: true;
    minAge?: true;
    maxAge?: true;
    preferredCity?: true;
    preferredState?: true;
    preferredCountry?: true;
    religion?: true;
    subCaste?: true;
    education?: true;
    profession?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type PreferenceMaxAggregateInputType = {
    id?: true;
    profileId?: true;
    minAge?: true;
    maxAge?: true;
    preferredCity?: true;
    preferredState?: true;
    preferredCountry?: true;
    religion?: true;
    subCaste?: true;
    education?: true;
    profession?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type PreferenceCountAggregateInputType = {
    id?: true;
    profileId?: true;
    minAge?: true;
    maxAge?: true;
    preferredCity?: true;
    preferredState?: true;
    preferredCountry?: true;
    religion?: true;
    subCaste?: true;
    education?: true;
    profession?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type PreferenceAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PreferenceWhereInput;
    orderBy?: Prisma.PreferenceOrderByWithRelationInput | Prisma.PreferenceOrderByWithRelationInput[];
    cursor?: Prisma.PreferenceWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | PreferenceCountAggregateInputType;
    _avg?: PreferenceAvgAggregateInputType;
    _sum?: PreferenceSumAggregateInputType;
    _min?: PreferenceMinAggregateInputType;
    _max?: PreferenceMaxAggregateInputType;
};
export type GetPreferenceAggregateType<T extends PreferenceAggregateArgs> = {
    [P in keyof T & keyof AggregatePreference]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePreference[P]> : Prisma.GetScalarType<T[P], AggregatePreference[P]>;
};
export type PreferenceGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PreferenceWhereInput;
    orderBy?: Prisma.PreferenceOrderByWithAggregationInput | Prisma.PreferenceOrderByWithAggregationInput[];
    by: Prisma.PreferenceScalarFieldEnum[] | Prisma.PreferenceScalarFieldEnum;
    having?: Prisma.PreferenceScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PreferenceCountAggregateInputType | true;
    _avg?: PreferenceAvgAggregateInputType;
    _sum?: PreferenceSumAggregateInputType;
    _min?: PreferenceMinAggregateInputType;
    _max?: PreferenceMaxAggregateInputType;
};
export type PreferenceGroupByOutputType = {
    id: string;
    profileId: string;
    minAge: number;
    maxAge: number;
    preferredCity: string | null;
    preferredState: string | null;
    preferredCountry: string | null;
    religion: string | null;
    subCaste: string | null;
    education: string | null;
    profession: string | null;
    createdAt: Date;
    updatedAt: Date;
    _count: PreferenceCountAggregateOutputType | null;
    _avg: PreferenceAvgAggregateOutputType | null;
    _sum: PreferenceSumAggregateOutputType | null;
    _min: PreferenceMinAggregateOutputType | null;
    _max: PreferenceMaxAggregateOutputType | null;
};
type GetPreferenceGroupByPayload<T extends PreferenceGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PreferenceGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PreferenceGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PreferenceGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PreferenceGroupByOutputType[P]>;
}>>;
export type PreferenceWhereInput = {
    AND?: Prisma.PreferenceWhereInput | Prisma.PreferenceWhereInput[];
    OR?: Prisma.PreferenceWhereInput[];
    NOT?: Prisma.PreferenceWhereInput | Prisma.PreferenceWhereInput[];
    id?: Prisma.StringFilter<"Preference"> | string;
    profileId?: Prisma.StringFilter<"Preference"> | string;
    minAge?: Prisma.IntFilter<"Preference"> | number;
    maxAge?: Prisma.IntFilter<"Preference"> | number;
    preferredCity?: Prisma.StringNullableFilter<"Preference"> | string | null;
    preferredState?: Prisma.StringNullableFilter<"Preference"> | string | null;
    preferredCountry?: Prisma.StringNullableFilter<"Preference"> | string | null;
    religion?: Prisma.StringNullableFilter<"Preference"> | string | null;
    subCaste?: Prisma.StringNullableFilter<"Preference"> | string | null;
    education?: Prisma.StringNullableFilter<"Preference"> | string | null;
    profession?: Prisma.StringNullableFilter<"Preference"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Preference"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Preference"> | Date | string;
    profile?: Prisma.XOR<Prisma.ProfileScalarRelationFilter, Prisma.ProfileWhereInput>;
};
export type PreferenceOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    profileId?: Prisma.SortOrder;
    minAge?: Prisma.SortOrder;
    maxAge?: Prisma.SortOrder;
    preferredCity?: Prisma.SortOrderInput | Prisma.SortOrder;
    preferredState?: Prisma.SortOrderInput | Prisma.SortOrder;
    preferredCountry?: Prisma.SortOrderInput | Prisma.SortOrder;
    religion?: Prisma.SortOrderInput | Prisma.SortOrder;
    subCaste?: Prisma.SortOrderInput | Prisma.SortOrder;
    education?: Prisma.SortOrderInput | Prisma.SortOrder;
    profession?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    profile?: Prisma.ProfileOrderByWithRelationInput;
};
export type PreferenceWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    profileId?: string;
    AND?: Prisma.PreferenceWhereInput | Prisma.PreferenceWhereInput[];
    OR?: Prisma.PreferenceWhereInput[];
    NOT?: Prisma.PreferenceWhereInput | Prisma.PreferenceWhereInput[];
    minAge?: Prisma.IntFilter<"Preference"> | number;
    maxAge?: Prisma.IntFilter<"Preference"> | number;
    preferredCity?: Prisma.StringNullableFilter<"Preference"> | string | null;
    preferredState?: Prisma.StringNullableFilter<"Preference"> | string | null;
    preferredCountry?: Prisma.StringNullableFilter<"Preference"> | string | null;
    religion?: Prisma.StringNullableFilter<"Preference"> | string | null;
    subCaste?: Prisma.StringNullableFilter<"Preference"> | string | null;
    education?: Prisma.StringNullableFilter<"Preference"> | string | null;
    profession?: Prisma.StringNullableFilter<"Preference"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Preference"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Preference"> | Date | string;
    profile?: Prisma.XOR<Prisma.ProfileScalarRelationFilter, Prisma.ProfileWhereInput>;
}, "id" | "profileId">;
export type PreferenceOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    profileId?: Prisma.SortOrder;
    minAge?: Prisma.SortOrder;
    maxAge?: Prisma.SortOrder;
    preferredCity?: Prisma.SortOrderInput | Prisma.SortOrder;
    preferredState?: Prisma.SortOrderInput | Prisma.SortOrder;
    preferredCountry?: Prisma.SortOrderInput | Prisma.SortOrder;
    religion?: Prisma.SortOrderInput | Prisma.SortOrder;
    subCaste?: Prisma.SortOrderInput | Prisma.SortOrder;
    education?: Prisma.SortOrderInput | Prisma.SortOrder;
    profession?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.PreferenceCountOrderByAggregateInput;
    _avg?: Prisma.PreferenceAvgOrderByAggregateInput;
    _max?: Prisma.PreferenceMaxOrderByAggregateInput;
    _min?: Prisma.PreferenceMinOrderByAggregateInput;
    _sum?: Prisma.PreferenceSumOrderByAggregateInput;
};
export type PreferenceScalarWhereWithAggregatesInput = {
    AND?: Prisma.PreferenceScalarWhereWithAggregatesInput | Prisma.PreferenceScalarWhereWithAggregatesInput[];
    OR?: Prisma.PreferenceScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PreferenceScalarWhereWithAggregatesInput | Prisma.PreferenceScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Preference"> | string;
    profileId?: Prisma.StringWithAggregatesFilter<"Preference"> | string;
    minAge?: Prisma.IntWithAggregatesFilter<"Preference"> | number;
    maxAge?: Prisma.IntWithAggregatesFilter<"Preference"> | number;
    preferredCity?: Prisma.StringNullableWithAggregatesFilter<"Preference"> | string | null;
    preferredState?: Prisma.StringNullableWithAggregatesFilter<"Preference"> | string | null;
    preferredCountry?: Prisma.StringNullableWithAggregatesFilter<"Preference"> | string | null;
    religion?: Prisma.StringNullableWithAggregatesFilter<"Preference"> | string | null;
    subCaste?: Prisma.StringNullableWithAggregatesFilter<"Preference"> | string | null;
    education?: Prisma.StringNullableWithAggregatesFilter<"Preference"> | string | null;
    profession?: Prisma.StringNullableWithAggregatesFilter<"Preference"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Preference"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Preference"> | Date | string;
};
export type PreferenceCreateInput = {
    id?: string;
    minAge: number;
    maxAge: number;
    preferredCity?: string | null;
    preferredState?: string | null;
    preferredCountry?: string | null;
    religion?: string | null;
    subCaste?: string | null;
    education?: string | null;
    profession?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    profile: Prisma.ProfileCreateNestedOneWithoutPreferenceInput;
};
export type PreferenceUncheckedCreateInput = {
    id?: string;
    profileId: string;
    minAge: number;
    maxAge: number;
    preferredCity?: string | null;
    preferredState?: string | null;
    preferredCountry?: string | null;
    religion?: string | null;
    subCaste?: string | null;
    education?: string | null;
    profession?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PreferenceUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    minAge?: Prisma.IntFieldUpdateOperationsInput | number;
    maxAge?: Prisma.IntFieldUpdateOperationsInput | number;
    preferredCity?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredState?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredCountry?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    subCaste?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    education?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    profession?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    profile?: Prisma.ProfileUpdateOneRequiredWithoutPreferenceNestedInput;
};
export type PreferenceUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    profileId?: Prisma.StringFieldUpdateOperationsInput | string;
    minAge?: Prisma.IntFieldUpdateOperationsInput | number;
    maxAge?: Prisma.IntFieldUpdateOperationsInput | number;
    preferredCity?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredState?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredCountry?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    subCaste?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    education?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    profession?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PreferenceCreateManyInput = {
    id?: string;
    profileId: string;
    minAge: number;
    maxAge: number;
    preferredCity?: string | null;
    preferredState?: string | null;
    preferredCountry?: string | null;
    religion?: string | null;
    subCaste?: string | null;
    education?: string | null;
    profession?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PreferenceUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    minAge?: Prisma.IntFieldUpdateOperationsInput | number;
    maxAge?: Prisma.IntFieldUpdateOperationsInput | number;
    preferredCity?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredState?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredCountry?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    subCaste?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    education?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    profession?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PreferenceUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    profileId?: Prisma.StringFieldUpdateOperationsInput | string;
    minAge?: Prisma.IntFieldUpdateOperationsInput | number;
    maxAge?: Prisma.IntFieldUpdateOperationsInput | number;
    preferredCity?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredState?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredCountry?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    subCaste?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    education?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    profession?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PreferenceNullableScalarRelationFilter = {
    is?: Prisma.PreferenceWhereInput | null;
    isNot?: Prisma.PreferenceWhereInput | null;
};
export type PreferenceCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    profileId?: Prisma.SortOrder;
    minAge?: Prisma.SortOrder;
    maxAge?: Prisma.SortOrder;
    preferredCity?: Prisma.SortOrder;
    preferredState?: Prisma.SortOrder;
    preferredCountry?: Prisma.SortOrder;
    religion?: Prisma.SortOrder;
    subCaste?: Prisma.SortOrder;
    education?: Prisma.SortOrder;
    profession?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type PreferenceAvgOrderByAggregateInput = {
    minAge?: Prisma.SortOrder;
    maxAge?: Prisma.SortOrder;
};
export type PreferenceMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    profileId?: Prisma.SortOrder;
    minAge?: Prisma.SortOrder;
    maxAge?: Prisma.SortOrder;
    preferredCity?: Prisma.SortOrder;
    preferredState?: Prisma.SortOrder;
    preferredCountry?: Prisma.SortOrder;
    religion?: Prisma.SortOrder;
    subCaste?: Prisma.SortOrder;
    education?: Prisma.SortOrder;
    profession?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type PreferenceMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    profileId?: Prisma.SortOrder;
    minAge?: Prisma.SortOrder;
    maxAge?: Prisma.SortOrder;
    preferredCity?: Prisma.SortOrder;
    preferredState?: Prisma.SortOrder;
    preferredCountry?: Prisma.SortOrder;
    religion?: Prisma.SortOrder;
    subCaste?: Prisma.SortOrder;
    education?: Prisma.SortOrder;
    profession?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type PreferenceSumOrderByAggregateInput = {
    minAge?: Prisma.SortOrder;
    maxAge?: Prisma.SortOrder;
};
export type PreferenceCreateNestedOneWithoutProfileInput = {
    create?: Prisma.XOR<Prisma.PreferenceCreateWithoutProfileInput, Prisma.PreferenceUncheckedCreateWithoutProfileInput>;
    connectOrCreate?: Prisma.PreferenceCreateOrConnectWithoutProfileInput;
    connect?: Prisma.PreferenceWhereUniqueInput;
};
export type PreferenceUncheckedCreateNestedOneWithoutProfileInput = {
    create?: Prisma.XOR<Prisma.PreferenceCreateWithoutProfileInput, Prisma.PreferenceUncheckedCreateWithoutProfileInput>;
    connectOrCreate?: Prisma.PreferenceCreateOrConnectWithoutProfileInput;
    connect?: Prisma.PreferenceWhereUniqueInput;
};
export type PreferenceUpdateOneWithoutProfileNestedInput = {
    create?: Prisma.XOR<Prisma.PreferenceCreateWithoutProfileInput, Prisma.PreferenceUncheckedCreateWithoutProfileInput>;
    connectOrCreate?: Prisma.PreferenceCreateOrConnectWithoutProfileInput;
    upsert?: Prisma.PreferenceUpsertWithoutProfileInput;
    disconnect?: Prisma.PreferenceWhereInput | boolean;
    delete?: Prisma.PreferenceWhereInput | boolean;
    connect?: Prisma.PreferenceWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PreferenceUpdateToOneWithWhereWithoutProfileInput, Prisma.PreferenceUpdateWithoutProfileInput>, Prisma.PreferenceUncheckedUpdateWithoutProfileInput>;
};
export type PreferenceUncheckedUpdateOneWithoutProfileNestedInput = {
    create?: Prisma.XOR<Prisma.PreferenceCreateWithoutProfileInput, Prisma.PreferenceUncheckedCreateWithoutProfileInput>;
    connectOrCreate?: Prisma.PreferenceCreateOrConnectWithoutProfileInput;
    upsert?: Prisma.PreferenceUpsertWithoutProfileInput;
    disconnect?: Prisma.PreferenceWhereInput | boolean;
    delete?: Prisma.PreferenceWhereInput | boolean;
    connect?: Prisma.PreferenceWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PreferenceUpdateToOneWithWhereWithoutProfileInput, Prisma.PreferenceUpdateWithoutProfileInput>, Prisma.PreferenceUncheckedUpdateWithoutProfileInput>;
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type PreferenceCreateWithoutProfileInput = {
    id?: string;
    minAge: number;
    maxAge: number;
    preferredCity?: string | null;
    preferredState?: string | null;
    preferredCountry?: string | null;
    religion?: string | null;
    subCaste?: string | null;
    education?: string | null;
    profession?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PreferenceUncheckedCreateWithoutProfileInput = {
    id?: string;
    minAge: number;
    maxAge: number;
    preferredCity?: string | null;
    preferredState?: string | null;
    preferredCountry?: string | null;
    religion?: string | null;
    subCaste?: string | null;
    education?: string | null;
    profession?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PreferenceCreateOrConnectWithoutProfileInput = {
    where: Prisma.PreferenceWhereUniqueInput;
    create: Prisma.XOR<Prisma.PreferenceCreateWithoutProfileInput, Prisma.PreferenceUncheckedCreateWithoutProfileInput>;
};
export type PreferenceUpsertWithoutProfileInput = {
    update: Prisma.XOR<Prisma.PreferenceUpdateWithoutProfileInput, Prisma.PreferenceUncheckedUpdateWithoutProfileInput>;
    create: Prisma.XOR<Prisma.PreferenceCreateWithoutProfileInput, Prisma.PreferenceUncheckedCreateWithoutProfileInput>;
    where?: Prisma.PreferenceWhereInput;
};
export type PreferenceUpdateToOneWithWhereWithoutProfileInput = {
    where?: Prisma.PreferenceWhereInput;
    data: Prisma.XOR<Prisma.PreferenceUpdateWithoutProfileInput, Prisma.PreferenceUncheckedUpdateWithoutProfileInput>;
};
export type PreferenceUpdateWithoutProfileInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    minAge?: Prisma.IntFieldUpdateOperationsInput | number;
    maxAge?: Prisma.IntFieldUpdateOperationsInput | number;
    preferredCity?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredState?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredCountry?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    subCaste?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    education?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    profession?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PreferenceUncheckedUpdateWithoutProfileInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    minAge?: Prisma.IntFieldUpdateOperationsInput | number;
    maxAge?: Prisma.IntFieldUpdateOperationsInput | number;
    preferredCity?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredState?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    preferredCountry?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    religion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    subCaste?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    education?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    profession?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PreferenceSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    profileId?: boolean;
    minAge?: boolean;
    maxAge?: boolean;
    preferredCity?: boolean;
    preferredState?: boolean;
    preferredCountry?: boolean;
    religion?: boolean;
    subCaste?: boolean;
    education?: boolean;
    profession?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    profile?: boolean | Prisma.ProfileDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["preference"]>;
export type PreferenceSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    profileId?: boolean;
    minAge?: boolean;
    maxAge?: boolean;
    preferredCity?: boolean;
    preferredState?: boolean;
    preferredCountry?: boolean;
    religion?: boolean;
    subCaste?: boolean;
    education?: boolean;
    profession?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    profile?: boolean | Prisma.ProfileDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["preference"]>;
export type PreferenceSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    profileId?: boolean;
    minAge?: boolean;
    maxAge?: boolean;
    preferredCity?: boolean;
    preferredState?: boolean;
    preferredCountry?: boolean;
    religion?: boolean;
    subCaste?: boolean;
    education?: boolean;
    profession?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    profile?: boolean | Prisma.ProfileDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["preference"]>;
export type PreferenceSelectScalar = {
    id?: boolean;
    profileId?: boolean;
    minAge?: boolean;
    maxAge?: boolean;
    preferredCity?: boolean;
    preferredState?: boolean;
    preferredCountry?: boolean;
    religion?: boolean;
    subCaste?: boolean;
    education?: boolean;
    profession?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type PreferenceOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "profileId" | "minAge" | "maxAge" | "preferredCity" | "preferredState" | "preferredCountry" | "religion" | "subCaste" | "education" | "profession" | "createdAt" | "updatedAt", ExtArgs["result"]["preference"]>;
export type PreferenceInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    profile?: boolean | Prisma.ProfileDefaultArgs<ExtArgs>;
};
export type PreferenceIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    profile?: boolean | Prisma.ProfileDefaultArgs<ExtArgs>;
};
export type PreferenceIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    profile?: boolean | Prisma.ProfileDefaultArgs<ExtArgs>;
};
export type $PreferencePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Preference";
    objects: {
        profile: Prisma.$ProfilePayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        profileId: string;
        minAge: number;
        maxAge: number;
        preferredCity: string | null;
        preferredState: string | null;
        preferredCountry: string | null;
        religion: string | null;
        subCaste: string | null;
        education: string | null;
        profession: string | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["preference"]>;
    composites: {};
};
export type PreferenceGetPayload<S extends boolean | null | undefined | PreferenceDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PreferencePayload, S>;
export type PreferenceCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PreferenceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PreferenceCountAggregateInputType | true;
};
export interface PreferenceDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Preference'];
        meta: {
            name: 'Preference';
        };
    };
    findUnique<T extends PreferenceFindUniqueArgs>(args: Prisma.SelectSubset<T, PreferenceFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PreferenceClient<runtime.Types.Result.GetResult<Prisma.$PreferencePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends PreferenceFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PreferenceFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PreferenceClient<runtime.Types.Result.GetResult<Prisma.$PreferencePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends PreferenceFindFirstArgs>(args?: Prisma.SelectSubset<T, PreferenceFindFirstArgs<ExtArgs>>): Prisma.Prisma__PreferenceClient<runtime.Types.Result.GetResult<Prisma.$PreferencePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends PreferenceFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PreferenceFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PreferenceClient<runtime.Types.Result.GetResult<Prisma.$PreferencePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends PreferenceFindManyArgs>(args?: Prisma.SelectSubset<T, PreferenceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PreferencePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends PreferenceCreateArgs>(args: Prisma.SelectSubset<T, PreferenceCreateArgs<ExtArgs>>): Prisma.Prisma__PreferenceClient<runtime.Types.Result.GetResult<Prisma.$PreferencePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends PreferenceCreateManyArgs>(args?: Prisma.SelectSubset<T, PreferenceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends PreferenceCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, PreferenceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PreferencePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends PreferenceDeleteArgs>(args: Prisma.SelectSubset<T, PreferenceDeleteArgs<ExtArgs>>): Prisma.Prisma__PreferenceClient<runtime.Types.Result.GetResult<Prisma.$PreferencePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends PreferenceUpdateArgs>(args: Prisma.SelectSubset<T, PreferenceUpdateArgs<ExtArgs>>): Prisma.Prisma__PreferenceClient<runtime.Types.Result.GetResult<Prisma.$PreferencePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends PreferenceDeleteManyArgs>(args?: Prisma.SelectSubset<T, PreferenceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends PreferenceUpdateManyArgs>(args: Prisma.SelectSubset<T, PreferenceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends PreferenceUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, PreferenceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PreferencePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends PreferenceUpsertArgs>(args: Prisma.SelectSubset<T, PreferenceUpsertArgs<ExtArgs>>): Prisma.Prisma__PreferenceClient<runtime.Types.Result.GetResult<Prisma.$PreferencePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends PreferenceCountArgs>(args?: Prisma.Subset<T, PreferenceCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PreferenceCountAggregateOutputType> : number>;
    aggregate<T extends PreferenceAggregateArgs>(args: Prisma.Subset<T, PreferenceAggregateArgs>): Prisma.PrismaPromise<GetPreferenceAggregateType<T>>;
    groupBy<T extends PreferenceGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PreferenceGroupByArgs['orderBy'];
    } : {
        orderBy?: PreferenceGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PreferenceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPreferenceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: PreferenceFieldRefs;
}
export interface Prisma__PreferenceClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    profile<T extends Prisma.ProfileDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ProfileDefaultArgs<ExtArgs>>): Prisma.Prisma__ProfileClient<runtime.Types.Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface PreferenceFieldRefs {
    readonly id: Prisma.FieldRef<"Preference", 'String'>;
    readonly profileId: Prisma.FieldRef<"Preference", 'String'>;
    readonly minAge: Prisma.FieldRef<"Preference", 'Int'>;
    readonly maxAge: Prisma.FieldRef<"Preference", 'Int'>;
    readonly preferredCity: Prisma.FieldRef<"Preference", 'String'>;
    readonly preferredState: Prisma.FieldRef<"Preference", 'String'>;
    readonly preferredCountry: Prisma.FieldRef<"Preference", 'String'>;
    readonly religion: Prisma.FieldRef<"Preference", 'String'>;
    readonly subCaste: Prisma.FieldRef<"Preference", 'String'>;
    readonly education: Prisma.FieldRef<"Preference", 'String'>;
    readonly profession: Prisma.FieldRef<"Preference", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Preference", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Preference", 'DateTime'>;
}
export type PreferenceFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PreferenceSelect<ExtArgs> | null;
    omit?: Prisma.PreferenceOmit<ExtArgs> | null;
    include?: Prisma.PreferenceInclude<ExtArgs> | null;
    where: Prisma.PreferenceWhereUniqueInput;
};
export type PreferenceFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PreferenceSelect<ExtArgs> | null;
    omit?: Prisma.PreferenceOmit<ExtArgs> | null;
    include?: Prisma.PreferenceInclude<ExtArgs> | null;
    where: Prisma.PreferenceWhereUniqueInput;
};
export type PreferenceFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type PreferenceFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type PreferenceFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type PreferenceCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PreferenceSelect<ExtArgs> | null;
    omit?: Prisma.PreferenceOmit<ExtArgs> | null;
    include?: Prisma.PreferenceInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PreferenceCreateInput, Prisma.PreferenceUncheckedCreateInput>;
};
export type PreferenceCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.PreferenceCreateManyInput | Prisma.PreferenceCreateManyInput[];
    skipDuplicates?: boolean;
};
export type PreferenceCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PreferenceSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PreferenceOmit<ExtArgs> | null;
    data: Prisma.PreferenceCreateManyInput | Prisma.PreferenceCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.PreferenceIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type PreferenceUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PreferenceSelect<ExtArgs> | null;
    omit?: Prisma.PreferenceOmit<ExtArgs> | null;
    include?: Prisma.PreferenceInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PreferenceUpdateInput, Prisma.PreferenceUncheckedUpdateInput>;
    where: Prisma.PreferenceWhereUniqueInput;
};
export type PreferenceUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.PreferenceUpdateManyMutationInput, Prisma.PreferenceUncheckedUpdateManyInput>;
    where?: Prisma.PreferenceWhereInput;
    limit?: number;
};
export type PreferenceUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PreferenceSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PreferenceOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PreferenceUpdateManyMutationInput, Prisma.PreferenceUncheckedUpdateManyInput>;
    where?: Prisma.PreferenceWhereInput;
    limit?: number;
    include?: Prisma.PreferenceIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type PreferenceUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PreferenceSelect<ExtArgs> | null;
    omit?: Prisma.PreferenceOmit<ExtArgs> | null;
    include?: Prisma.PreferenceInclude<ExtArgs> | null;
    where: Prisma.PreferenceWhereUniqueInput;
    create: Prisma.XOR<Prisma.PreferenceCreateInput, Prisma.PreferenceUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.PreferenceUpdateInput, Prisma.PreferenceUncheckedUpdateInput>;
};
export type PreferenceDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PreferenceSelect<ExtArgs> | null;
    omit?: Prisma.PreferenceOmit<ExtArgs> | null;
    include?: Prisma.PreferenceInclude<ExtArgs> | null;
    where: Prisma.PreferenceWhereUniqueInput;
};
export type PreferenceDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PreferenceWhereInput;
    limit?: number;
};
export type PreferenceDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PreferenceSelect<ExtArgs> | null;
    omit?: Prisma.PreferenceOmit<ExtArgs> | null;
    include?: Prisma.PreferenceInclude<ExtArgs> | null;
};
export {};
