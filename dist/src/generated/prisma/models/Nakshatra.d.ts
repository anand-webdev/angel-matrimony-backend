import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
export type NakshatraModel = runtime.Types.Result.DefaultSelection<Prisma.$NakshatraPayload>;
export type AggregateNakshatra = {
    _count: NakshatraCountAggregateOutputType | null;
    _avg: NakshatraAvgAggregateOutputType | null;
    _sum: NakshatraSumAggregateOutputType | null;
    _min: NakshatraMinAggregateOutputType | null;
    _max: NakshatraMaxAggregateOutputType | null;
};
export type NakshatraAvgAggregateOutputType = {
    id: number | null;
};
export type NakshatraSumAggregateOutputType = {
    id: number | null;
};
export type NakshatraMinAggregateOutputType = {
    id: number | null;
    name: string | null;
    slug: string | null;
};
export type NakshatraMaxAggregateOutputType = {
    id: number | null;
    name: string | null;
    slug: string | null;
};
export type NakshatraCountAggregateOutputType = {
    id: number;
    name: number;
    slug: number;
    _all: number;
};
export type NakshatraAvgAggregateInputType = {
    id?: true;
};
export type NakshatraSumAggregateInputType = {
    id?: true;
};
export type NakshatraMinAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
};
export type NakshatraMaxAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
};
export type NakshatraCountAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
    _all?: true;
};
export type NakshatraAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.NakshatraWhereInput;
    orderBy?: Prisma.NakshatraOrderByWithRelationInput | Prisma.NakshatraOrderByWithRelationInput[];
    cursor?: Prisma.NakshatraWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | NakshatraCountAggregateInputType;
    _avg?: NakshatraAvgAggregateInputType;
    _sum?: NakshatraSumAggregateInputType;
    _min?: NakshatraMinAggregateInputType;
    _max?: NakshatraMaxAggregateInputType;
};
export type GetNakshatraAggregateType<T extends NakshatraAggregateArgs> = {
    [P in keyof T & keyof AggregateNakshatra]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateNakshatra[P]> : Prisma.GetScalarType<T[P], AggregateNakshatra[P]>;
};
export type NakshatraGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.NakshatraWhereInput;
    orderBy?: Prisma.NakshatraOrderByWithAggregationInput | Prisma.NakshatraOrderByWithAggregationInput[];
    by: Prisma.NakshatraScalarFieldEnum[] | Prisma.NakshatraScalarFieldEnum;
    having?: Prisma.NakshatraScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: NakshatraCountAggregateInputType | true;
    _avg?: NakshatraAvgAggregateInputType;
    _sum?: NakshatraSumAggregateInputType;
    _min?: NakshatraMinAggregateInputType;
    _max?: NakshatraMaxAggregateInputType;
};
export type NakshatraGroupByOutputType = {
    id: number;
    name: string;
    slug: string;
    _count: NakshatraCountAggregateOutputType | null;
    _avg: NakshatraAvgAggregateOutputType | null;
    _sum: NakshatraSumAggregateOutputType | null;
    _min: NakshatraMinAggregateOutputType | null;
    _max: NakshatraMaxAggregateOutputType | null;
};
type GetNakshatraGroupByPayload<T extends NakshatraGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<NakshatraGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof NakshatraGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], NakshatraGroupByOutputType[P]> : Prisma.GetScalarType<T[P], NakshatraGroupByOutputType[P]>;
}>>;
export type NakshatraWhereInput = {
    AND?: Prisma.NakshatraWhereInput | Prisma.NakshatraWhereInput[];
    OR?: Prisma.NakshatraWhereInput[];
    NOT?: Prisma.NakshatraWhereInput | Prisma.NakshatraWhereInput[];
    id?: Prisma.IntFilter<"Nakshatra"> | number;
    name?: Prisma.StringFilter<"Nakshatra"> | string;
    slug?: Prisma.StringFilter<"Nakshatra"> | string;
    profiles?: Prisma.ProfileListRelationFilter;
    preferredByPreferences?: Prisma.PreferenceListRelationFilter;
};
export type NakshatraOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    profiles?: Prisma.ProfileOrderByRelationAggregateInput;
    preferredByPreferences?: Prisma.PreferenceOrderByRelationAggregateInput;
};
export type NakshatraWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    name?: string;
    slug?: string;
    AND?: Prisma.NakshatraWhereInput | Prisma.NakshatraWhereInput[];
    OR?: Prisma.NakshatraWhereInput[];
    NOT?: Prisma.NakshatraWhereInput | Prisma.NakshatraWhereInput[];
    profiles?: Prisma.ProfileListRelationFilter;
    preferredByPreferences?: Prisma.PreferenceListRelationFilter;
}, "id" | "name" | "slug">;
export type NakshatraOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    _count?: Prisma.NakshatraCountOrderByAggregateInput;
    _avg?: Prisma.NakshatraAvgOrderByAggregateInput;
    _max?: Prisma.NakshatraMaxOrderByAggregateInput;
    _min?: Prisma.NakshatraMinOrderByAggregateInput;
    _sum?: Prisma.NakshatraSumOrderByAggregateInput;
};
export type NakshatraScalarWhereWithAggregatesInput = {
    AND?: Prisma.NakshatraScalarWhereWithAggregatesInput | Prisma.NakshatraScalarWhereWithAggregatesInput[];
    OR?: Prisma.NakshatraScalarWhereWithAggregatesInput[];
    NOT?: Prisma.NakshatraScalarWhereWithAggregatesInput | Prisma.NakshatraScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Nakshatra"> | number;
    name?: Prisma.StringWithAggregatesFilter<"Nakshatra"> | string;
    slug?: Prisma.StringWithAggregatesFilter<"Nakshatra"> | string;
};
export type NakshatraCreateInput = {
    name: string;
    slug: string;
    profiles?: Prisma.ProfileCreateNestedManyWithoutNakshatraInput;
    preferredByPreferences?: Prisma.PreferenceCreateNestedManyWithoutNakshatrasInput;
};
export type NakshatraUncheckedCreateInput = {
    id?: number;
    name: string;
    slug: string;
    profiles?: Prisma.ProfileUncheckedCreateNestedManyWithoutNakshatraInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedCreateNestedManyWithoutNakshatrasInput;
};
export type NakshatraUpdateInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    profiles?: Prisma.ProfileUpdateManyWithoutNakshatraNestedInput;
    preferredByPreferences?: Prisma.PreferenceUpdateManyWithoutNakshatrasNestedInput;
};
export type NakshatraUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    profiles?: Prisma.ProfileUncheckedUpdateManyWithoutNakshatraNestedInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedUpdateManyWithoutNakshatrasNestedInput;
};
export type NakshatraCreateManyInput = {
    id?: number;
    name: string;
    slug: string;
};
export type NakshatraUpdateManyMutationInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type NakshatraUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type NakshatraCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
};
export type NakshatraAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type NakshatraMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
};
export type NakshatraMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
};
export type NakshatraSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type NakshatraNullableScalarRelationFilter = {
    is?: Prisma.NakshatraWhereInput | null;
    isNot?: Prisma.NakshatraWhereInput | null;
};
export type NakshatraListRelationFilter = {
    every?: Prisma.NakshatraWhereInput;
    some?: Prisma.NakshatraWhereInput;
    none?: Prisma.NakshatraWhereInput;
};
export type NakshatraOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type NakshatraCreateNestedOneWithoutProfilesInput = {
    create?: Prisma.XOR<Prisma.NakshatraCreateWithoutProfilesInput, Prisma.NakshatraUncheckedCreateWithoutProfilesInput>;
    connectOrCreate?: Prisma.NakshatraCreateOrConnectWithoutProfilesInput;
    connect?: Prisma.NakshatraWhereUniqueInput;
};
export type NakshatraUpdateOneWithoutProfilesNestedInput = {
    create?: Prisma.XOR<Prisma.NakshatraCreateWithoutProfilesInput, Prisma.NakshatraUncheckedCreateWithoutProfilesInput>;
    connectOrCreate?: Prisma.NakshatraCreateOrConnectWithoutProfilesInput;
    upsert?: Prisma.NakshatraUpsertWithoutProfilesInput;
    disconnect?: Prisma.NakshatraWhereInput | boolean;
    delete?: Prisma.NakshatraWhereInput | boolean;
    connect?: Prisma.NakshatraWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.NakshatraUpdateToOneWithWhereWithoutProfilesInput, Prisma.NakshatraUpdateWithoutProfilesInput>, Prisma.NakshatraUncheckedUpdateWithoutProfilesInput>;
};
export type NakshatraCreateNestedManyWithoutPreferredByPreferencesInput = {
    create?: Prisma.XOR<Prisma.NakshatraCreateWithoutPreferredByPreferencesInput, Prisma.NakshatraUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.NakshatraCreateWithoutPreferredByPreferencesInput[] | Prisma.NakshatraUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.NakshatraCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.NakshatraCreateOrConnectWithoutPreferredByPreferencesInput[];
    connect?: Prisma.NakshatraWhereUniqueInput | Prisma.NakshatraWhereUniqueInput[];
};
export type NakshatraUncheckedCreateNestedManyWithoutPreferredByPreferencesInput = {
    create?: Prisma.XOR<Prisma.NakshatraCreateWithoutPreferredByPreferencesInput, Prisma.NakshatraUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.NakshatraCreateWithoutPreferredByPreferencesInput[] | Prisma.NakshatraUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.NakshatraCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.NakshatraCreateOrConnectWithoutPreferredByPreferencesInput[];
    connect?: Prisma.NakshatraWhereUniqueInput | Prisma.NakshatraWhereUniqueInput[];
};
export type NakshatraUpdateManyWithoutPreferredByPreferencesNestedInput = {
    create?: Prisma.XOR<Prisma.NakshatraCreateWithoutPreferredByPreferencesInput, Prisma.NakshatraUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.NakshatraCreateWithoutPreferredByPreferencesInput[] | Prisma.NakshatraUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.NakshatraCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.NakshatraCreateOrConnectWithoutPreferredByPreferencesInput[];
    upsert?: Prisma.NakshatraUpsertWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.NakshatraUpsertWithWhereUniqueWithoutPreferredByPreferencesInput[];
    set?: Prisma.NakshatraWhereUniqueInput | Prisma.NakshatraWhereUniqueInput[];
    disconnect?: Prisma.NakshatraWhereUniqueInput | Prisma.NakshatraWhereUniqueInput[];
    delete?: Prisma.NakshatraWhereUniqueInput | Prisma.NakshatraWhereUniqueInput[];
    connect?: Prisma.NakshatraWhereUniqueInput | Prisma.NakshatraWhereUniqueInput[];
    update?: Prisma.NakshatraUpdateWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.NakshatraUpdateWithWhereUniqueWithoutPreferredByPreferencesInput[];
    updateMany?: Prisma.NakshatraUpdateManyWithWhereWithoutPreferredByPreferencesInput | Prisma.NakshatraUpdateManyWithWhereWithoutPreferredByPreferencesInput[];
    deleteMany?: Prisma.NakshatraScalarWhereInput | Prisma.NakshatraScalarWhereInput[];
};
export type NakshatraUncheckedUpdateManyWithoutPreferredByPreferencesNestedInput = {
    create?: Prisma.XOR<Prisma.NakshatraCreateWithoutPreferredByPreferencesInput, Prisma.NakshatraUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.NakshatraCreateWithoutPreferredByPreferencesInput[] | Prisma.NakshatraUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.NakshatraCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.NakshatraCreateOrConnectWithoutPreferredByPreferencesInput[];
    upsert?: Prisma.NakshatraUpsertWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.NakshatraUpsertWithWhereUniqueWithoutPreferredByPreferencesInput[];
    set?: Prisma.NakshatraWhereUniqueInput | Prisma.NakshatraWhereUniqueInput[];
    disconnect?: Prisma.NakshatraWhereUniqueInput | Prisma.NakshatraWhereUniqueInput[];
    delete?: Prisma.NakshatraWhereUniqueInput | Prisma.NakshatraWhereUniqueInput[];
    connect?: Prisma.NakshatraWhereUniqueInput | Prisma.NakshatraWhereUniqueInput[];
    update?: Prisma.NakshatraUpdateWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.NakshatraUpdateWithWhereUniqueWithoutPreferredByPreferencesInput[];
    updateMany?: Prisma.NakshatraUpdateManyWithWhereWithoutPreferredByPreferencesInput | Prisma.NakshatraUpdateManyWithWhereWithoutPreferredByPreferencesInput[];
    deleteMany?: Prisma.NakshatraScalarWhereInput | Prisma.NakshatraScalarWhereInput[];
};
export type NakshatraCreateWithoutProfilesInput = {
    name: string;
    slug: string;
    preferredByPreferences?: Prisma.PreferenceCreateNestedManyWithoutNakshatrasInput;
};
export type NakshatraUncheckedCreateWithoutProfilesInput = {
    id?: number;
    name: string;
    slug: string;
    preferredByPreferences?: Prisma.PreferenceUncheckedCreateNestedManyWithoutNakshatrasInput;
};
export type NakshatraCreateOrConnectWithoutProfilesInput = {
    where: Prisma.NakshatraWhereUniqueInput;
    create: Prisma.XOR<Prisma.NakshatraCreateWithoutProfilesInput, Prisma.NakshatraUncheckedCreateWithoutProfilesInput>;
};
export type NakshatraUpsertWithoutProfilesInput = {
    update: Prisma.XOR<Prisma.NakshatraUpdateWithoutProfilesInput, Prisma.NakshatraUncheckedUpdateWithoutProfilesInput>;
    create: Prisma.XOR<Prisma.NakshatraCreateWithoutProfilesInput, Prisma.NakshatraUncheckedCreateWithoutProfilesInput>;
    where?: Prisma.NakshatraWhereInput;
};
export type NakshatraUpdateToOneWithWhereWithoutProfilesInput = {
    where?: Prisma.NakshatraWhereInput;
    data: Prisma.XOR<Prisma.NakshatraUpdateWithoutProfilesInput, Prisma.NakshatraUncheckedUpdateWithoutProfilesInput>;
};
export type NakshatraUpdateWithoutProfilesInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    preferredByPreferences?: Prisma.PreferenceUpdateManyWithoutNakshatrasNestedInput;
};
export type NakshatraUncheckedUpdateWithoutProfilesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    preferredByPreferences?: Prisma.PreferenceUncheckedUpdateManyWithoutNakshatrasNestedInput;
};
export type NakshatraCreateWithoutPreferredByPreferencesInput = {
    name: string;
    slug: string;
    profiles?: Prisma.ProfileCreateNestedManyWithoutNakshatraInput;
};
export type NakshatraUncheckedCreateWithoutPreferredByPreferencesInput = {
    id?: number;
    name: string;
    slug: string;
    profiles?: Prisma.ProfileUncheckedCreateNestedManyWithoutNakshatraInput;
};
export type NakshatraCreateOrConnectWithoutPreferredByPreferencesInput = {
    where: Prisma.NakshatraWhereUniqueInput;
    create: Prisma.XOR<Prisma.NakshatraCreateWithoutPreferredByPreferencesInput, Prisma.NakshatraUncheckedCreateWithoutPreferredByPreferencesInput>;
};
export type NakshatraUpsertWithWhereUniqueWithoutPreferredByPreferencesInput = {
    where: Prisma.NakshatraWhereUniqueInput;
    update: Prisma.XOR<Prisma.NakshatraUpdateWithoutPreferredByPreferencesInput, Prisma.NakshatraUncheckedUpdateWithoutPreferredByPreferencesInput>;
    create: Prisma.XOR<Prisma.NakshatraCreateWithoutPreferredByPreferencesInput, Prisma.NakshatraUncheckedCreateWithoutPreferredByPreferencesInput>;
};
export type NakshatraUpdateWithWhereUniqueWithoutPreferredByPreferencesInput = {
    where: Prisma.NakshatraWhereUniqueInput;
    data: Prisma.XOR<Prisma.NakshatraUpdateWithoutPreferredByPreferencesInput, Prisma.NakshatraUncheckedUpdateWithoutPreferredByPreferencesInput>;
};
export type NakshatraUpdateManyWithWhereWithoutPreferredByPreferencesInput = {
    where: Prisma.NakshatraScalarWhereInput;
    data: Prisma.XOR<Prisma.NakshatraUpdateManyMutationInput, Prisma.NakshatraUncheckedUpdateManyWithoutPreferredByPreferencesInput>;
};
export type NakshatraScalarWhereInput = {
    AND?: Prisma.NakshatraScalarWhereInput | Prisma.NakshatraScalarWhereInput[];
    OR?: Prisma.NakshatraScalarWhereInput[];
    NOT?: Prisma.NakshatraScalarWhereInput | Prisma.NakshatraScalarWhereInput[];
    id?: Prisma.IntFilter<"Nakshatra"> | number;
    name?: Prisma.StringFilter<"Nakshatra"> | string;
    slug?: Prisma.StringFilter<"Nakshatra"> | string;
};
export type NakshatraUpdateWithoutPreferredByPreferencesInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    profiles?: Prisma.ProfileUpdateManyWithoutNakshatraNestedInput;
};
export type NakshatraUncheckedUpdateWithoutPreferredByPreferencesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    profiles?: Prisma.ProfileUncheckedUpdateManyWithoutNakshatraNestedInput;
};
export type NakshatraUncheckedUpdateManyWithoutPreferredByPreferencesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type NakshatraCountOutputType = {
    profiles: number;
    preferredByPreferences: number;
};
export type NakshatraCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    profiles?: boolean | NakshatraCountOutputTypeCountProfilesArgs;
    preferredByPreferences?: boolean | NakshatraCountOutputTypeCountPreferredByPreferencesArgs;
};
export type NakshatraCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NakshatraCountOutputTypeSelect<ExtArgs> | null;
};
export type NakshatraCountOutputTypeCountProfilesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProfileWhereInput;
};
export type NakshatraCountOutputTypeCountPreferredByPreferencesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PreferenceWhereInput;
};
export type NakshatraSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
    profiles?: boolean | Prisma.Nakshatra$profilesArgs<ExtArgs>;
    preferredByPreferences?: boolean | Prisma.Nakshatra$preferredByPreferencesArgs<ExtArgs>;
    _count?: boolean | Prisma.NakshatraCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["nakshatra"]>;
export type NakshatraSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
}, ExtArgs["result"]["nakshatra"]>;
export type NakshatraSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
}, ExtArgs["result"]["nakshatra"]>;
export type NakshatraSelectScalar = {
    id?: boolean;
    name?: boolean;
    slug?: boolean;
};
export type NakshatraOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "slug", ExtArgs["result"]["nakshatra"]>;
export type NakshatraInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    profiles?: boolean | Prisma.Nakshatra$profilesArgs<ExtArgs>;
    preferredByPreferences?: boolean | Prisma.Nakshatra$preferredByPreferencesArgs<ExtArgs>;
    _count?: boolean | Prisma.NakshatraCountOutputTypeDefaultArgs<ExtArgs>;
};
export type NakshatraIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type NakshatraIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $NakshatraPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Nakshatra";
    objects: {
        profiles: Prisma.$ProfilePayload<ExtArgs>[];
        preferredByPreferences: Prisma.$PreferencePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        name: string;
        slug: string;
    }, ExtArgs["result"]["nakshatra"]>;
    composites: {};
};
export type NakshatraGetPayload<S extends boolean | null | undefined | NakshatraDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$NakshatraPayload, S>;
export type NakshatraCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<NakshatraFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: NakshatraCountAggregateInputType | true;
};
export interface NakshatraDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Nakshatra'];
        meta: {
            name: 'Nakshatra';
        };
    };
    findUnique<T extends NakshatraFindUniqueArgs>(args: Prisma.SelectSubset<T, NakshatraFindUniqueArgs<ExtArgs>>): Prisma.Prisma__NakshatraClient<runtime.Types.Result.GetResult<Prisma.$NakshatraPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends NakshatraFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, NakshatraFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__NakshatraClient<runtime.Types.Result.GetResult<Prisma.$NakshatraPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends NakshatraFindFirstArgs>(args?: Prisma.SelectSubset<T, NakshatraFindFirstArgs<ExtArgs>>): Prisma.Prisma__NakshatraClient<runtime.Types.Result.GetResult<Prisma.$NakshatraPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends NakshatraFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, NakshatraFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__NakshatraClient<runtime.Types.Result.GetResult<Prisma.$NakshatraPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends NakshatraFindManyArgs>(args?: Prisma.SelectSubset<T, NakshatraFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$NakshatraPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends NakshatraCreateArgs>(args: Prisma.SelectSubset<T, NakshatraCreateArgs<ExtArgs>>): Prisma.Prisma__NakshatraClient<runtime.Types.Result.GetResult<Prisma.$NakshatraPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends NakshatraCreateManyArgs>(args?: Prisma.SelectSubset<T, NakshatraCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends NakshatraCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, NakshatraCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$NakshatraPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends NakshatraDeleteArgs>(args: Prisma.SelectSubset<T, NakshatraDeleteArgs<ExtArgs>>): Prisma.Prisma__NakshatraClient<runtime.Types.Result.GetResult<Prisma.$NakshatraPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends NakshatraUpdateArgs>(args: Prisma.SelectSubset<T, NakshatraUpdateArgs<ExtArgs>>): Prisma.Prisma__NakshatraClient<runtime.Types.Result.GetResult<Prisma.$NakshatraPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends NakshatraDeleteManyArgs>(args?: Prisma.SelectSubset<T, NakshatraDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends NakshatraUpdateManyArgs>(args: Prisma.SelectSubset<T, NakshatraUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends NakshatraUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, NakshatraUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$NakshatraPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends NakshatraUpsertArgs>(args: Prisma.SelectSubset<T, NakshatraUpsertArgs<ExtArgs>>): Prisma.Prisma__NakshatraClient<runtime.Types.Result.GetResult<Prisma.$NakshatraPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends NakshatraCountArgs>(args?: Prisma.Subset<T, NakshatraCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], NakshatraCountAggregateOutputType> : number>;
    aggregate<T extends NakshatraAggregateArgs>(args: Prisma.Subset<T, NakshatraAggregateArgs>): Prisma.PrismaPromise<GetNakshatraAggregateType<T>>;
    groupBy<T extends NakshatraGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: NakshatraGroupByArgs['orderBy'];
    } : {
        orderBy?: NakshatraGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, NakshatraGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNakshatraGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: NakshatraFieldRefs;
}
export interface Prisma__NakshatraClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    profiles<T extends Prisma.Nakshatra$profilesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Nakshatra$profilesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    preferredByPreferences<T extends Prisma.Nakshatra$preferredByPreferencesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Nakshatra$preferredByPreferencesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PreferencePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface NakshatraFieldRefs {
    readonly id: Prisma.FieldRef<"Nakshatra", 'Int'>;
    readonly name: Prisma.FieldRef<"Nakshatra", 'String'>;
    readonly slug: Prisma.FieldRef<"Nakshatra", 'String'>;
}
export type NakshatraFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NakshatraSelect<ExtArgs> | null;
    omit?: Prisma.NakshatraOmit<ExtArgs> | null;
    include?: Prisma.NakshatraInclude<ExtArgs> | null;
    where: Prisma.NakshatraWhereUniqueInput;
};
export type NakshatraFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NakshatraSelect<ExtArgs> | null;
    omit?: Prisma.NakshatraOmit<ExtArgs> | null;
    include?: Prisma.NakshatraInclude<ExtArgs> | null;
    where: Prisma.NakshatraWhereUniqueInput;
};
export type NakshatraFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NakshatraSelect<ExtArgs> | null;
    omit?: Prisma.NakshatraOmit<ExtArgs> | null;
    include?: Prisma.NakshatraInclude<ExtArgs> | null;
    where?: Prisma.NakshatraWhereInput;
    orderBy?: Prisma.NakshatraOrderByWithRelationInput | Prisma.NakshatraOrderByWithRelationInput[];
    cursor?: Prisma.NakshatraWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.NakshatraScalarFieldEnum | Prisma.NakshatraScalarFieldEnum[];
};
export type NakshatraFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NakshatraSelect<ExtArgs> | null;
    omit?: Prisma.NakshatraOmit<ExtArgs> | null;
    include?: Prisma.NakshatraInclude<ExtArgs> | null;
    where?: Prisma.NakshatraWhereInput;
    orderBy?: Prisma.NakshatraOrderByWithRelationInput | Prisma.NakshatraOrderByWithRelationInput[];
    cursor?: Prisma.NakshatraWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.NakshatraScalarFieldEnum | Prisma.NakshatraScalarFieldEnum[];
};
export type NakshatraFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NakshatraSelect<ExtArgs> | null;
    omit?: Prisma.NakshatraOmit<ExtArgs> | null;
    include?: Prisma.NakshatraInclude<ExtArgs> | null;
    where?: Prisma.NakshatraWhereInput;
    orderBy?: Prisma.NakshatraOrderByWithRelationInput | Prisma.NakshatraOrderByWithRelationInput[];
    cursor?: Prisma.NakshatraWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.NakshatraScalarFieldEnum | Prisma.NakshatraScalarFieldEnum[];
};
export type NakshatraCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NakshatraSelect<ExtArgs> | null;
    omit?: Prisma.NakshatraOmit<ExtArgs> | null;
    include?: Prisma.NakshatraInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.NakshatraCreateInput, Prisma.NakshatraUncheckedCreateInput>;
};
export type NakshatraCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.NakshatraCreateManyInput | Prisma.NakshatraCreateManyInput[];
    skipDuplicates?: boolean;
};
export type NakshatraCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NakshatraSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.NakshatraOmit<ExtArgs> | null;
    data: Prisma.NakshatraCreateManyInput | Prisma.NakshatraCreateManyInput[];
    skipDuplicates?: boolean;
};
export type NakshatraUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NakshatraSelect<ExtArgs> | null;
    omit?: Prisma.NakshatraOmit<ExtArgs> | null;
    include?: Prisma.NakshatraInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.NakshatraUpdateInput, Prisma.NakshatraUncheckedUpdateInput>;
    where: Prisma.NakshatraWhereUniqueInput;
};
export type NakshatraUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.NakshatraUpdateManyMutationInput, Prisma.NakshatraUncheckedUpdateManyInput>;
    where?: Prisma.NakshatraWhereInput;
    limit?: number;
};
export type NakshatraUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NakshatraSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.NakshatraOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.NakshatraUpdateManyMutationInput, Prisma.NakshatraUncheckedUpdateManyInput>;
    where?: Prisma.NakshatraWhereInput;
    limit?: number;
};
export type NakshatraUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NakshatraSelect<ExtArgs> | null;
    omit?: Prisma.NakshatraOmit<ExtArgs> | null;
    include?: Prisma.NakshatraInclude<ExtArgs> | null;
    where: Prisma.NakshatraWhereUniqueInput;
    create: Prisma.XOR<Prisma.NakshatraCreateInput, Prisma.NakshatraUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.NakshatraUpdateInput, Prisma.NakshatraUncheckedUpdateInput>;
};
export type NakshatraDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NakshatraSelect<ExtArgs> | null;
    omit?: Prisma.NakshatraOmit<ExtArgs> | null;
    include?: Prisma.NakshatraInclude<ExtArgs> | null;
    where: Prisma.NakshatraWhereUniqueInput;
};
export type NakshatraDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.NakshatraWhereInput;
    limit?: number;
};
export type Nakshatra$profilesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Nakshatra$preferredByPreferencesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type NakshatraDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NakshatraSelect<ExtArgs> | null;
    omit?: Prisma.NakshatraOmit<ExtArgs> | null;
    include?: Prisma.NakshatraInclude<ExtArgs> | null;
};
export {};
