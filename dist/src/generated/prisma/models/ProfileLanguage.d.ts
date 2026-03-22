import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
export type ProfileLanguageModel = runtime.Types.Result.DefaultSelection<Prisma.$ProfileLanguagePayload>;
export type AggregateProfileLanguage = {
    _count: ProfileLanguageCountAggregateOutputType | null;
    _avg: ProfileLanguageAvgAggregateOutputType | null;
    _sum: ProfileLanguageSumAggregateOutputType | null;
    _min: ProfileLanguageMinAggregateOutputType | null;
    _max: ProfileLanguageMaxAggregateOutputType | null;
};
export type ProfileLanguageAvgAggregateOutputType = {
    languageId: number | null;
};
export type ProfileLanguageSumAggregateOutputType = {
    languageId: number | null;
};
export type ProfileLanguageMinAggregateOutputType = {
    profileId: string | null;
    languageId: number | null;
};
export type ProfileLanguageMaxAggregateOutputType = {
    profileId: string | null;
    languageId: number | null;
};
export type ProfileLanguageCountAggregateOutputType = {
    profileId: number;
    languageId: number;
    _all: number;
};
export type ProfileLanguageAvgAggregateInputType = {
    languageId?: true;
};
export type ProfileLanguageSumAggregateInputType = {
    languageId?: true;
};
export type ProfileLanguageMinAggregateInputType = {
    profileId?: true;
    languageId?: true;
};
export type ProfileLanguageMaxAggregateInputType = {
    profileId?: true;
    languageId?: true;
};
export type ProfileLanguageCountAggregateInputType = {
    profileId?: true;
    languageId?: true;
    _all?: true;
};
export type ProfileLanguageAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProfileLanguageWhereInput;
    orderBy?: Prisma.ProfileLanguageOrderByWithRelationInput | Prisma.ProfileLanguageOrderByWithRelationInput[];
    cursor?: Prisma.ProfileLanguageWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ProfileLanguageCountAggregateInputType;
    _avg?: ProfileLanguageAvgAggregateInputType;
    _sum?: ProfileLanguageSumAggregateInputType;
    _min?: ProfileLanguageMinAggregateInputType;
    _max?: ProfileLanguageMaxAggregateInputType;
};
export type GetProfileLanguageAggregateType<T extends ProfileLanguageAggregateArgs> = {
    [P in keyof T & keyof AggregateProfileLanguage]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateProfileLanguage[P]> : Prisma.GetScalarType<T[P], AggregateProfileLanguage[P]>;
};
export type ProfileLanguageGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProfileLanguageWhereInput;
    orderBy?: Prisma.ProfileLanguageOrderByWithAggregationInput | Prisma.ProfileLanguageOrderByWithAggregationInput[];
    by: Prisma.ProfileLanguageScalarFieldEnum[] | Prisma.ProfileLanguageScalarFieldEnum;
    having?: Prisma.ProfileLanguageScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ProfileLanguageCountAggregateInputType | true;
    _avg?: ProfileLanguageAvgAggregateInputType;
    _sum?: ProfileLanguageSumAggregateInputType;
    _min?: ProfileLanguageMinAggregateInputType;
    _max?: ProfileLanguageMaxAggregateInputType;
};
export type ProfileLanguageGroupByOutputType = {
    profileId: string;
    languageId: number;
    _count: ProfileLanguageCountAggregateOutputType | null;
    _avg: ProfileLanguageAvgAggregateOutputType | null;
    _sum: ProfileLanguageSumAggregateOutputType | null;
    _min: ProfileLanguageMinAggregateOutputType | null;
    _max: ProfileLanguageMaxAggregateOutputType | null;
};
type GetProfileLanguageGroupByPayload<T extends ProfileLanguageGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ProfileLanguageGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ProfileLanguageGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ProfileLanguageGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ProfileLanguageGroupByOutputType[P]>;
}>>;
export type ProfileLanguageWhereInput = {
    AND?: Prisma.ProfileLanguageWhereInput | Prisma.ProfileLanguageWhereInput[];
    OR?: Prisma.ProfileLanguageWhereInput[];
    NOT?: Prisma.ProfileLanguageWhereInput | Prisma.ProfileLanguageWhereInput[];
    profileId?: Prisma.StringFilter<"ProfileLanguage"> | string;
    languageId?: Prisma.IntFilter<"ProfileLanguage"> | number;
    profile?: Prisma.XOR<Prisma.ProfileScalarRelationFilter, Prisma.ProfileWhereInput>;
    language?: Prisma.XOR<Prisma.LanguageScalarRelationFilter, Prisma.LanguageWhereInput>;
};
export type ProfileLanguageOrderByWithRelationInput = {
    profileId?: Prisma.SortOrder;
    languageId?: Prisma.SortOrder;
    profile?: Prisma.ProfileOrderByWithRelationInput;
    language?: Prisma.LanguageOrderByWithRelationInput;
};
export type ProfileLanguageWhereUniqueInput = Prisma.AtLeast<{
    profileId_languageId?: Prisma.ProfileLanguageProfileIdLanguageIdCompoundUniqueInput;
    AND?: Prisma.ProfileLanguageWhereInput | Prisma.ProfileLanguageWhereInput[];
    OR?: Prisma.ProfileLanguageWhereInput[];
    NOT?: Prisma.ProfileLanguageWhereInput | Prisma.ProfileLanguageWhereInput[];
    profileId?: Prisma.StringFilter<"ProfileLanguage"> | string;
    languageId?: Prisma.IntFilter<"ProfileLanguage"> | number;
    profile?: Prisma.XOR<Prisma.ProfileScalarRelationFilter, Prisma.ProfileWhereInput>;
    language?: Prisma.XOR<Prisma.LanguageScalarRelationFilter, Prisma.LanguageWhereInput>;
}, "profileId_languageId">;
export type ProfileLanguageOrderByWithAggregationInput = {
    profileId?: Prisma.SortOrder;
    languageId?: Prisma.SortOrder;
    _count?: Prisma.ProfileLanguageCountOrderByAggregateInput;
    _avg?: Prisma.ProfileLanguageAvgOrderByAggregateInput;
    _max?: Prisma.ProfileLanguageMaxOrderByAggregateInput;
    _min?: Prisma.ProfileLanguageMinOrderByAggregateInput;
    _sum?: Prisma.ProfileLanguageSumOrderByAggregateInput;
};
export type ProfileLanguageScalarWhereWithAggregatesInput = {
    AND?: Prisma.ProfileLanguageScalarWhereWithAggregatesInput | Prisma.ProfileLanguageScalarWhereWithAggregatesInput[];
    OR?: Prisma.ProfileLanguageScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ProfileLanguageScalarWhereWithAggregatesInput | Prisma.ProfileLanguageScalarWhereWithAggregatesInput[];
    profileId?: Prisma.StringWithAggregatesFilter<"ProfileLanguage"> | string;
    languageId?: Prisma.IntWithAggregatesFilter<"ProfileLanguage"> | number;
};
export type ProfileLanguageCreateInput = {
    profile: Prisma.ProfileCreateNestedOneWithoutKnownLanguagesInput;
    language: Prisma.LanguageCreateNestedOneWithoutProfilesKnownInput;
};
export type ProfileLanguageUncheckedCreateInput = {
    profileId: string;
    languageId: number;
};
export type ProfileLanguageUpdateInput = {
    profile?: Prisma.ProfileUpdateOneRequiredWithoutKnownLanguagesNestedInput;
    language?: Prisma.LanguageUpdateOneRequiredWithoutProfilesKnownNestedInput;
};
export type ProfileLanguageUncheckedUpdateInput = {
    profileId?: Prisma.StringFieldUpdateOperationsInput | string;
    languageId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type ProfileLanguageCreateManyInput = {
    profileId: string;
    languageId: number;
};
export type ProfileLanguageUpdateManyMutationInput = {};
export type ProfileLanguageUncheckedUpdateManyInput = {
    profileId?: Prisma.StringFieldUpdateOperationsInput | string;
    languageId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type ProfileLanguageListRelationFilter = {
    every?: Prisma.ProfileLanguageWhereInput;
    some?: Prisma.ProfileLanguageWhereInput;
    none?: Prisma.ProfileLanguageWhereInput;
};
export type ProfileLanguageOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ProfileLanguageProfileIdLanguageIdCompoundUniqueInput = {
    profileId: string;
    languageId: number;
};
export type ProfileLanguageCountOrderByAggregateInput = {
    profileId?: Prisma.SortOrder;
    languageId?: Prisma.SortOrder;
};
export type ProfileLanguageAvgOrderByAggregateInput = {
    languageId?: Prisma.SortOrder;
};
export type ProfileLanguageMaxOrderByAggregateInput = {
    profileId?: Prisma.SortOrder;
    languageId?: Prisma.SortOrder;
};
export type ProfileLanguageMinOrderByAggregateInput = {
    profileId?: Prisma.SortOrder;
    languageId?: Prisma.SortOrder;
};
export type ProfileLanguageSumOrderByAggregateInput = {
    languageId?: Prisma.SortOrder;
};
export type ProfileLanguageCreateNestedManyWithoutLanguageInput = {
    create?: Prisma.XOR<Prisma.ProfileLanguageCreateWithoutLanguageInput, Prisma.ProfileLanguageUncheckedCreateWithoutLanguageInput> | Prisma.ProfileLanguageCreateWithoutLanguageInput[] | Prisma.ProfileLanguageUncheckedCreateWithoutLanguageInput[];
    connectOrCreate?: Prisma.ProfileLanguageCreateOrConnectWithoutLanguageInput | Prisma.ProfileLanguageCreateOrConnectWithoutLanguageInput[];
    createMany?: Prisma.ProfileLanguageCreateManyLanguageInputEnvelope;
    connect?: Prisma.ProfileLanguageWhereUniqueInput | Prisma.ProfileLanguageWhereUniqueInput[];
};
export type ProfileLanguageUncheckedCreateNestedManyWithoutLanguageInput = {
    create?: Prisma.XOR<Prisma.ProfileLanguageCreateWithoutLanguageInput, Prisma.ProfileLanguageUncheckedCreateWithoutLanguageInput> | Prisma.ProfileLanguageCreateWithoutLanguageInput[] | Prisma.ProfileLanguageUncheckedCreateWithoutLanguageInput[];
    connectOrCreate?: Prisma.ProfileLanguageCreateOrConnectWithoutLanguageInput | Prisma.ProfileLanguageCreateOrConnectWithoutLanguageInput[];
    createMany?: Prisma.ProfileLanguageCreateManyLanguageInputEnvelope;
    connect?: Prisma.ProfileLanguageWhereUniqueInput | Prisma.ProfileLanguageWhereUniqueInput[];
};
export type ProfileLanguageUpdateManyWithoutLanguageNestedInput = {
    create?: Prisma.XOR<Prisma.ProfileLanguageCreateWithoutLanguageInput, Prisma.ProfileLanguageUncheckedCreateWithoutLanguageInput> | Prisma.ProfileLanguageCreateWithoutLanguageInput[] | Prisma.ProfileLanguageUncheckedCreateWithoutLanguageInput[];
    connectOrCreate?: Prisma.ProfileLanguageCreateOrConnectWithoutLanguageInput | Prisma.ProfileLanguageCreateOrConnectWithoutLanguageInput[];
    upsert?: Prisma.ProfileLanguageUpsertWithWhereUniqueWithoutLanguageInput | Prisma.ProfileLanguageUpsertWithWhereUniqueWithoutLanguageInput[];
    createMany?: Prisma.ProfileLanguageCreateManyLanguageInputEnvelope;
    set?: Prisma.ProfileLanguageWhereUniqueInput | Prisma.ProfileLanguageWhereUniqueInput[];
    disconnect?: Prisma.ProfileLanguageWhereUniqueInput | Prisma.ProfileLanguageWhereUniqueInput[];
    delete?: Prisma.ProfileLanguageWhereUniqueInput | Prisma.ProfileLanguageWhereUniqueInput[];
    connect?: Prisma.ProfileLanguageWhereUniqueInput | Prisma.ProfileLanguageWhereUniqueInput[];
    update?: Prisma.ProfileLanguageUpdateWithWhereUniqueWithoutLanguageInput | Prisma.ProfileLanguageUpdateWithWhereUniqueWithoutLanguageInput[];
    updateMany?: Prisma.ProfileLanguageUpdateManyWithWhereWithoutLanguageInput | Prisma.ProfileLanguageUpdateManyWithWhereWithoutLanguageInput[];
    deleteMany?: Prisma.ProfileLanguageScalarWhereInput | Prisma.ProfileLanguageScalarWhereInput[];
};
export type ProfileLanguageUncheckedUpdateManyWithoutLanguageNestedInput = {
    create?: Prisma.XOR<Prisma.ProfileLanguageCreateWithoutLanguageInput, Prisma.ProfileLanguageUncheckedCreateWithoutLanguageInput> | Prisma.ProfileLanguageCreateWithoutLanguageInput[] | Prisma.ProfileLanguageUncheckedCreateWithoutLanguageInput[];
    connectOrCreate?: Prisma.ProfileLanguageCreateOrConnectWithoutLanguageInput | Prisma.ProfileLanguageCreateOrConnectWithoutLanguageInput[];
    upsert?: Prisma.ProfileLanguageUpsertWithWhereUniqueWithoutLanguageInput | Prisma.ProfileLanguageUpsertWithWhereUniqueWithoutLanguageInput[];
    createMany?: Prisma.ProfileLanguageCreateManyLanguageInputEnvelope;
    set?: Prisma.ProfileLanguageWhereUniqueInput | Prisma.ProfileLanguageWhereUniqueInput[];
    disconnect?: Prisma.ProfileLanguageWhereUniqueInput | Prisma.ProfileLanguageWhereUniqueInput[];
    delete?: Prisma.ProfileLanguageWhereUniqueInput | Prisma.ProfileLanguageWhereUniqueInput[];
    connect?: Prisma.ProfileLanguageWhereUniqueInput | Prisma.ProfileLanguageWhereUniqueInput[];
    update?: Prisma.ProfileLanguageUpdateWithWhereUniqueWithoutLanguageInput | Prisma.ProfileLanguageUpdateWithWhereUniqueWithoutLanguageInput[];
    updateMany?: Prisma.ProfileLanguageUpdateManyWithWhereWithoutLanguageInput | Prisma.ProfileLanguageUpdateManyWithWhereWithoutLanguageInput[];
    deleteMany?: Prisma.ProfileLanguageScalarWhereInput | Prisma.ProfileLanguageScalarWhereInput[];
};
export type ProfileLanguageCreateNestedManyWithoutProfileInput = {
    create?: Prisma.XOR<Prisma.ProfileLanguageCreateWithoutProfileInput, Prisma.ProfileLanguageUncheckedCreateWithoutProfileInput> | Prisma.ProfileLanguageCreateWithoutProfileInput[] | Prisma.ProfileLanguageUncheckedCreateWithoutProfileInput[];
    connectOrCreate?: Prisma.ProfileLanguageCreateOrConnectWithoutProfileInput | Prisma.ProfileLanguageCreateOrConnectWithoutProfileInput[];
    createMany?: Prisma.ProfileLanguageCreateManyProfileInputEnvelope;
    connect?: Prisma.ProfileLanguageWhereUniqueInput | Prisma.ProfileLanguageWhereUniqueInput[];
};
export type ProfileLanguageUncheckedCreateNestedManyWithoutProfileInput = {
    create?: Prisma.XOR<Prisma.ProfileLanguageCreateWithoutProfileInput, Prisma.ProfileLanguageUncheckedCreateWithoutProfileInput> | Prisma.ProfileLanguageCreateWithoutProfileInput[] | Prisma.ProfileLanguageUncheckedCreateWithoutProfileInput[];
    connectOrCreate?: Prisma.ProfileLanguageCreateOrConnectWithoutProfileInput | Prisma.ProfileLanguageCreateOrConnectWithoutProfileInput[];
    createMany?: Prisma.ProfileLanguageCreateManyProfileInputEnvelope;
    connect?: Prisma.ProfileLanguageWhereUniqueInput | Prisma.ProfileLanguageWhereUniqueInput[];
};
export type ProfileLanguageUpdateManyWithoutProfileNestedInput = {
    create?: Prisma.XOR<Prisma.ProfileLanguageCreateWithoutProfileInput, Prisma.ProfileLanguageUncheckedCreateWithoutProfileInput> | Prisma.ProfileLanguageCreateWithoutProfileInput[] | Prisma.ProfileLanguageUncheckedCreateWithoutProfileInput[];
    connectOrCreate?: Prisma.ProfileLanguageCreateOrConnectWithoutProfileInput | Prisma.ProfileLanguageCreateOrConnectWithoutProfileInput[];
    upsert?: Prisma.ProfileLanguageUpsertWithWhereUniqueWithoutProfileInput | Prisma.ProfileLanguageUpsertWithWhereUniqueWithoutProfileInput[];
    createMany?: Prisma.ProfileLanguageCreateManyProfileInputEnvelope;
    set?: Prisma.ProfileLanguageWhereUniqueInput | Prisma.ProfileLanguageWhereUniqueInput[];
    disconnect?: Prisma.ProfileLanguageWhereUniqueInput | Prisma.ProfileLanguageWhereUniqueInput[];
    delete?: Prisma.ProfileLanguageWhereUniqueInput | Prisma.ProfileLanguageWhereUniqueInput[];
    connect?: Prisma.ProfileLanguageWhereUniqueInput | Prisma.ProfileLanguageWhereUniqueInput[];
    update?: Prisma.ProfileLanguageUpdateWithWhereUniqueWithoutProfileInput | Prisma.ProfileLanguageUpdateWithWhereUniqueWithoutProfileInput[];
    updateMany?: Prisma.ProfileLanguageUpdateManyWithWhereWithoutProfileInput | Prisma.ProfileLanguageUpdateManyWithWhereWithoutProfileInput[];
    deleteMany?: Prisma.ProfileLanguageScalarWhereInput | Prisma.ProfileLanguageScalarWhereInput[];
};
export type ProfileLanguageUncheckedUpdateManyWithoutProfileNestedInput = {
    create?: Prisma.XOR<Prisma.ProfileLanguageCreateWithoutProfileInput, Prisma.ProfileLanguageUncheckedCreateWithoutProfileInput> | Prisma.ProfileLanguageCreateWithoutProfileInput[] | Prisma.ProfileLanguageUncheckedCreateWithoutProfileInput[];
    connectOrCreate?: Prisma.ProfileLanguageCreateOrConnectWithoutProfileInput | Prisma.ProfileLanguageCreateOrConnectWithoutProfileInput[];
    upsert?: Prisma.ProfileLanguageUpsertWithWhereUniqueWithoutProfileInput | Prisma.ProfileLanguageUpsertWithWhereUniqueWithoutProfileInput[];
    createMany?: Prisma.ProfileLanguageCreateManyProfileInputEnvelope;
    set?: Prisma.ProfileLanguageWhereUniqueInput | Prisma.ProfileLanguageWhereUniqueInput[];
    disconnect?: Prisma.ProfileLanguageWhereUniqueInput | Prisma.ProfileLanguageWhereUniqueInput[];
    delete?: Prisma.ProfileLanguageWhereUniqueInput | Prisma.ProfileLanguageWhereUniqueInput[];
    connect?: Prisma.ProfileLanguageWhereUniqueInput | Prisma.ProfileLanguageWhereUniqueInput[];
    update?: Prisma.ProfileLanguageUpdateWithWhereUniqueWithoutProfileInput | Prisma.ProfileLanguageUpdateWithWhereUniqueWithoutProfileInput[];
    updateMany?: Prisma.ProfileLanguageUpdateManyWithWhereWithoutProfileInput | Prisma.ProfileLanguageUpdateManyWithWhereWithoutProfileInput[];
    deleteMany?: Prisma.ProfileLanguageScalarWhereInput | Prisma.ProfileLanguageScalarWhereInput[];
};
export type ProfileLanguageCreateWithoutLanguageInput = {
    profile: Prisma.ProfileCreateNestedOneWithoutKnownLanguagesInput;
};
export type ProfileLanguageUncheckedCreateWithoutLanguageInput = {
    profileId: string;
};
export type ProfileLanguageCreateOrConnectWithoutLanguageInput = {
    where: Prisma.ProfileLanguageWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProfileLanguageCreateWithoutLanguageInput, Prisma.ProfileLanguageUncheckedCreateWithoutLanguageInput>;
};
export type ProfileLanguageCreateManyLanguageInputEnvelope = {
    data: Prisma.ProfileLanguageCreateManyLanguageInput | Prisma.ProfileLanguageCreateManyLanguageInput[];
    skipDuplicates?: boolean;
};
export type ProfileLanguageUpsertWithWhereUniqueWithoutLanguageInput = {
    where: Prisma.ProfileLanguageWhereUniqueInput;
    update: Prisma.XOR<Prisma.ProfileLanguageUpdateWithoutLanguageInput, Prisma.ProfileLanguageUncheckedUpdateWithoutLanguageInput>;
    create: Prisma.XOR<Prisma.ProfileLanguageCreateWithoutLanguageInput, Prisma.ProfileLanguageUncheckedCreateWithoutLanguageInput>;
};
export type ProfileLanguageUpdateWithWhereUniqueWithoutLanguageInput = {
    where: Prisma.ProfileLanguageWhereUniqueInput;
    data: Prisma.XOR<Prisma.ProfileLanguageUpdateWithoutLanguageInput, Prisma.ProfileLanguageUncheckedUpdateWithoutLanguageInput>;
};
export type ProfileLanguageUpdateManyWithWhereWithoutLanguageInput = {
    where: Prisma.ProfileLanguageScalarWhereInput;
    data: Prisma.XOR<Prisma.ProfileLanguageUpdateManyMutationInput, Prisma.ProfileLanguageUncheckedUpdateManyWithoutLanguageInput>;
};
export type ProfileLanguageScalarWhereInput = {
    AND?: Prisma.ProfileLanguageScalarWhereInput | Prisma.ProfileLanguageScalarWhereInput[];
    OR?: Prisma.ProfileLanguageScalarWhereInput[];
    NOT?: Prisma.ProfileLanguageScalarWhereInput | Prisma.ProfileLanguageScalarWhereInput[];
    profileId?: Prisma.StringFilter<"ProfileLanguage"> | string;
    languageId?: Prisma.IntFilter<"ProfileLanguage"> | number;
};
export type ProfileLanguageCreateWithoutProfileInput = {
    language: Prisma.LanguageCreateNestedOneWithoutProfilesKnownInput;
};
export type ProfileLanguageUncheckedCreateWithoutProfileInput = {
    languageId: number;
};
export type ProfileLanguageCreateOrConnectWithoutProfileInput = {
    where: Prisma.ProfileLanguageWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProfileLanguageCreateWithoutProfileInput, Prisma.ProfileLanguageUncheckedCreateWithoutProfileInput>;
};
export type ProfileLanguageCreateManyProfileInputEnvelope = {
    data: Prisma.ProfileLanguageCreateManyProfileInput | Prisma.ProfileLanguageCreateManyProfileInput[];
    skipDuplicates?: boolean;
};
export type ProfileLanguageUpsertWithWhereUniqueWithoutProfileInput = {
    where: Prisma.ProfileLanguageWhereUniqueInput;
    update: Prisma.XOR<Prisma.ProfileLanguageUpdateWithoutProfileInput, Prisma.ProfileLanguageUncheckedUpdateWithoutProfileInput>;
    create: Prisma.XOR<Prisma.ProfileLanguageCreateWithoutProfileInput, Prisma.ProfileLanguageUncheckedCreateWithoutProfileInput>;
};
export type ProfileLanguageUpdateWithWhereUniqueWithoutProfileInput = {
    where: Prisma.ProfileLanguageWhereUniqueInput;
    data: Prisma.XOR<Prisma.ProfileLanguageUpdateWithoutProfileInput, Prisma.ProfileLanguageUncheckedUpdateWithoutProfileInput>;
};
export type ProfileLanguageUpdateManyWithWhereWithoutProfileInput = {
    where: Prisma.ProfileLanguageScalarWhereInput;
    data: Prisma.XOR<Prisma.ProfileLanguageUpdateManyMutationInput, Prisma.ProfileLanguageUncheckedUpdateManyWithoutProfileInput>;
};
export type ProfileLanguageCreateManyLanguageInput = {
    profileId: string;
};
export type ProfileLanguageUpdateWithoutLanguageInput = {
    profile?: Prisma.ProfileUpdateOneRequiredWithoutKnownLanguagesNestedInput;
};
export type ProfileLanguageUncheckedUpdateWithoutLanguageInput = {
    profileId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ProfileLanguageUncheckedUpdateManyWithoutLanguageInput = {
    profileId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ProfileLanguageCreateManyProfileInput = {
    languageId: number;
};
export type ProfileLanguageUpdateWithoutProfileInput = {
    language?: Prisma.LanguageUpdateOneRequiredWithoutProfilesKnownNestedInput;
};
export type ProfileLanguageUncheckedUpdateWithoutProfileInput = {
    languageId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type ProfileLanguageUncheckedUpdateManyWithoutProfileInput = {
    languageId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type ProfileLanguageSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    profileId?: boolean;
    languageId?: boolean;
    profile?: boolean | Prisma.ProfileDefaultArgs<ExtArgs>;
    language?: boolean | Prisma.LanguageDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["profileLanguage"]>;
export type ProfileLanguageSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    profileId?: boolean;
    languageId?: boolean;
    profile?: boolean | Prisma.ProfileDefaultArgs<ExtArgs>;
    language?: boolean | Prisma.LanguageDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["profileLanguage"]>;
export type ProfileLanguageSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    profileId?: boolean;
    languageId?: boolean;
    profile?: boolean | Prisma.ProfileDefaultArgs<ExtArgs>;
    language?: boolean | Prisma.LanguageDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["profileLanguage"]>;
export type ProfileLanguageSelectScalar = {
    profileId?: boolean;
    languageId?: boolean;
};
export type ProfileLanguageOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"profileId" | "languageId", ExtArgs["result"]["profileLanguage"]>;
export type ProfileLanguageInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    profile?: boolean | Prisma.ProfileDefaultArgs<ExtArgs>;
    language?: boolean | Prisma.LanguageDefaultArgs<ExtArgs>;
};
export type ProfileLanguageIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    profile?: boolean | Prisma.ProfileDefaultArgs<ExtArgs>;
    language?: boolean | Prisma.LanguageDefaultArgs<ExtArgs>;
};
export type ProfileLanguageIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    profile?: boolean | Prisma.ProfileDefaultArgs<ExtArgs>;
    language?: boolean | Prisma.LanguageDefaultArgs<ExtArgs>;
};
export type $ProfileLanguagePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ProfileLanguage";
    objects: {
        profile: Prisma.$ProfilePayload<ExtArgs>;
        language: Prisma.$LanguagePayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        profileId: string;
        languageId: number;
    }, ExtArgs["result"]["profileLanguage"]>;
    composites: {};
};
export type ProfileLanguageGetPayload<S extends boolean | null | undefined | ProfileLanguageDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ProfileLanguagePayload, S>;
export type ProfileLanguageCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ProfileLanguageFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ProfileLanguageCountAggregateInputType | true;
};
export interface ProfileLanguageDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ProfileLanguage'];
        meta: {
            name: 'ProfileLanguage';
        };
    };
    findUnique<T extends ProfileLanguageFindUniqueArgs>(args: Prisma.SelectSubset<T, ProfileLanguageFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ProfileLanguageClient<runtime.Types.Result.GetResult<Prisma.$ProfileLanguagePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ProfileLanguageFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ProfileLanguageFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ProfileLanguageClient<runtime.Types.Result.GetResult<Prisma.$ProfileLanguagePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ProfileLanguageFindFirstArgs>(args?: Prisma.SelectSubset<T, ProfileLanguageFindFirstArgs<ExtArgs>>): Prisma.Prisma__ProfileLanguageClient<runtime.Types.Result.GetResult<Prisma.$ProfileLanguagePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ProfileLanguageFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ProfileLanguageFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ProfileLanguageClient<runtime.Types.Result.GetResult<Prisma.$ProfileLanguagePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ProfileLanguageFindManyArgs>(args?: Prisma.SelectSubset<T, ProfileLanguageFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProfileLanguagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ProfileLanguageCreateArgs>(args: Prisma.SelectSubset<T, ProfileLanguageCreateArgs<ExtArgs>>): Prisma.Prisma__ProfileLanguageClient<runtime.Types.Result.GetResult<Prisma.$ProfileLanguagePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ProfileLanguageCreateManyArgs>(args?: Prisma.SelectSubset<T, ProfileLanguageCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ProfileLanguageCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ProfileLanguageCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProfileLanguagePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ProfileLanguageDeleteArgs>(args: Prisma.SelectSubset<T, ProfileLanguageDeleteArgs<ExtArgs>>): Prisma.Prisma__ProfileLanguageClient<runtime.Types.Result.GetResult<Prisma.$ProfileLanguagePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ProfileLanguageUpdateArgs>(args: Prisma.SelectSubset<T, ProfileLanguageUpdateArgs<ExtArgs>>): Prisma.Prisma__ProfileLanguageClient<runtime.Types.Result.GetResult<Prisma.$ProfileLanguagePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ProfileLanguageDeleteManyArgs>(args?: Prisma.SelectSubset<T, ProfileLanguageDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ProfileLanguageUpdateManyArgs>(args: Prisma.SelectSubset<T, ProfileLanguageUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ProfileLanguageUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ProfileLanguageUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProfileLanguagePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ProfileLanguageUpsertArgs>(args: Prisma.SelectSubset<T, ProfileLanguageUpsertArgs<ExtArgs>>): Prisma.Prisma__ProfileLanguageClient<runtime.Types.Result.GetResult<Prisma.$ProfileLanguagePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ProfileLanguageCountArgs>(args?: Prisma.Subset<T, ProfileLanguageCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ProfileLanguageCountAggregateOutputType> : number>;
    aggregate<T extends ProfileLanguageAggregateArgs>(args: Prisma.Subset<T, ProfileLanguageAggregateArgs>): Prisma.PrismaPromise<GetProfileLanguageAggregateType<T>>;
    groupBy<T extends ProfileLanguageGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ProfileLanguageGroupByArgs['orderBy'];
    } : {
        orderBy?: ProfileLanguageGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ProfileLanguageGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProfileLanguageGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ProfileLanguageFieldRefs;
}
export interface Prisma__ProfileLanguageClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    profile<T extends Prisma.ProfileDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ProfileDefaultArgs<ExtArgs>>): Prisma.Prisma__ProfileClient<runtime.Types.Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    language<T extends Prisma.LanguageDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LanguageDefaultArgs<ExtArgs>>): Prisma.Prisma__LanguageClient<runtime.Types.Result.GetResult<Prisma.$LanguagePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ProfileLanguageFieldRefs {
    readonly profileId: Prisma.FieldRef<"ProfileLanguage", 'String'>;
    readonly languageId: Prisma.FieldRef<"ProfileLanguage", 'Int'>;
}
export type ProfileLanguageFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProfileLanguageSelect<ExtArgs> | null;
    omit?: Prisma.ProfileLanguageOmit<ExtArgs> | null;
    include?: Prisma.ProfileLanguageInclude<ExtArgs> | null;
    where: Prisma.ProfileLanguageWhereUniqueInput;
};
export type ProfileLanguageFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProfileLanguageSelect<ExtArgs> | null;
    omit?: Prisma.ProfileLanguageOmit<ExtArgs> | null;
    include?: Prisma.ProfileLanguageInclude<ExtArgs> | null;
    where: Prisma.ProfileLanguageWhereUniqueInput;
};
export type ProfileLanguageFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ProfileLanguageFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ProfileLanguageFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ProfileLanguageCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProfileLanguageSelect<ExtArgs> | null;
    omit?: Prisma.ProfileLanguageOmit<ExtArgs> | null;
    include?: Prisma.ProfileLanguageInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProfileLanguageCreateInput, Prisma.ProfileLanguageUncheckedCreateInput>;
};
export type ProfileLanguageCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ProfileLanguageCreateManyInput | Prisma.ProfileLanguageCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ProfileLanguageCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProfileLanguageSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ProfileLanguageOmit<ExtArgs> | null;
    data: Prisma.ProfileLanguageCreateManyInput | Prisma.ProfileLanguageCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ProfileLanguageIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ProfileLanguageUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProfileLanguageSelect<ExtArgs> | null;
    omit?: Prisma.ProfileLanguageOmit<ExtArgs> | null;
    include?: Prisma.ProfileLanguageInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProfileLanguageUpdateInput, Prisma.ProfileLanguageUncheckedUpdateInput>;
    where: Prisma.ProfileLanguageWhereUniqueInput;
};
export type ProfileLanguageUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ProfileLanguageUpdateManyMutationInput, Prisma.ProfileLanguageUncheckedUpdateManyInput>;
    where?: Prisma.ProfileLanguageWhereInput;
    limit?: number;
};
export type ProfileLanguageUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProfileLanguageSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ProfileLanguageOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProfileLanguageUpdateManyMutationInput, Prisma.ProfileLanguageUncheckedUpdateManyInput>;
    where?: Prisma.ProfileLanguageWhereInput;
    limit?: number;
    include?: Prisma.ProfileLanguageIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ProfileLanguageUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProfileLanguageSelect<ExtArgs> | null;
    omit?: Prisma.ProfileLanguageOmit<ExtArgs> | null;
    include?: Prisma.ProfileLanguageInclude<ExtArgs> | null;
    where: Prisma.ProfileLanguageWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProfileLanguageCreateInput, Prisma.ProfileLanguageUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ProfileLanguageUpdateInput, Prisma.ProfileLanguageUncheckedUpdateInput>;
};
export type ProfileLanguageDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProfileLanguageSelect<ExtArgs> | null;
    omit?: Prisma.ProfileLanguageOmit<ExtArgs> | null;
    include?: Prisma.ProfileLanguageInclude<ExtArgs> | null;
    where: Prisma.ProfileLanguageWhereUniqueInput;
};
export type ProfileLanguageDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProfileLanguageWhereInput;
    limit?: number;
};
export type ProfileLanguageDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProfileLanguageSelect<ExtArgs> | null;
    omit?: Prisma.ProfileLanguageOmit<ExtArgs> | null;
    include?: Prisma.ProfileLanguageInclude<ExtArgs> | null;
};
export {};
