import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
export type RasiModel = runtime.Types.Result.DefaultSelection<Prisma.$RasiPayload>;
export type AggregateRasi = {
    _count: RasiCountAggregateOutputType | null;
    _avg: RasiAvgAggregateOutputType | null;
    _sum: RasiSumAggregateOutputType | null;
    _min: RasiMinAggregateOutputType | null;
    _max: RasiMaxAggregateOutputType | null;
};
export type RasiAvgAggregateOutputType = {
    id: number | null;
};
export type RasiSumAggregateOutputType = {
    id: number | null;
};
export type RasiMinAggregateOutputType = {
    id: number | null;
    name: string | null;
    slug: string | null;
};
export type RasiMaxAggregateOutputType = {
    id: number | null;
    name: string | null;
    slug: string | null;
};
export type RasiCountAggregateOutputType = {
    id: number;
    name: number;
    slug: number;
    _all: number;
};
export type RasiAvgAggregateInputType = {
    id?: true;
};
export type RasiSumAggregateInputType = {
    id?: true;
};
export type RasiMinAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
};
export type RasiMaxAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
};
export type RasiCountAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
    _all?: true;
};
export type RasiAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RasiWhereInput;
    orderBy?: Prisma.RasiOrderByWithRelationInput | Prisma.RasiOrderByWithRelationInput[];
    cursor?: Prisma.RasiWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | RasiCountAggregateInputType;
    _avg?: RasiAvgAggregateInputType;
    _sum?: RasiSumAggregateInputType;
    _min?: RasiMinAggregateInputType;
    _max?: RasiMaxAggregateInputType;
};
export type GetRasiAggregateType<T extends RasiAggregateArgs> = {
    [P in keyof T & keyof AggregateRasi]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateRasi[P]> : Prisma.GetScalarType<T[P], AggregateRasi[P]>;
};
export type RasiGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RasiWhereInput;
    orderBy?: Prisma.RasiOrderByWithAggregationInput | Prisma.RasiOrderByWithAggregationInput[];
    by: Prisma.RasiScalarFieldEnum[] | Prisma.RasiScalarFieldEnum;
    having?: Prisma.RasiScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: RasiCountAggregateInputType | true;
    _avg?: RasiAvgAggregateInputType;
    _sum?: RasiSumAggregateInputType;
    _min?: RasiMinAggregateInputType;
    _max?: RasiMaxAggregateInputType;
};
export type RasiGroupByOutputType = {
    id: number;
    name: string;
    slug: string;
    _count: RasiCountAggregateOutputType | null;
    _avg: RasiAvgAggregateOutputType | null;
    _sum: RasiSumAggregateOutputType | null;
    _min: RasiMinAggregateOutputType | null;
    _max: RasiMaxAggregateOutputType | null;
};
type GetRasiGroupByPayload<T extends RasiGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<RasiGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof RasiGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], RasiGroupByOutputType[P]> : Prisma.GetScalarType<T[P], RasiGroupByOutputType[P]>;
}>>;
export type RasiWhereInput = {
    AND?: Prisma.RasiWhereInput | Prisma.RasiWhereInput[];
    OR?: Prisma.RasiWhereInput[];
    NOT?: Prisma.RasiWhereInput | Prisma.RasiWhereInput[];
    id?: Prisma.IntFilter<"Rasi"> | number;
    name?: Prisma.StringFilter<"Rasi"> | string;
    slug?: Prisma.StringFilter<"Rasi"> | string;
    profiles?: Prisma.ProfileListRelationFilter;
    preferredByPreferences?: Prisma.PreferenceListRelationFilter;
};
export type RasiOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    profiles?: Prisma.ProfileOrderByRelationAggregateInput;
    preferredByPreferences?: Prisma.PreferenceOrderByRelationAggregateInput;
};
export type RasiWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    name?: string;
    slug?: string;
    AND?: Prisma.RasiWhereInput | Prisma.RasiWhereInput[];
    OR?: Prisma.RasiWhereInput[];
    NOT?: Prisma.RasiWhereInput | Prisma.RasiWhereInput[];
    profiles?: Prisma.ProfileListRelationFilter;
    preferredByPreferences?: Prisma.PreferenceListRelationFilter;
}, "id" | "name" | "slug">;
export type RasiOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    _count?: Prisma.RasiCountOrderByAggregateInput;
    _avg?: Prisma.RasiAvgOrderByAggregateInput;
    _max?: Prisma.RasiMaxOrderByAggregateInput;
    _min?: Prisma.RasiMinOrderByAggregateInput;
    _sum?: Prisma.RasiSumOrderByAggregateInput;
};
export type RasiScalarWhereWithAggregatesInput = {
    AND?: Prisma.RasiScalarWhereWithAggregatesInput | Prisma.RasiScalarWhereWithAggregatesInput[];
    OR?: Prisma.RasiScalarWhereWithAggregatesInput[];
    NOT?: Prisma.RasiScalarWhereWithAggregatesInput | Prisma.RasiScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Rasi"> | number;
    name?: Prisma.StringWithAggregatesFilter<"Rasi"> | string;
    slug?: Prisma.StringWithAggregatesFilter<"Rasi"> | string;
};
export type RasiCreateInput = {
    name: string;
    slug: string;
    profiles?: Prisma.ProfileCreateNestedManyWithoutRasiInput;
    preferredByPreferences?: Prisma.PreferenceCreateNestedManyWithoutRasisInput;
};
export type RasiUncheckedCreateInput = {
    id?: number;
    name: string;
    slug: string;
    profiles?: Prisma.ProfileUncheckedCreateNestedManyWithoutRasiInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedCreateNestedManyWithoutRasisInput;
};
export type RasiUpdateInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    profiles?: Prisma.ProfileUpdateManyWithoutRasiNestedInput;
    preferredByPreferences?: Prisma.PreferenceUpdateManyWithoutRasisNestedInput;
};
export type RasiUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    profiles?: Prisma.ProfileUncheckedUpdateManyWithoutRasiNestedInput;
    preferredByPreferences?: Prisma.PreferenceUncheckedUpdateManyWithoutRasisNestedInput;
};
export type RasiCreateManyInput = {
    id?: number;
    name: string;
    slug: string;
};
export type RasiUpdateManyMutationInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type RasiUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type RasiCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
};
export type RasiAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type RasiMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
};
export type RasiMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
};
export type RasiSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type RasiNullableScalarRelationFilter = {
    is?: Prisma.RasiWhereInput | null;
    isNot?: Prisma.RasiWhereInput | null;
};
export type RasiListRelationFilter = {
    every?: Prisma.RasiWhereInput;
    some?: Prisma.RasiWhereInput;
    none?: Prisma.RasiWhereInput;
};
export type RasiOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type RasiCreateNestedOneWithoutProfilesInput = {
    create?: Prisma.XOR<Prisma.RasiCreateWithoutProfilesInput, Prisma.RasiUncheckedCreateWithoutProfilesInput>;
    connectOrCreate?: Prisma.RasiCreateOrConnectWithoutProfilesInput;
    connect?: Prisma.RasiWhereUniqueInput;
};
export type RasiUpdateOneWithoutProfilesNestedInput = {
    create?: Prisma.XOR<Prisma.RasiCreateWithoutProfilesInput, Prisma.RasiUncheckedCreateWithoutProfilesInput>;
    connectOrCreate?: Prisma.RasiCreateOrConnectWithoutProfilesInput;
    upsert?: Prisma.RasiUpsertWithoutProfilesInput;
    disconnect?: Prisma.RasiWhereInput | boolean;
    delete?: Prisma.RasiWhereInput | boolean;
    connect?: Prisma.RasiWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.RasiUpdateToOneWithWhereWithoutProfilesInput, Prisma.RasiUpdateWithoutProfilesInput>, Prisma.RasiUncheckedUpdateWithoutProfilesInput>;
};
export type RasiCreateNestedManyWithoutPreferredByPreferencesInput = {
    create?: Prisma.XOR<Prisma.RasiCreateWithoutPreferredByPreferencesInput, Prisma.RasiUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.RasiCreateWithoutPreferredByPreferencesInput[] | Prisma.RasiUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.RasiCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.RasiCreateOrConnectWithoutPreferredByPreferencesInput[];
    connect?: Prisma.RasiWhereUniqueInput | Prisma.RasiWhereUniqueInput[];
};
export type RasiUncheckedCreateNestedManyWithoutPreferredByPreferencesInput = {
    create?: Prisma.XOR<Prisma.RasiCreateWithoutPreferredByPreferencesInput, Prisma.RasiUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.RasiCreateWithoutPreferredByPreferencesInput[] | Prisma.RasiUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.RasiCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.RasiCreateOrConnectWithoutPreferredByPreferencesInput[];
    connect?: Prisma.RasiWhereUniqueInput | Prisma.RasiWhereUniqueInput[];
};
export type RasiUpdateManyWithoutPreferredByPreferencesNestedInput = {
    create?: Prisma.XOR<Prisma.RasiCreateWithoutPreferredByPreferencesInput, Prisma.RasiUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.RasiCreateWithoutPreferredByPreferencesInput[] | Prisma.RasiUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.RasiCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.RasiCreateOrConnectWithoutPreferredByPreferencesInput[];
    upsert?: Prisma.RasiUpsertWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.RasiUpsertWithWhereUniqueWithoutPreferredByPreferencesInput[];
    set?: Prisma.RasiWhereUniqueInput | Prisma.RasiWhereUniqueInput[];
    disconnect?: Prisma.RasiWhereUniqueInput | Prisma.RasiWhereUniqueInput[];
    delete?: Prisma.RasiWhereUniqueInput | Prisma.RasiWhereUniqueInput[];
    connect?: Prisma.RasiWhereUniqueInput | Prisma.RasiWhereUniqueInput[];
    update?: Prisma.RasiUpdateWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.RasiUpdateWithWhereUniqueWithoutPreferredByPreferencesInput[];
    updateMany?: Prisma.RasiUpdateManyWithWhereWithoutPreferredByPreferencesInput | Prisma.RasiUpdateManyWithWhereWithoutPreferredByPreferencesInput[];
    deleteMany?: Prisma.RasiScalarWhereInput | Prisma.RasiScalarWhereInput[];
};
export type RasiUncheckedUpdateManyWithoutPreferredByPreferencesNestedInput = {
    create?: Prisma.XOR<Prisma.RasiCreateWithoutPreferredByPreferencesInput, Prisma.RasiUncheckedCreateWithoutPreferredByPreferencesInput> | Prisma.RasiCreateWithoutPreferredByPreferencesInput[] | Prisma.RasiUncheckedCreateWithoutPreferredByPreferencesInput[];
    connectOrCreate?: Prisma.RasiCreateOrConnectWithoutPreferredByPreferencesInput | Prisma.RasiCreateOrConnectWithoutPreferredByPreferencesInput[];
    upsert?: Prisma.RasiUpsertWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.RasiUpsertWithWhereUniqueWithoutPreferredByPreferencesInput[];
    set?: Prisma.RasiWhereUniqueInput | Prisma.RasiWhereUniqueInput[];
    disconnect?: Prisma.RasiWhereUniqueInput | Prisma.RasiWhereUniqueInput[];
    delete?: Prisma.RasiWhereUniqueInput | Prisma.RasiWhereUniqueInput[];
    connect?: Prisma.RasiWhereUniqueInput | Prisma.RasiWhereUniqueInput[];
    update?: Prisma.RasiUpdateWithWhereUniqueWithoutPreferredByPreferencesInput | Prisma.RasiUpdateWithWhereUniqueWithoutPreferredByPreferencesInput[];
    updateMany?: Prisma.RasiUpdateManyWithWhereWithoutPreferredByPreferencesInput | Prisma.RasiUpdateManyWithWhereWithoutPreferredByPreferencesInput[];
    deleteMany?: Prisma.RasiScalarWhereInput | Prisma.RasiScalarWhereInput[];
};
export type RasiCreateWithoutProfilesInput = {
    name: string;
    slug: string;
    preferredByPreferences?: Prisma.PreferenceCreateNestedManyWithoutRasisInput;
};
export type RasiUncheckedCreateWithoutProfilesInput = {
    id?: number;
    name: string;
    slug: string;
    preferredByPreferences?: Prisma.PreferenceUncheckedCreateNestedManyWithoutRasisInput;
};
export type RasiCreateOrConnectWithoutProfilesInput = {
    where: Prisma.RasiWhereUniqueInput;
    create: Prisma.XOR<Prisma.RasiCreateWithoutProfilesInput, Prisma.RasiUncheckedCreateWithoutProfilesInput>;
};
export type RasiUpsertWithoutProfilesInput = {
    update: Prisma.XOR<Prisma.RasiUpdateWithoutProfilesInput, Prisma.RasiUncheckedUpdateWithoutProfilesInput>;
    create: Prisma.XOR<Prisma.RasiCreateWithoutProfilesInput, Prisma.RasiUncheckedCreateWithoutProfilesInput>;
    where?: Prisma.RasiWhereInput;
};
export type RasiUpdateToOneWithWhereWithoutProfilesInput = {
    where?: Prisma.RasiWhereInput;
    data: Prisma.XOR<Prisma.RasiUpdateWithoutProfilesInput, Prisma.RasiUncheckedUpdateWithoutProfilesInput>;
};
export type RasiUpdateWithoutProfilesInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    preferredByPreferences?: Prisma.PreferenceUpdateManyWithoutRasisNestedInput;
};
export type RasiUncheckedUpdateWithoutProfilesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    preferredByPreferences?: Prisma.PreferenceUncheckedUpdateManyWithoutRasisNestedInput;
};
export type RasiCreateWithoutPreferredByPreferencesInput = {
    name: string;
    slug: string;
    profiles?: Prisma.ProfileCreateNestedManyWithoutRasiInput;
};
export type RasiUncheckedCreateWithoutPreferredByPreferencesInput = {
    id?: number;
    name: string;
    slug: string;
    profiles?: Prisma.ProfileUncheckedCreateNestedManyWithoutRasiInput;
};
export type RasiCreateOrConnectWithoutPreferredByPreferencesInput = {
    where: Prisma.RasiWhereUniqueInput;
    create: Prisma.XOR<Prisma.RasiCreateWithoutPreferredByPreferencesInput, Prisma.RasiUncheckedCreateWithoutPreferredByPreferencesInput>;
};
export type RasiUpsertWithWhereUniqueWithoutPreferredByPreferencesInput = {
    where: Prisma.RasiWhereUniqueInput;
    update: Prisma.XOR<Prisma.RasiUpdateWithoutPreferredByPreferencesInput, Prisma.RasiUncheckedUpdateWithoutPreferredByPreferencesInput>;
    create: Prisma.XOR<Prisma.RasiCreateWithoutPreferredByPreferencesInput, Prisma.RasiUncheckedCreateWithoutPreferredByPreferencesInput>;
};
export type RasiUpdateWithWhereUniqueWithoutPreferredByPreferencesInput = {
    where: Prisma.RasiWhereUniqueInput;
    data: Prisma.XOR<Prisma.RasiUpdateWithoutPreferredByPreferencesInput, Prisma.RasiUncheckedUpdateWithoutPreferredByPreferencesInput>;
};
export type RasiUpdateManyWithWhereWithoutPreferredByPreferencesInput = {
    where: Prisma.RasiScalarWhereInput;
    data: Prisma.XOR<Prisma.RasiUpdateManyMutationInput, Prisma.RasiUncheckedUpdateManyWithoutPreferredByPreferencesInput>;
};
export type RasiScalarWhereInput = {
    AND?: Prisma.RasiScalarWhereInput | Prisma.RasiScalarWhereInput[];
    OR?: Prisma.RasiScalarWhereInput[];
    NOT?: Prisma.RasiScalarWhereInput | Prisma.RasiScalarWhereInput[];
    id?: Prisma.IntFilter<"Rasi"> | number;
    name?: Prisma.StringFilter<"Rasi"> | string;
    slug?: Prisma.StringFilter<"Rasi"> | string;
};
export type RasiUpdateWithoutPreferredByPreferencesInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    profiles?: Prisma.ProfileUpdateManyWithoutRasiNestedInput;
};
export type RasiUncheckedUpdateWithoutPreferredByPreferencesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    profiles?: Prisma.ProfileUncheckedUpdateManyWithoutRasiNestedInput;
};
export type RasiUncheckedUpdateManyWithoutPreferredByPreferencesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type RasiCountOutputType = {
    profiles: number;
    preferredByPreferences: number;
};
export type RasiCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    profiles?: boolean | RasiCountOutputTypeCountProfilesArgs;
    preferredByPreferences?: boolean | RasiCountOutputTypeCountPreferredByPreferencesArgs;
};
export type RasiCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RasiCountOutputTypeSelect<ExtArgs> | null;
};
export type RasiCountOutputTypeCountProfilesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProfileWhereInput;
};
export type RasiCountOutputTypeCountPreferredByPreferencesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PreferenceWhereInput;
};
export type RasiSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
    profiles?: boolean | Prisma.Rasi$profilesArgs<ExtArgs>;
    preferredByPreferences?: boolean | Prisma.Rasi$preferredByPreferencesArgs<ExtArgs>;
    _count?: boolean | Prisma.RasiCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["rasi"]>;
export type RasiSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
}, ExtArgs["result"]["rasi"]>;
export type RasiSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
}, ExtArgs["result"]["rasi"]>;
export type RasiSelectScalar = {
    id?: boolean;
    name?: boolean;
    slug?: boolean;
};
export type RasiOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "slug", ExtArgs["result"]["rasi"]>;
export type RasiInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    profiles?: boolean | Prisma.Rasi$profilesArgs<ExtArgs>;
    preferredByPreferences?: boolean | Prisma.Rasi$preferredByPreferencesArgs<ExtArgs>;
    _count?: boolean | Prisma.RasiCountOutputTypeDefaultArgs<ExtArgs>;
};
export type RasiIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type RasiIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $RasiPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Rasi";
    objects: {
        profiles: Prisma.$ProfilePayload<ExtArgs>[];
        preferredByPreferences: Prisma.$PreferencePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        name: string;
        slug: string;
    }, ExtArgs["result"]["rasi"]>;
    composites: {};
};
export type RasiGetPayload<S extends boolean | null | undefined | RasiDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$RasiPayload, S>;
export type RasiCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<RasiFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: RasiCountAggregateInputType | true;
};
export interface RasiDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Rasi'];
        meta: {
            name: 'Rasi';
        };
    };
    findUnique<T extends RasiFindUniqueArgs>(args: Prisma.SelectSubset<T, RasiFindUniqueArgs<ExtArgs>>): Prisma.Prisma__RasiClient<runtime.Types.Result.GetResult<Prisma.$RasiPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends RasiFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, RasiFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__RasiClient<runtime.Types.Result.GetResult<Prisma.$RasiPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends RasiFindFirstArgs>(args?: Prisma.SelectSubset<T, RasiFindFirstArgs<ExtArgs>>): Prisma.Prisma__RasiClient<runtime.Types.Result.GetResult<Prisma.$RasiPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends RasiFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, RasiFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__RasiClient<runtime.Types.Result.GetResult<Prisma.$RasiPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends RasiFindManyArgs>(args?: Prisma.SelectSubset<T, RasiFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RasiPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends RasiCreateArgs>(args: Prisma.SelectSubset<T, RasiCreateArgs<ExtArgs>>): Prisma.Prisma__RasiClient<runtime.Types.Result.GetResult<Prisma.$RasiPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends RasiCreateManyArgs>(args?: Prisma.SelectSubset<T, RasiCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends RasiCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, RasiCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RasiPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends RasiDeleteArgs>(args: Prisma.SelectSubset<T, RasiDeleteArgs<ExtArgs>>): Prisma.Prisma__RasiClient<runtime.Types.Result.GetResult<Prisma.$RasiPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends RasiUpdateArgs>(args: Prisma.SelectSubset<T, RasiUpdateArgs<ExtArgs>>): Prisma.Prisma__RasiClient<runtime.Types.Result.GetResult<Prisma.$RasiPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends RasiDeleteManyArgs>(args?: Prisma.SelectSubset<T, RasiDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends RasiUpdateManyArgs>(args: Prisma.SelectSubset<T, RasiUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends RasiUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, RasiUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RasiPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends RasiUpsertArgs>(args: Prisma.SelectSubset<T, RasiUpsertArgs<ExtArgs>>): Prisma.Prisma__RasiClient<runtime.Types.Result.GetResult<Prisma.$RasiPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends RasiCountArgs>(args?: Prisma.Subset<T, RasiCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], RasiCountAggregateOutputType> : number>;
    aggregate<T extends RasiAggregateArgs>(args: Prisma.Subset<T, RasiAggregateArgs>): Prisma.PrismaPromise<GetRasiAggregateType<T>>;
    groupBy<T extends RasiGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: RasiGroupByArgs['orderBy'];
    } : {
        orderBy?: RasiGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, RasiGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRasiGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: RasiFieldRefs;
}
export interface Prisma__RasiClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    profiles<T extends Prisma.Rasi$profilesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Rasi$profilesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    preferredByPreferences<T extends Prisma.Rasi$preferredByPreferencesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Rasi$preferredByPreferencesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PreferencePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface RasiFieldRefs {
    readonly id: Prisma.FieldRef<"Rasi", 'Int'>;
    readonly name: Prisma.FieldRef<"Rasi", 'String'>;
    readonly slug: Prisma.FieldRef<"Rasi", 'String'>;
}
export type RasiFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RasiSelect<ExtArgs> | null;
    omit?: Prisma.RasiOmit<ExtArgs> | null;
    include?: Prisma.RasiInclude<ExtArgs> | null;
    where: Prisma.RasiWhereUniqueInput;
};
export type RasiFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RasiSelect<ExtArgs> | null;
    omit?: Prisma.RasiOmit<ExtArgs> | null;
    include?: Prisma.RasiInclude<ExtArgs> | null;
    where: Prisma.RasiWhereUniqueInput;
};
export type RasiFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RasiSelect<ExtArgs> | null;
    omit?: Prisma.RasiOmit<ExtArgs> | null;
    include?: Prisma.RasiInclude<ExtArgs> | null;
    where?: Prisma.RasiWhereInput;
    orderBy?: Prisma.RasiOrderByWithRelationInput | Prisma.RasiOrderByWithRelationInput[];
    cursor?: Prisma.RasiWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RasiScalarFieldEnum | Prisma.RasiScalarFieldEnum[];
};
export type RasiFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RasiSelect<ExtArgs> | null;
    omit?: Prisma.RasiOmit<ExtArgs> | null;
    include?: Prisma.RasiInclude<ExtArgs> | null;
    where?: Prisma.RasiWhereInput;
    orderBy?: Prisma.RasiOrderByWithRelationInput | Prisma.RasiOrderByWithRelationInput[];
    cursor?: Prisma.RasiWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RasiScalarFieldEnum | Prisma.RasiScalarFieldEnum[];
};
export type RasiFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RasiSelect<ExtArgs> | null;
    omit?: Prisma.RasiOmit<ExtArgs> | null;
    include?: Prisma.RasiInclude<ExtArgs> | null;
    where?: Prisma.RasiWhereInput;
    orderBy?: Prisma.RasiOrderByWithRelationInput | Prisma.RasiOrderByWithRelationInput[];
    cursor?: Prisma.RasiWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RasiScalarFieldEnum | Prisma.RasiScalarFieldEnum[];
};
export type RasiCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RasiSelect<ExtArgs> | null;
    omit?: Prisma.RasiOmit<ExtArgs> | null;
    include?: Prisma.RasiInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.RasiCreateInput, Prisma.RasiUncheckedCreateInput>;
};
export type RasiCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.RasiCreateManyInput | Prisma.RasiCreateManyInput[];
    skipDuplicates?: boolean;
};
export type RasiCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RasiSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.RasiOmit<ExtArgs> | null;
    data: Prisma.RasiCreateManyInput | Prisma.RasiCreateManyInput[];
    skipDuplicates?: boolean;
};
export type RasiUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RasiSelect<ExtArgs> | null;
    omit?: Prisma.RasiOmit<ExtArgs> | null;
    include?: Prisma.RasiInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.RasiUpdateInput, Prisma.RasiUncheckedUpdateInput>;
    where: Prisma.RasiWhereUniqueInput;
};
export type RasiUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.RasiUpdateManyMutationInput, Prisma.RasiUncheckedUpdateManyInput>;
    where?: Prisma.RasiWhereInput;
    limit?: number;
};
export type RasiUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RasiSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.RasiOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.RasiUpdateManyMutationInput, Prisma.RasiUncheckedUpdateManyInput>;
    where?: Prisma.RasiWhereInput;
    limit?: number;
};
export type RasiUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RasiSelect<ExtArgs> | null;
    omit?: Prisma.RasiOmit<ExtArgs> | null;
    include?: Prisma.RasiInclude<ExtArgs> | null;
    where: Prisma.RasiWhereUniqueInput;
    create: Prisma.XOR<Prisma.RasiCreateInput, Prisma.RasiUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.RasiUpdateInput, Prisma.RasiUncheckedUpdateInput>;
};
export type RasiDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RasiSelect<ExtArgs> | null;
    omit?: Prisma.RasiOmit<ExtArgs> | null;
    include?: Prisma.RasiInclude<ExtArgs> | null;
    where: Prisma.RasiWhereUniqueInput;
};
export type RasiDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RasiWhereInput;
    limit?: number;
};
export type Rasi$profilesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Rasi$preferredByPreferencesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type RasiDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RasiSelect<ExtArgs> | null;
    omit?: Prisma.RasiOmit<ExtArgs> | null;
    include?: Prisma.RasiInclude<ExtArgs> | null;
};
export {};
