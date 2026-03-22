import * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../models";
import { type PrismaClient } from "./class";
export type * from '../models';
export type DMMF = typeof runtime.DMMF;
export type PrismaPromise<T> = runtime.Types.Public.PrismaPromise<T>;
export declare const PrismaClientKnownRequestError: typeof runtime.PrismaClientKnownRequestError;
export type PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
export declare const PrismaClientUnknownRequestError: typeof runtime.PrismaClientUnknownRequestError;
export type PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
export declare const PrismaClientRustPanicError: typeof runtime.PrismaClientRustPanicError;
export type PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
export declare const PrismaClientInitializationError: typeof runtime.PrismaClientInitializationError;
export type PrismaClientInitializationError = runtime.PrismaClientInitializationError;
export declare const PrismaClientValidationError: typeof runtime.PrismaClientValidationError;
export type PrismaClientValidationError = runtime.PrismaClientValidationError;
export declare const sql: typeof runtime.sqltag;
export declare const empty: runtime.Sql;
export declare const join: typeof runtime.join;
export declare const raw: typeof runtime.raw;
export declare const Sql: typeof runtime.Sql;
export type Sql = runtime.Sql;
export declare const Decimal: typeof runtime.Decimal;
export type Decimal = runtime.Decimal;
export type DecimalJsLike = runtime.DecimalJsLike;
export type Extension = runtime.Types.Extensions.UserArgs;
export declare const getExtensionContext: typeof runtime.Extensions.getExtensionContext;
export type Args<T, F extends runtime.Operation> = runtime.Types.Public.Args<T, F>;
export type Payload<T, F extends runtime.Operation = never> = runtime.Types.Public.Payload<T, F>;
export type Result<T, A, F extends runtime.Operation> = runtime.Types.Public.Result<T, A, F>;
export type Exact<A, W> = runtime.Types.Public.Exact<A, W>;
export type PrismaVersion = {
    client: string;
    engine: string;
};
export declare const prismaVersion: PrismaVersion;
export type Bytes = runtime.Bytes;
export type JsonObject = runtime.JsonObject;
export type JsonArray = runtime.JsonArray;
export type JsonValue = runtime.JsonValue;
export type InputJsonObject = runtime.InputJsonObject;
export type InputJsonArray = runtime.InputJsonArray;
export type InputJsonValue = runtime.InputJsonValue;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: runtime.DbNullClass;
export declare const JsonNull: runtime.JsonNullClass;
export declare const AnyNull: runtime.AnyNullClass;
type SelectAndInclude = {
    select: any;
    include: any;
};
type SelectAndOmit = {
    select: any;
    omit: any;
};
type Prisma__Pick<T, K extends keyof T> = {
    [P in K]: T[P];
};
export type Enumerable<T> = T | Array<T>;
export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
};
export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & (T extends SelectAndInclude ? 'Please either choose `select` or `include`.' : T extends SelectAndOmit ? 'Please either choose `select` or `omit`.' : {});
export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & K;
type Without<T, U> = {
    [P in Exclude<keyof T, keyof U>]?: never;
};
export type XOR<T, U> = T extends object ? U extends object ? (Without<T, U> & U) | (Without<U, T> & T) : U : T;
type IsObject<T extends any> = T extends Array<any> ? False : T extends Date ? False : T extends Uint8Array ? False : T extends BigInt ? False : T extends object ? True : False;
export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T;
type __Either<O extends object, K extends Key> = Omit<O, K> & {
    [P in K]: Prisma__Pick<O, P & keyof O>;
}[K];
type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>;
type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>;
type _Either<O extends object, K extends Key, strict extends Boolean> = {
    1: EitherStrict<O, K>;
    0: EitherLoose<O, K>;
}[strict];
export type Either<O extends object, K extends Key, strict extends Boolean = 1> = O extends unknown ? _Either<O, K, strict> : never;
export type Union = any;
export type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K];
} & {};
export type IntersectOf<U extends Union> = (U extends unknown ? (k: U) => void : never) extends (k: infer I) => void ? I : never;
export type Overwrite<O extends object, O1 extends object> = {
    [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
} & {};
type _Merge<U extends object> = IntersectOf<Overwrite<U, {
    [K in keyof U]-?: At<U, K>;
}>>;
type Key = string | number | symbol;
type AtStrict<O extends object, K extends Key> = O[K & keyof O];
type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
    1: AtStrict<O, K>;
    0: AtLoose<O, K>;
}[strict];
export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
} & {};
export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
} & {};
type _Record<K extends keyof any, T> = {
    [P in K]: T;
};
type NoExpand<T> = T extends unknown ? T : never;
export type AtLeast<O extends object, K extends string> = NoExpand<O extends unknown ? (K extends keyof O ? {
    [P in K]: O[P];
} & O : O) | {
    [P in keyof O as P extends K ? P : never]-?: O[P];
} & O : never>;
type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;
export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;
export type Boolean = True | False;
export type True = 1;
export type False = 0;
export type Not<B extends Boolean> = {
    0: 1;
    1: 0;
}[B];
export type Extends<A1 extends any, A2 extends any> = [A1] extends [never] ? 0 : A1 extends A2 ? 1 : 0;
export type Has<U extends Union, U1 extends Union> = Not<Extends<Exclude<U1, U>, U1>>;
export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
        0: 0;
        1: 1;
    };
    1: {
        0: 1;
        1: 1;
    };
}[B1][B2];
export type Keys<U extends Union> = U extends unknown ? keyof U : never;
export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O ? O[P] : never;
} : never;
type FieldPaths<T, U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>> = IsObject<T> extends True ? U : T;
export type GetHavingFields<T> = {
    [K in keyof T]: Or<Or<Extends<'OR', K>, Extends<'AND', K>>, Extends<'NOT', K>> extends True ? T[K] extends infer TK ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never> : never : {} extends FieldPaths<T[K]> ? never : K;
}[keyof T];
type _TupleToUnion<T> = T extends (infer E)[] ? E : never;
type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>;
export type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T;
export type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>;
export type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T;
export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>;
type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>;
export declare const ModelName: {
    readonly Religion: "Religion";
    readonly Denomination: "Denomination";
    readonly Language: "Language";
    readonly Caste: "Caste";
    readonly Country: "Country";
    readonly State: "State";
    readonly City: "City";
    readonly Nakshatra: "Nakshatra";
    readonly Rasi: "Rasi";
    readonly User: "User";
    readonly Profile: "Profile";
    readonly ProfileLanguage: "ProfileLanguage";
    readonly Preference: "Preference";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export interface TypeMapCb<GlobalOmitOptions = {}> extends runtime.Types.Utils.Fn<{
    extArgs: runtime.Types.Extensions.InternalArgs;
}, runtime.Types.Utils.Record<string, any>> {
    returns: TypeMap<this['params']['extArgs'], GlobalOmitOptions>;
}
export type TypeMap<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
        omit: GlobalOmitOptions;
    };
    meta: {
        modelProps: "religion" | "denomination" | "language" | "caste" | "country" | "state" | "city" | "nakshatra" | "rasi" | "user" | "profile" | "profileLanguage" | "preference";
        txIsolationLevel: TransactionIsolationLevel;
    };
    model: {
        Religion: {
            payload: Prisma.$ReligionPayload<ExtArgs>;
            fields: Prisma.ReligionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ReligionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ReligionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ReligionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ReligionPayload>;
                };
                findFirst: {
                    args: Prisma.ReligionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ReligionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ReligionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ReligionPayload>;
                };
                findMany: {
                    args: Prisma.ReligionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ReligionPayload>[];
                };
                create: {
                    args: Prisma.ReligionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ReligionPayload>;
                };
                createMany: {
                    args: Prisma.ReligionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ReligionCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ReligionPayload>[];
                };
                delete: {
                    args: Prisma.ReligionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ReligionPayload>;
                };
                update: {
                    args: Prisma.ReligionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ReligionPayload>;
                };
                deleteMany: {
                    args: Prisma.ReligionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ReligionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ReligionUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ReligionPayload>[];
                };
                upsert: {
                    args: Prisma.ReligionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ReligionPayload>;
                };
                aggregate: {
                    args: Prisma.ReligionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateReligion>;
                };
                groupBy: {
                    args: Prisma.ReligionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ReligionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ReligionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ReligionCountAggregateOutputType> | number;
                };
            };
        };
        Denomination: {
            payload: Prisma.$DenominationPayload<ExtArgs>;
            fields: Prisma.DenominationFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.DenominationFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DenominationPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.DenominationFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DenominationPayload>;
                };
                findFirst: {
                    args: Prisma.DenominationFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DenominationPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.DenominationFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DenominationPayload>;
                };
                findMany: {
                    args: Prisma.DenominationFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DenominationPayload>[];
                };
                create: {
                    args: Prisma.DenominationCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DenominationPayload>;
                };
                createMany: {
                    args: Prisma.DenominationCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.DenominationCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DenominationPayload>[];
                };
                delete: {
                    args: Prisma.DenominationDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DenominationPayload>;
                };
                update: {
                    args: Prisma.DenominationUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DenominationPayload>;
                };
                deleteMany: {
                    args: Prisma.DenominationDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.DenominationUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.DenominationUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DenominationPayload>[];
                };
                upsert: {
                    args: Prisma.DenominationUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DenominationPayload>;
                };
                aggregate: {
                    args: Prisma.DenominationAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateDenomination>;
                };
                groupBy: {
                    args: Prisma.DenominationGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.DenominationGroupByOutputType>[];
                };
                count: {
                    args: Prisma.DenominationCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.DenominationCountAggregateOutputType> | number;
                };
            };
        };
        Language: {
            payload: Prisma.$LanguagePayload<ExtArgs>;
            fields: Prisma.LanguageFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.LanguageFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LanguagePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.LanguageFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LanguagePayload>;
                };
                findFirst: {
                    args: Prisma.LanguageFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LanguagePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.LanguageFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LanguagePayload>;
                };
                findMany: {
                    args: Prisma.LanguageFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LanguagePayload>[];
                };
                create: {
                    args: Prisma.LanguageCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LanguagePayload>;
                };
                createMany: {
                    args: Prisma.LanguageCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.LanguageCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LanguagePayload>[];
                };
                delete: {
                    args: Prisma.LanguageDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LanguagePayload>;
                };
                update: {
                    args: Prisma.LanguageUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LanguagePayload>;
                };
                deleteMany: {
                    args: Prisma.LanguageDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.LanguageUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.LanguageUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LanguagePayload>[];
                };
                upsert: {
                    args: Prisma.LanguageUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LanguagePayload>;
                };
                aggregate: {
                    args: Prisma.LanguageAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateLanguage>;
                };
                groupBy: {
                    args: Prisma.LanguageGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LanguageGroupByOutputType>[];
                };
                count: {
                    args: Prisma.LanguageCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LanguageCountAggregateOutputType> | number;
                };
            };
        };
        Caste: {
            payload: Prisma.$CastePayload<ExtArgs>;
            fields: Prisma.CasteFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.CasteFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CastePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.CasteFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CastePayload>;
                };
                findFirst: {
                    args: Prisma.CasteFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CastePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.CasteFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CastePayload>;
                };
                findMany: {
                    args: Prisma.CasteFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CastePayload>[];
                };
                create: {
                    args: Prisma.CasteCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CastePayload>;
                };
                createMany: {
                    args: Prisma.CasteCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.CasteCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CastePayload>[];
                };
                delete: {
                    args: Prisma.CasteDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CastePayload>;
                };
                update: {
                    args: Prisma.CasteUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CastePayload>;
                };
                deleteMany: {
                    args: Prisma.CasteDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.CasteUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.CasteUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CastePayload>[];
                };
                upsert: {
                    args: Prisma.CasteUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CastePayload>;
                };
                aggregate: {
                    args: Prisma.CasteAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateCaste>;
                };
                groupBy: {
                    args: Prisma.CasteGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CasteGroupByOutputType>[];
                };
                count: {
                    args: Prisma.CasteCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CasteCountAggregateOutputType> | number;
                };
            };
        };
        Country: {
            payload: Prisma.$CountryPayload<ExtArgs>;
            fields: Prisma.CountryFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.CountryFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CountryPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.CountryFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CountryPayload>;
                };
                findFirst: {
                    args: Prisma.CountryFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CountryPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.CountryFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CountryPayload>;
                };
                findMany: {
                    args: Prisma.CountryFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CountryPayload>[];
                };
                create: {
                    args: Prisma.CountryCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CountryPayload>;
                };
                createMany: {
                    args: Prisma.CountryCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.CountryCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CountryPayload>[];
                };
                delete: {
                    args: Prisma.CountryDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CountryPayload>;
                };
                update: {
                    args: Prisma.CountryUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CountryPayload>;
                };
                deleteMany: {
                    args: Prisma.CountryDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.CountryUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.CountryUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CountryPayload>[];
                };
                upsert: {
                    args: Prisma.CountryUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CountryPayload>;
                };
                aggregate: {
                    args: Prisma.CountryAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateCountry>;
                };
                groupBy: {
                    args: Prisma.CountryGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CountryGroupByOutputType>[];
                };
                count: {
                    args: Prisma.CountryCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CountryCountAggregateOutputType> | number;
                };
            };
        };
        State: {
            payload: Prisma.$StatePayload<ExtArgs>;
            fields: Prisma.StateFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.StateFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StatePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.StateFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StatePayload>;
                };
                findFirst: {
                    args: Prisma.StateFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StatePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.StateFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StatePayload>;
                };
                findMany: {
                    args: Prisma.StateFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StatePayload>[];
                };
                create: {
                    args: Prisma.StateCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StatePayload>;
                };
                createMany: {
                    args: Prisma.StateCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.StateCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StatePayload>[];
                };
                delete: {
                    args: Prisma.StateDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StatePayload>;
                };
                update: {
                    args: Prisma.StateUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StatePayload>;
                };
                deleteMany: {
                    args: Prisma.StateDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.StateUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.StateUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StatePayload>[];
                };
                upsert: {
                    args: Prisma.StateUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StatePayload>;
                };
                aggregate: {
                    args: Prisma.StateAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateState>;
                };
                groupBy: {
                    args: Prisma.StateGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.StateGroupByOutputType>[];
                };
                count: {
                    args: Prisma.StateCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.StateCountAggregateOutputType> | number;
                };
            };
        };
        City: {
            payload: Prisma.$CityPayload<ExtArgs>;
            fields: Prisma.CityFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.CityFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CityPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.CityFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CityPayload>;
                };
                findFirst: {
                    args: Prisma.CityFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CityPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.CityFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CityPayload>;
                };
                findMany: {
                    args: Prisma.CityFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CityPayload>[];
                };
                create: {
                    args: Prisma.CityCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CityPayload>;
                };
                createMany: {
                    args: Prisma.CityCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.CityCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CityPayload>[];
                };
                delete: {
                    args: Prisma.CityDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CityPayload>;
                };
                update: {
                    args: Prisma.CityUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CityPayload>;
                };
                deleteMany: {
                    args: Prisma.CityDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.CityUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.CityUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CityPayload>[];
                };
                upsert: {
                    args: Prisma.CityUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$CityPayload>;
                };
                aggregate: {
                    args: Prisma.CityAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateCity>;
                };
                groupBy: {
                    args: Prisma.CityGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CityGroupByOutputType>[];
                };
                count: {
                    args: Prisma.CityCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CityCountAggregateOutputType> | number;
                };
            };
        };
        Nakshatra: {
            payload: Prisma.$NakshatraPayload<ExtArgs>;
            fields: Prisma.NakshatraFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.NakshatraFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NakshatraPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.NakshatraFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NakshatraPayload>;
                };
                findFirst: {
                    args: Prisma.NakshatraFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NakshatraPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.NakshatraFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NakshatraPayload>;
                };
                findMany: {
                    args: Prisma.NakshatraFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NakshatraPayload>[];
                };
                create: {
                    args: Prisma.NakshatraCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NakshatraPayload>;
                };
                createMany: {
                    args: Prisma.NakshatraCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.NakshatraCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NakshatraPayload>[];
                };
                delete: {
                    args: Prisma.NakshatraDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NakshatraPayload>;
                };
                update: {
                    args: Prisma.NakshatraUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NakshatraPayload>;
                };
                deleteMany: {
                    args: Prisma.NakshatraDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.NakshatraUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.NakshatraUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NakshatraPayload>[];
                };
                upsert: {
                    args: Prisma.NakshatraUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$NakshatraPayload>;
                };
                aggregate: {
                    args: Prisma.NakshatraAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateNakshatra>;
                };
                groupBy: {
                    args: Prisma.NakshatraGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.NakshatraGroupByOutputType>[];
                };
                count: {
                    args: Prisma.NakshatraCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.NakshatraCountAggregateOutputType> | number;
                };
            };
        };
        Rasi: {
            payload: Prisma.$RasiPayload<ExtArgs>;
            fields: Prisma.RasiFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.RasiFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RasiPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.RasiFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RasiPayload>;
                };
                findFirst: {
                    args: Prisma.RasiFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RasiPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.RasiFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RasiPayload>;
                };
                findMany: {
                    args: Prisma.RasiFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RasiPayload>[];
                };
                create: {
                    args: Prisma.RasiCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RasiPayload>;
                };
                createMany: {
                    args: Prisma.RasiCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.RasiCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RasiPayload>[];
                };
                delete: {
                    args: Prisma.RasiDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RasiPayload>;
                };
                update: {
                    args: Prisma.RasiUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RasiPayload>;
                };
                deleteMany: {
                    args: Prisma.RasiDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.RasiUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.RasiUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RasiPayload>[];
                };
                upsert: {
                    args: Prisma.RasiUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RasiPayload>;
                };
                aggregate: {
                    args: Prisma.RasiAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateRasi>;
                };
                groupBy: {
                    args: Prisma.RasiGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RasiGroupByOutputType>[];
                };
                count: {
                    args: Prisma.RasiCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RasiCountAggregateOutputType> | number;
                };
            };
        };
        User: {
            payload: Prisma.$UserPayload<ExtArgs>;
            fields: Prisma.UserFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.UserFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                findFirst: {
                    args: Prisma.UserFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                findMany: {
                    args: Prisma.UserFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>[];
                };
                create: {
                    args: Prisma.UserCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                createMany: {
                    args: Prisma.UserCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>[];
                };
                delete: {
                    args: Prisma.UserDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                update: {
                    args: Prisma.UserUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                deleteMany: {
                    args: Prisma.UserDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.UserUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>[];
                };
                upsert: {
                    args: Prisma.UserUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                aggregate: {
                    args: Prisma.UserAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateUser>;
                };
                groupBy: {
                    args: Prisma.UserGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UserGroupByOutputType>[];
                };
                count: {
                    args: Prisma.UserCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UserCountAggregateOutputType> | number;
                };
            };
        };
        Profile: {
            payload: Prisma.$ProfilePayload<ExtArgs>;
            fields: Prisma.ProfileFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ProfileFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfilePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ProfileFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfilePayload>;
                };
                findFirst: {
                    args: Prisma.ProfileFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfilePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ProfileFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfilePayload>;
                };
                findMany: {
                    args: Prisma.ProfileFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfilePayload>[];
                };
                create: {
                    args: Prisma.ProfileCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfilePayload>;
                };
                createMany: {
                    args: Prisma.ProfileCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ProfileCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfilePayload>[];
                };
                delete: {
                    args: Prisma.ProfileDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfilePayload>;
                };
                update: {
                    args: Prisma.ProfileUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfilePayload>;
                };
                deleteMany: {
                    args: Prisma.ProfileDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ProfileUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ProfileUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfilePayload>[];
                };
                upsert: {
                    args: Prisma.ProfileUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfilePayload>;
                };
                aggregate: {
                    args: Prisma.ProfileAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateProfile>;
                };
                groupBy: {
                    args: Prisma.ProfileGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ProfileGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ProfileCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ProfileCountAggregateOutputType> | number;
                };
            };
        };
        ProfileLanguage: {
            payload: Prisma.$ProfileLanguagePayload<ExtArgs>;
            fields: Prisma.ProfileLanguageFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ProfileLanguageFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfileLanguagePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ProfileLanguageFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfileLanguagePayload>;
                };
                findFirst: {
                    args: Prisma.ProfileLanguageFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfileLanguagePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ProfileLanguageFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfileLanguagePayload>;
                };
                findMany: {
                    args: Prisma.ProfileLanguageFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfileLanguagePayload>[];
                };
                create: {
                    args: Prisma.ProfileLanguageCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfileLanguagePayload>;
                };
                createMany: {
                    args: Prisma.ProfileLanguageCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ProfileLanguageCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfileLanguagePayload>[];
                };
                delete: {
                    args: Prisma.ProfileLanguageDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfileLanguagePayload>;
                };
                update: {
                    args: Prisma.ProfileLanguageUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfileLanguagePayload>;
                };
                deleteMany: {
                    args: Prisma.ProfileLanguageDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ProfileLanguageUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ProfileLanguageUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfileLanguagePayload>[];
                };
                upsert: {
                    args: Prisma.ProfileLanguageUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfileLanguagePayload>;
                };
                aggregate: {
                    args: Prisma.ProfileLanguageAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateProfileLanguage>;
                };
                groupBy: {
                    args: Prisma.ProfileLanguageGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ProfileLanguageGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ProfileLanguageCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ProfileLanguageCountAggregateOutputType> | number;
                };
            };
        };
        Preference: {
            payload: Prisma.$PreferencePayload<ExtArgs>;
            fields: Prisma.PreferenceFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PreferenceFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PreferencePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PreferenceFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PreferencePayload>;
                };
                findFirst: {
                    args: Prisma.PreferenceFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PreferencePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PreferenceFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PreferencePayload>;
                };
                findMany: {
                    args: Prisma.PreferenceFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PreferencePayload>[];
                };
                create: {
                    args: Prisma.PreferenceCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PreferencePayload>;
                };
                createMany: {
                    args: Prisma.PreferenceCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PreferenceCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PreferencePayload>[];
                };
                delete: {
                    args: Prisma.PreferenceDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PreferencePayload>;
                };
                update: {
                    args: Prisma.PreferenceUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PreferencePayload>;
                };
                deleteMany: {
                    args: Prisma.PreferenceDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PreferenceUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PreferenceUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PreferencePayload>[];
                };
                upsert: {
                    args: Prisma.PreferenceUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PreferencePayload>;
                };
                aggregate: {
                    args: Prisma.PreferenceAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePreference>;
                };
                groupBy: {
                    args: Prisma.PreferenceGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PreferenceGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PreferenceCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PreferenceCountAggregateOutputType> | number;
                };
            };
        };
    };
} & {
    other: {
        payload: any;
        operations: {
            $executeRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $executeRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
            $queryRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $queryRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
        };
    };
};
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const ReligionScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly slug: "slug";
};
export type ReligionScalarFieldEnum = (typeof ReligionScalarFieldEnum)[keyof typeof ReligionScalarFieldEnum];
export declare const DenominationScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly slug: "slug";
    readonly religionId: "religionId";
};
export type DenominationScalarFieldEnum = (typeof DenominationScalarFieldEnum)[keyof typeof DenominationScalarFieldEnum];
export declare const LanguageScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly slug: "slug";
};
export type LanguageScalarFieldEnum = (typeof LanguageScalarFieldEnum)[keyof typeof LanguageScalarFieldEnum];
export declare const CasteScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly slug: "slug";
    readonly religionId: "religionId";
};
export type CasteScalarFieldEnum = (typeof CasteScalarFieldEnum)[keyof typeof CasteScalarFieldEnum];
export declare const CountryScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly slug: "slug";
    readonly code: "code";
};
export type CountryScalarFieldEnum = (typeof CountryScalarFieldEnum)[keyof typeof CountryScalarFieldEnum];
export declare const StateScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly slug: "slug";
    readonly countryId: "countryId";
};
export type StateScalarFieldEnum = (typeof StateScalarFieldEnum)[keyof typeof StateScalarFieldEnum];
export declare const CityScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly slug: "slug";
    readonly stateId: "stateId";
};
export type CityScalarFieldEnum = (typeof CityScalarFieldEnum)[keyof typeof CityScalarFieldEnum];
export declare const NakshatraScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly slug: "slug";
};
export type NakshatraScalarFieldEnum = (typeof NakshatraScalarFieldEnum)[keyof typeof NakshatraScalarFieldEnum];
export declare const RasiScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly slug: "slug";
};
export type RasiScalarFieldEnum = (typeof RasiScalarFieldEnum)[keyof typeof RasiScalarFieldEnum];
export declare const UserScalarFieldEnum: {
    readonly id: "id";
    readonly email: "email";
    readonly password: "password";
    readonly name: "name";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum];
export declare const ProfileScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly profileCreatedFor: "profileCreatedFor";
    readonly firstName: "firstName";
    readonly lastName: "lastName";
    readonly gender: "gender";
    readonly dateOfBirth: "dateOfBirth";
    readonly maritalStatus: "maritalStatus";
    readonly numberOfChildren: "numberOfChildren";
    readonly childrenLivingWithYou: "childrenLivingWithYou";
    readonly religionId: "religionId";
    readonly casteId: "casteId";
    readonly communityName: "communityName";
    readonly gothram: "gothram";
    readonly denominationId: "denominationId";
    readonly sect: "sect";
    readonly motherTongueId: "motherTongueId";
    readonly communityPreference: "communityPreference";
    readonly timeOfBirth: "timeOfBirth";
    readonly placeOfBirth: "placeOfBirth";
    readonly rasiId: "rasiId";
    readonly nakshatraId: "nakshatraId";
    readonly lagna: "lagna";
    readonly dasaBhukti: "dasaBhukti";
    readonly horoscopeChart: "horoscopeChart";
    readonly chevvaiDosham: "chevvaiDosham";
    readonly starCompatibility: "starCompatibility";
    readonly education: "education";
    readonly degree: "degree";
    readonly fieldOfStudy: "fieldOfStudy";
    readonly collegeUniversity: "collegeUniversity";
    readonly occupation: "occupation";
    readonly jobTitle: "jobTitle";
    readonly companyName: "companyName";
    readonly industry: "industry";
    readonly employmentType: "employmentType";
    readonly annualIncome: "annualIncome";
    readonly workLocation: "workLocation";
    readonly familyType: "familyType";
    readonly familyStatus: "familyStatus";
    readonly familyValues: "familyValues";
    readonly fatherName: "fatherName";
    readonly fatherOccupation: "fatherOccupation";
    readonly motherName: "motherName";
    readonly motherOccupation: "motherOccupation";
    readonly numberOfBrothers: "numberOfBrothers";
    readonly numberOfSisters: "numberOfSisters";
    readonly marriedSiblings: "marriedSiblings";
    readonly nativePlace: "nativePlace";
    readonly familyBackground: "familyBackground";
    readonly familyLocation: "familyLocation";
    readonly aboutFamily: "aboutFamily";
    readonly ancestralOrigin: "ancestralOrigin";
    readonly height: "height";
    readonly weight: "weight";
    readonly bodyType: "bodyType";
    readonly complexion: "complexion";
    readonly bloodGroup: "bloodGroup";
    readonly physicalDisability: "physicalDisability";
    readonly physicalDisabilityDetails: "physicalDisabilityDetails";
    readonly diet: "diet";
    readonly smoking: "smoking";
    readonly drinking: "drinking";
    readonly fitnessLevel: "fitnessLevel";
    readonly hobbiesAndInterests: "hobbiesAndInterests";
    readonly hobbies: "hobbies";
    readonly interests: "interests";
    readonly favouriteMusic: "favouriteMusic";
    readonly favouriteSports: "favouriteSports";
    readonly favouriteReads: "favouriteReads";
    readonly favouriteMovies: "favouriteMovies";
    readonly favouriteCuisine: "favouriteCuisine";
    readonly countryId: "countryId";
    readonly stateId: "stateId";
    readonly cityId: "cityId";
    readonly currentAddress: "currentAddress";
    readonly citizenship: "citizenship";
    readonly residencyStatus: "residencyStatus";
    readonly bio: "bio";
    readonly photos: "photos";
    readonly primaryPhoto: "primaryPhoto";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type ProfileScalarFieldEnum = (typeof ProfileScalarFieldEnum)[keyof typeof ProfileScalarFieldEnum];
export declare const ProfileLanguageScalarFieldEnum: {
    readonly profileId: "profileId";
    readonly languageId: "languageId";
};
export type ProfileLanguageScalarFieldEnum = (typeof ProfileLanguageScalarFieldEnum)[keyof typeof ProfileLanguageScalarFieldEnum];
export declare const PreferenceScalarFieldEnum: {
    readonly id: "id";
    readonly profileId: "profileId";
    readonly preferredGender: "preferredGender";
    readonly minAge: "minAge";
    readonly maxAge: "maxAge";
    readonly minHeight: "minHeight";
    readonly maxHeight: "maxHeight";
    readonly physicalStatus: "physicalStatus";
    readonly annualIncome: "annualIncome";
    readonly education: "education";
    readonly occupation: "occupation";
    readonly maritalStatuses: "maritalStatuses";
    readonly eatingHabits: "eatingHabits";
    readonly drinkingHabits: "drinkingHabits";
    readonly smokingHabits: "smokingHabits";
    readonly employmentTypes: "employmentTypes";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type PreferenceScalarFieldEnum = (typeof PreferenceScalarFieldEnum)[keyof typeof PreferenceScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>;
export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>;
export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>;
export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>;
export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>;
export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>;
export type EnumProfileCreatedForFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ProfileCreatedFor'>;
export type ListEnumProfileCreatedForFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ProfileCreatedFor[]'>;
export type EnumGenderFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Gender'>;
export type ListEnumGenderFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Gender[]'>;
export type EnumMaritalStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MaritalStatus'>;
export type ListEnumMaritalStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'MaritalStatus[]'>;
export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>;
export type EnumEmploymentTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EmploymentType'>;
export type ListEnumEmploymentTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EmploymentType[]'>;
export type EnumFamilyTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'FamilyType'>;
export type ListEnumFamilyTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'FamilyType[]'>;
export type EnumFamilyStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'FamilyStatus'>;
export type ListEnumFamilyStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'FamilyStatus[]'>;
export type EnumFamilyValuesFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'FamilyValues'>;
export type ListEnumFamilyValuesFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'FamilyValues[]'>;
export type EnumBodyTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BodyType'>;
export type ListEnumBodyTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BodyType[]'>;
export type EnumComplexionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Complexion'>;
export type ListEnumComplexionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Complexion[]'>;
export type EnumDietFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Diet'>;
export type ListEnumDietFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Diet[]'>;
export type EnumSmokingHabitFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SmokingHabit'>;
export type ListEnumSmokingHabitFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SmokingHabit[]'>;
export type EnumDrinkingHabitFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DrinkingHabit'>;
export type ListEnumDrinkingHabitFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DrinkingHabit[]'>;
export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>;
export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>;
export type BatchPayload = {
    count: number;
};
export declare const defineExtension: runtime.Types.Extensions.ExtendsHook<"define", TypeMapCb, runtime.Types.Extensions.DefaultArgs>;
export type DefaultPrismaClient = PrismaClient;
export type ErrorFormat = 'pretty' | 'colorless' | 'minimal';
export type PrismaClientOptions = ({
    adapter: runtime.SqlDriverAdapterFactory;
    accelerateUrl?: never;
} | {
    accelerateUrl: string;
    adapter?: never;
}) & {
    errorFormat?: ErrorFormat;
    log?: (LogLevel | LogDefinition)[];
    transactionOptions?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: TransactionIsolationLevel;
    };
    omit?: GlobalOmitConfig;
    comments?: runtime.SqlCommenterPlugin[];
};
export type GlobalOmitConfig = {
    religion?: Prisma.ReligionOmit;
    denomination?: Prisma.DenominationOmit;
    language?: Prisma.LanguageOmit;
    caste?: Prisma.CasteOmit;
    country?: Prisma.CountryOmit;
    state?: Prisma.StateOmit;
    city?: Prisma.CityOmit;
    nakshatra?: Prisma.NakshatraOmit;
    rasi?: Prisma.RasiOmit;
    user?: Prisma.UserOmit;
    profile?: Prisma.ProfileOmit;
    profileLanguage?: Prisma.ProfileLanguageOmit;
    preference?: Prisma.PreferenceOmit;
};
export type LogLevel = 'info' | 'query' | 'warn' | 'error';
export type LogDefinition = {
    level: LogLevel;
    emit: 'stdout' | 'event';
};
export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;
export type GetLogType<T> = CheckIsLogLevel<T extends LogDefinition ? T['level'] : T>;
export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition> ? GetLogType<T[number]> : never;
export type QueryEvent = {
    timestamp: Date;
    query: string;
    params: string;
    duration: number;
    target: string;
};
export type LogEvent = {
    timestamp: Date;
    message: string;
    target: string;
};
export type PrismaAction = 'findUnique' | 'findUniqueOrThrow' | 'findMany' | 'findFirst' | 'findFirstOrThrow' | 'create' | 'createMany' | 'createManyAndReturn' | 'update' | 'updateMany' | 'updateManyAndReturn' | 'upsert' | 'delete' | 'deleteMany' | 'executeRaw' | 'queryRaw' | 'aggregate' | 'count' | 'runCommandRaw' | 'findRaw' | 'groupBy';
export type TransactionClient = Omit<DefaultPrismaClient, runtime.ITXClientDenyList>;
