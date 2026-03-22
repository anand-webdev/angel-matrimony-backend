import * as $Enums from "./enums";
import type * as Prisma from "./internal/prismaNamespace";
export type IntFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    in?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel>;
    notIn?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel>;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntFilter<$PrismaModel> | number;
};
export type StringFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    mode?: Prisma.QueryMode;
    not?: Prisma.NestedStringFilter<$PrismaModel> | string;
};
export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    in?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel>;
    notIn?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel>;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntWithAggregatesFilter<$PrismaModel> | number;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _avg?: Prisma.NestedFloatFilter<$PrismaModel>;
    _sum?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedIntFilter<$PrismaModel>;
    _max?: Prisma.NestedIntFilter<$PrismaModel>;
};
export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    mode?: Prisma.QueryMode;
    not?: Prisma.NestedStringWithAggregatesFilter<$PrismaModel> | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedStringFilter<$PrismaModel>;
    _max?: Prisma.NestedStringFilter<$PrismaModel>;
};
export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeFilter<$PrismaModel> | Date | string;
};
export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedDateTimeFilter<$PrismaModel>;
    _max?: Prisma.NestedDateTimeFilter<$PrismaModel>;
};
export type EnumProfileCreatedForNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.ProfileCreatedFor | Prisma.EnumProfileCreatedForFieldRefInput<$PrismaModel> | null;
    in?: $Enums.ProfileCreatedFor[] | Prisma.ListEnumProfileCreatedForFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.ProfileCreatedFor[] | Prisma.ListEnumProfileCreatedForFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumProfileCreatedForNullableFilter<$PrismaModel> | $Enums.ProfileCreatedFor | null;
};
export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    mode?: Prisma.QueryMode;
    not?: Prisma.NestedStringNullableFilter<$PrismaModel> | string | null;
};
export type EnumGenderNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.Gender | Prisma.EnumGenderFieldRefInput<$PrismaModel> | null;
    in?: $Enums.Gender[] | Prisma.ListEnumGenderFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.Gender[] | Prisma.ListEnumGenderFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumGenderNullableFilter<$PrismaModel> | $Enums.Gender | null;
};
export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel> | null;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null;
};
export type EnumMaritalStatusNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.MaritalStatus | Prisma.EnumMaritalStatusFieldRefInput<$PrismaModel> | null;
    in?: $Enums.MaritalStatus[] | Prisma.ListEnumMaritalStatusFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.MaritalStatus[] | Prisma.ListEnumMaritalStatusFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumMaritalStatusNullableFilter<$PrismaModel> | $Enums.MaritalStatus | null;
};
export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel> | null;
    in?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel> | null;
    notIn?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel> | null;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntNullableFilter<$PrismaModel> | number | null;
};
export type BoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | Prisma.BooleanFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedBoolNullableFilter<$PrismaModel> | boolean | null;
};
export type EnumEmploymentTypeNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.EmploymentType | Prisma.EnumEmploymentTypeFieldRefInput<$PrismaModel> | null;
    in?: $Enums.EmploymentType[] | Prisma.ListEnumEmploymentTypeFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.EmploymentType[] | Prisma.ListEnumEmploymentTypeFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumEmploymentTypeNullableFilter<$PrismaModel> | $Enums.EmploymentType | null;
};
export type EnumFamilyTypeNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.FamilyType | Prisma.EnumFamilyTypeFieldRefInput<$PrismaModel> | null;
    in?: $Enums.FamilyType[] | Prisma.ListEnumFamilyTypeFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.FamilyType[] | Prisma.ListEnumFamilyTypeFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumFamilyTypeNullableFilter<$PrismaModel> | $Enums.FamilyType | null;
};
export type EnumFamilyStatusNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.FamilyStatus | Prisma.EnumFamilyStatusFieldRefInput<$PrismaModel> | null;
    in?: $Enums.FamilyStatus[] | Prisma.ListEnumFamilyStatusFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.FamilyStatus[] | Prisma.ListEnumFamilyStatusFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumFamilyStatusNullableFilter<$PrismaModel> | $Enums.FamilyStatus | null;
};
export type EnumFamilyValuesNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.FamilyValues | Prisma.EnumFamilyValuesFieldRefInput<$PrismaModel> | null;
    in?: $Enums.FamilyValues[] | Prisma.ListEnumFamilyValuesFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.FamilyValues[] | Prisma.ListEnumFamilyValuesFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumFamilyValuesNullableFilter<$PrismaModel> | $Enums.FamilyValues | null;
};
export type EnumBodyTypeNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.BodyType | Prisma.EnumBodyTypeFieldRefInput<$PrismaModel> | null;
    in?: $Enums.BodyType[] | Prisma.ListEnumBodyTypeFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.BodyType[] | Prisma.ListEnumBodyTypeFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumBodyTypeNullableFilter<$PrismaModel> | $Enums.BodyType | null;
};
export type EnumComplexionNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.Complexion | Prisma.EnumComplexionFieldRefInput<$PrismaModel> | null;
    in?: $Enums.Complexion[] | Prisma.ListEnumComplexionFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.Complexion[] | Prisma.ListEnumComplexionFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumComplexionNullableFilter<$PrismaModel> | $Enums.Complexion | null;
};
export type EnumDietNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.Diet | Prisma.EnumDietFieldRefInput<$PrismaModel> | null;
    in?: $Enums.Diet[] | Prisma.ListEnumDietFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.Diet[] | Prisma.ListEnumDietFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumDietNullableFilter<$PrismaModel> | $Enums.Diet | null;
};
export type EnumSmokingHabitNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.SmokingHabit | Prisma.EnumSmokingHabitFieldRefInput<$PrismaModel> | null;
    in?: $Enums.SmokingHabit[] | Prisma.ListEnumSmokingHabitFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.SmokingHabit[] | Prisma.ListEnumSmokingHabitFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumSmokingHabitNullableFilter<$PrismaModel> | $Enums.SmokingHabit | null;
};
export type EnumDrinkingHabitNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.DrinkingHabit | Prisma.EnumDrinkingHabitFieldRefInput<$PrismaModel> | null;
    in?: $Enums.DrinkingHabit[] | Prisma.ListEnumDrinkingHabitFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.DrinkingHabit[] | Prisma.ListEnumDrinkingHabitFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumDrinkingHabitNullableFilter<$PrismaModel> | $Enums.DrinkingHabit | null;
};
export type SortOrderInput = {
    sort: Prisma.SortOrder;
    nulls?: Prisma.NullsOrder;
};
export type EnumProfileCreatedForNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ProfileCreatedFor | Prisma.EnumProfileCreatedForFieldRefInput<$PrismaModel> | null;
    in?: $Enums.ProfileCreatedFor[] | Prisma.ListEnumProfileCreatedForFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.ProfileCreatedFor[] | Prisma.ListEnumProfileCreatedForFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumProfileCreatedForNullableWithAggregatesFilter<$PrismaModel> | $Enums.ProfileCreatedFor | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumProfileCreatedForNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumProfileCreatedForNullableFilter<$PrismaModel>;
};
export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    mode?: Prisma.QueryMode;
    not?: Prisma.NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedStringNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedStringNullableFilter<$PrismaModel>;
};
export type EnumGenderNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Gender | Prisma.EnumGenderFieldRefInput<$PrismaModel> | null;
    in?: $Enums.Gender[] | Prisma.ListEnumGenderFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.Gender[] | Prisma.ListEnumGenderFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumGenderNullableWithAggregatesFilter<$PrismaModel> | $Enums.Gender | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumGenderNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumGenderNullableFilter<$PrismaModel>;
};
export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel> | null;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedDateTimeNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedDateTimeNullableFilter<$PrismaModel>;
};
export type EnumMaritalStatusNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MaritalStatus | Prisma.EnumMaritalStatusFieldRefInput<$PrismaModel> | null;
    in?: $Enums.MaritalStatus[] | Prisma.ListEnumMaritalStatusFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.MaritalStatus[] | Prisma.ListEnumMaritalStatusFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumMaritalStatusNullableWithAggregatesFilter<$PrismaModel> | $Enums.MaritalStatus | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumMaritalStatusNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumMaritalStatusNullableFilter<$PrismaModel>;
};
export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel> | null;
    in?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel> | null;
    notIn?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel> | null;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _avg?: Prisma.NestedFloatNullableFilter<$PrismaModel>;
    _sum?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedIntNullableFilter<$PrismaModel>;
};
export type BoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | Prisma.BooleanFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedBoolNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedBoolNullableFilter<$PrismaModel>;
};
export type EnumEmploymentTypeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EmploymentType | Prisma.EnumEmploymentTypeFieldRefInput<$PrismaModel> | null;
    in?: $Enums.EmploymentType[] | Prisma.ListEnumEmploymentTypeFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.EmploymentType[] | Prisma.ListEnumEmploymentTypeFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumEmploymentTypeNullableWithAggregatesFilter<$PrismaModel> | $Enums.EmploymentType | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumEmploymentTypeNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumEmploymentTypeNullableFilter<$PrismaModel>;
};
export type EnumFamilyTypeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.FamilyType | Prisma.EnumFamilyTypeFieldRefInput<$PrismaModel> | null;
    in?: $Enums.FamilyType[] | Prisma.ListEnumFamilyTypeFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.FamilyType[] | Prisma.ListEnumFamilyTypeFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumFamilyTypeNullableWithAggregatesFilter<$PrismaModel> | $Enums.FamilyType | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumFamilyTypeNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumFamilyTypeNullableFilter<$PrismaModel>;
};
export type EnumFamilyStatusNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.FamilyStatus | Prisma.EnumFamilyStatusFieldRefInput<$PrismaModel> | null;
    in?: $Enums.FamilyStatus[] | Prisma.ListEnumFamilyStatusFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.FamilyStatus[] | Prisma.ListEnumFamilyStatusFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumFamilyStatusNullableWithAggregatesFilter<$PrismaModel> | $Enums.FamilyStatus | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumFamilyStatusNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumFamilyStatusNullableFilter<$PrismaModel>;
};
export type EnumFamilyValuesNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.FamilyValues | Prisma.EnumFamilyValuesFieldRefInput<$PrismaModel> | null;
    in?: $Enums.FamilyValues[] | Prisma.ListEnumFamilyValuesFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.FamilyValues[] | Prisma.ListEnumFamilyValuesFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumFamilyValuesNullableWithAggregatesFilter<$PrismaModel> | $Enums.FamilyValues | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumFamilyValuesNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumFamilyValuesNullableFilter<$PrismaModel>;
};
export type EnumBodyTypeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.BodyType | Prisma.EnumBodyTypeFieldRefInput<$PrismaModel> | null;
    in?: $Enums.BodyType[] | Prisma.ListEnumBodyTypeFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.BodyType[] | Prisma.ListEnumBodyTypeFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumBodyTypeNullableWithAggregatesFilter<$PrismaModel> | $Enums.BodyType | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumBodyTypeNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumBodyTypeNullableFilter<$PrismaModel>;
};
export type EnumComplexionNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Complexion | Prisma.EnumComplexionFieldRefInput<$PrismaModel> | null;
    in?: $Enums.Complexion[] | Prisma.ListEnumComplexionFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.Complexion[] | Prisma.ListEnumComplexionFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumComplexionNullableWithAggregatesFilter<$PrismaModel> | $Enums.Complexion | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumComplexionNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumComplexionNullableFilter<$PrismaModel>;
};
export type EnumDietNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Diet | Prisma.EnumDietFieldRefInput<$PrismaModel> | null;
    in?: $Enums.Diet[] | Prisma.ListEnumDietFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.Diet[] | Prisma.ListEnumDietFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumDietNullableWithAggregatesFilter<$PrismaModel> | $Enums.Diet | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumDietNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumDietNullableFilter<$PrismaModel>;
};
export type EnumSmokingHabitNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SmokingHabit | Prisma.EnumSmokingHabitFieldRefInput<$PrismaModel> | null;
    in?: $Enums.SmokingHabit[] | Prisma.ListEnumSmokingHabitFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.SmokingHabit[] | Prisma.ListEnumSmokingHabitFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumSmokingHabitNullableWithAggregatesFilter<$PrismaModel> | $Enums.SmokingHabit | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumSmokingHabitNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumSmokingHabitNullableFilter<$PrismaModel>;
};
export type EnumDrinkingHabitNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DrinkingHabit | Prisma.EnumDrinkingHabitFieldRefInput<$PrismaModel> | null;
    in?: $Enums.DrinkingHabit[] | Prisma.ListEnumDrinkingHabitFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.DrinkingHabit[] | Prisma.ListEnumDrinkingHabitFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumDrinkingHabitNullableWithAggregatesFilter<$PrismaModel> | $Enums.DrinkingHabit | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumDrinkingHabitNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumDrinkingHabitNullableFilter<$PrismaModel>;
};
export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    in?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel>;
    notIn?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel>;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntFilter<$PrismaModel> | number;
};
export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedStringFilter<$PrismaModel> | string;
};
export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    in?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel>;
    notIn?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel>;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntWithAggregatesFilter<$PrismaModel> | number;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _avg?: Prisma.NestedFloatFilter<$PrismaModel>;
    _sum?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedIntFilter<$PrismaModel>;
    _max?: Prisma.NestedIntFilter<$PrismaModel>;
};
export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    in?: number[] | Prisma.ListFloatFieldRefInput<$PrismaModel>;
    notIn?: number[] | Prisma.ListFloatFieldRefInput<$PrismaModel>;
    lt?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedFloatFilter<$PrismaModel> | number;
};
export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedStringWithAggregatesFilter<$PrismaModel> | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedStringFilter<$PrismaModel>;
    _max?: Prisma.NestedStringFilter<$PrismaModel>;
};
export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeFilter<$PrismaModel> | Date | string;
};
export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedDateTimeFilter<$PrismaModel>;
    _max?: Prisma.NestedDateTimeFilter<$PrismaModel>;
};
export type NestedEnumProfileCreatedForNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.ProfileCreatedFor | Prisma.EnumProfileCreatedForFieldRefInput<$PrismaModel> | null;
    in?: $Enums.ProfileCreatedFor[] | Prisma.ListEnumProfileCreatedForFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.ProfileCreatedFor[] | Prisma.ListEnumProfileCreatedForFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumProfileCreatedForNullableFilter<$PrismaModel> | $Enums.ProfileCreatedFor | null;
};
export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedStringNullableFilter<$PrismaModel> | string | null;
};
export type NestedEnumGenderNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.Gender | Prisma.EnumGenderFieldRefInput<$PrismaModel> | null;
    in?: $Enums.Gender[] | Prisma.ListEnumGenderFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.Gender[] | Prisma.ListEnumGenderFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumGenderNullableFilter<$PrismaModel> | $Enums.Gender | null;
};
export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel> | null;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null;
};
export type NestedEnumMaritalStatusNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.MaritalStatus | Prisma.EnumMaritalStatusFieldRefInput<$PrismaModel> | null;
    in?: $Enums.MaritalStatus[] | Prisma.ListEnumMaritalStatusFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.MaritalStatus[] | Prisma.ListEnumMaritalStatusFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumMaritalStatusNullableFilter<$PrismaModel> | $Enums.MaritalStatus | null;
};
export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel> | null;
    in?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel> | null;
    notIn?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel> | null;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntNullableFilter<$PrismaModel> | number | null;
};
export type NestedBoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | Prisma.BooleanFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedBoolNullableFilter<$PrismaModel> | boolean | null;
};
export type NestedEnumEmploymentTypeNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.EmploymentType | Prisma.EnumEmploymentTypeFieldRefInput<$PrismaModel> | null;
    in?: $Enums.EmploymentType[] | Prisma.ListEnumEmploymentTypeFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.EmploymentType[] | Prisma.ListEnumEmploymentTypeFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumEmploymentTypeNullableFilter<$PrismaModel> | $Enums.EmploymentType | null;
};
export type NestedEnumFamilyTypeNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.FamilyType | Prisma.EnumFamilyTypeFieldRefInput<$PrismaModel> | null;
    in?: $Enums.FamilyType[] | Prisma.ListEnumFamilyTypeFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.FamilyType[] | Prisma.ListEnumFamilyTypeFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumFamilyTypeNullableFilter<$PrismaModel> | $Enums.FamilyType | null;
};
export type NestedEnumFamilyStatusNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.FamilyStatus | Prisma.EnumFamilyStatusFieldRefInput<$PrismaModel> | null;
    in?: $Enums.FamilyStatus[] | Prisma.ListEnumFamilyStatusFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.FamilyStatus[] | Prisma.ListEnumFamilyStatusFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumFamilyStatusNullableFilter<$PrismaModel> | $Enums.FamilyStatus | null;
};
export type NestedEnumFamilyValuesNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.FamilyValues | Prisma.EnumFamilyValuesFieldRefInput<$PrismaModel> | null;
    in?: $Enums.FamilyValues[] | Prisma.ListEnumFamilyValuesFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.FamilyValues[] | Prisma.ListEnumFamilyValuesFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumFamilyValuesNullableFilter<$PrismaModel> | $Enums.FamilyValues | null;
};
export type NestedEnumBodyTypeNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.BodyType | Prisma.EnumBodyTypeFieldRefInput<$PrismaModel> | null;
    in?: $Enums.BodyType[] | Prisma.ListEnumBodyTypeFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.BodyType[] | Prisma.ListEnumBodyTypeFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumBodyTypeNullableFilter<$PrismaModel> | $Enums.BodyType | null;
};
export type NestedEnumComplexionNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.Complexion | Prisma.EnumComplexionFieldRefInput<$PrismaModel> | null;
    in?: $Enums.Complexion[] | Prisma.ListEnumComplexionFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.Complexion[] | Prisma.ListEnumComplexionFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumComplexionNullableFilter<$PrismaModel> | $Enums.Complexion | null;
};
export type NestedEnumDietNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.Diet | Prisma.EnumDietFieldRefInput<$PrismaModel> | null;
    in?: $Enums.Diet[] | Prisma.ListEnumDietFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.Diet[] | Prisma.ListEnumDietFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumDietNullableFilter<$PrismaModel> | $Enums.Diet | null;
};
export type NestedEnumSmokingHabitNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.SmokingHabit | Prisma.EnumSmokingHabitFieldRefInput<$PrismaModel> | null;
    in?: $Enums.SmokingHabit[] | Prisma.ListEnumSmokingHabitFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.SmokingHabit[] | Prisma.ListEnumSmokingHabitFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumSmokingHabitNullableFilter<$PrismaModel> | $Enums.SmokingHabit | null;
};
export type NestedEnumDrinkingHabitNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.DrinkingHabit | Prisma.EnumDrinkingHabitFieldRefInput<$PrismaModel> | null;
    in?: $Enums.DrinkingHabit[] | Prisma.ListEnumDrinkingHabitFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.DrinkingHabit[] | Prisma.ListEnumDrinkingHabitFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumDrinkingHabitNullableFilter<$PrismaModel> | $Enums.DrinkingHabit | null;
};
export type NestedEnumProfileCreatedForNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ProfileCreatedFor | Prisma.EnumProfileCreatedForFieldRefInput<$PrismaModel> | null;
    in?: $Enums.ProfileCreatedFor[] | Prisma.ListEnumProfileCreatedForFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.ProfileCreatedFor[] | Prisma.ListEnumProfileCreatedForFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumProfileCreatedForNullableWithAggregatesFilter<$PrismaModel> | $Enums.ProfileCreatedFor | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumProfileCreatedForNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumProfileCreatedForNullableFilter<$PrismaModel>;
};
export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedStringNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedStringNullableFilter<$PrismaModel>;
};
export type NestedEnumGenderNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Gender | Prisma.EnumGenderFieldRefInput<$PrismaModel> | null;
    in?: $Enums.Gender[] | Prisma.ListEnumGenderFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.Gender[] | Prisma.ListEnumGenderFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumGenderNullableWithAggregatesFilter<$PrismaModel> | $Enums.Gender | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumGenderNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumGenderNullableFilter<$PrismaModel>;
};
export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel> | null;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedDateTimeNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedDateTimeNullableFilter<$PrismaModel>;
};
export type NestedEnumMaritalStatusNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.MaritalStatus | Prisma.EnumMaritalStatusFieldRefInput<$PrismaModel> | null;
    in?: $Enums.MaritalStatus[] | Prisma.ListEnumMaritalStatusFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.MaritalStatus[] | Prisma.ListEnumMaritalStatusFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumMaritalStatusNullableWithAggregatesFilter<$PrismaModel> | $Enums.MaritalStatus | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumMaritalStatusNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumMaritalStatusNullableFilter<$PrismaModel>;
};
export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel> | null;
    in?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel> | null;
    notIn?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel> | null;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _avg?: Prisma.NestedFloatNullableFilter<$PrismaModel>;
    _sum?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedIntNullableFilter<$PrismaModel>;
};
export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | Prisma.FloatFieldRefInput<$PrismaModel> | null;
    in?: number[] | Prisma.ListFloatFieldRefInput<$PrismaModel> | null;
    notIn?: number[] | Prisma.ListFloatFieldRefInput<$PrismaModel> | null;
    lt?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedFloatNullableFilter<$PrismaModel> | number | null;
};
export type NestedBoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | Prisma.BooleanFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedBoolNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedBoolNullableFilter<$PrismaModel>;
};
export type NestedEnumEmploymentTypeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EmploymentType | Prisma.EnumEmploymentTypeFieldRefInput<$PrismaModel> | null;
    in?: $Enums.EmploymentType[] | Prisma.ListEnumEmploymentTypeFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.EmploymentType[] | Prisma.ListEnumEmploymentTypeFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumEmploymentTypeNullableWithAggregatesFilter<$PrismaModel> | $Enums.EmploymentType | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumEmploymentTypeNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumEmploymentTypeNullableFilter<$PrismaModel>;
};
export type NestedEnumFamilyTypeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.FamilyType | Prisma.EnumFamilyTypeFieldRefInput<$PrismaModel> | null;
    in?: $Enums.FamilyType[] | Prisma.ListEnumFamilyTypeFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.FamilyType[] | Prisma.ListEnumFamilyTypeFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumFamilyTypeNullableWithAggregatesFilter<$PrismaModel> | $Enums.FamilyType | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumFamilyTypeNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumFamilyTypeNullableFilter<$PrismaModel>;
};
export type NestedEnumFamilyStatusNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.FamilyStatus | Prisma.EnumFamilyStatusFieldRefInput<$PrismaModel> | null;
    in?: $Enums.FamilyStatus[] | Prisma.ListEnumFamilyStatusFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.FamilyStatus[] | Prisma.ListEnumFamilyStatusFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumFamilyStatusNullableWithAggregatesFilter<$PrismaModel> | $Enums.FamilyStatus | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumFamilyStatusNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumFamilyStatusNullableFilter<$PrismaModel>;
};
export type NestedEnumFamilyValuesNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.FamilyValues | Prisma.EnumFamilyValuesFieldRefInput<$PrismaModel> | null;
    in?: $Enums.FamilyValues[] | Prisma.ListEnumFamilyValuesFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.FamilyValues[] | Prisma.ListEnumFamilyValuesFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumFamilyValuesNullableWithAggregatesFilter<$PrismaModel> | $Enums.FamilyValues | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumFamilyValuesNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumFamilyValuesNullableFilter<$PrismaModel>;
};
export type NestedEnumBodyTypeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.BodyType | Prisma.EnumBodyTypeFieldRefInput<$PrismaModel> | null;
    in?: $Enums.BodyType[] | Prisma.ListEnumBodyTypeFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.BodyType[] | Prisma.ListEnumBodyTypeFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumBodyTypeNullableWithAggregatesFilter<$PrismaModel> | $Enums.BodyType | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumBodyTypeNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumBodyTypeNullableFilter<$PrismaModel>;
};
export type NestedEnumComplexionNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Complexion | Prisma.EnumComplexionFieldRefInput<$PrismaModel> | null;
    in?: $Enums.Complexion[] | Prisma.ListEnumComplexionFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.Complexion[] | Prisma.ListEnumComplexionFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumComplexionNullableWithAggregatesFilter<$PrismaModel> | $Enums.Complexion | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumComplexionNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumComplexionNullableFilter<$PrismaModel>;
};
export type NestedEnumDietNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Diet | Prisma.EnumDietFieldRefInput<$PrismaModel> | null;
    in?: $Enums.Diet[] | Prisma.ListEnumDietFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.Diet[] | Prisma.ListEnumDietFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumDietNullableWithAggregatesFilter<$PrismaModel> | $Enums.Diet | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumDietNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumDietNullableFilter<$PrismaModel>;
};
export type NestedEnumSmokingHabitNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SmokingHabit | Prisma.EnumSmokingHabitFieldRefInput<$PrismaModel> | null;
    in?: $Enums.SmokingHabit[] | Prisma.ListEnumSmokingHabitFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.SmokingHabit[] | Prisma.ListEnumSmokingHabitFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumSmokingHabitNullableWithAggregatesFilter<$PrismaModel> | $Enums.SmokingHabit | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumSmokingHabitNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumSmokingHabitNullableFilter<$PrismaModel>;
};
export type NestedEnumDrinkingHabitNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DrinkingHabit | Prisma.EnumDrinkingHabitFieldRefInput<$PrismaModel> | null;
    in?: $Enums.DrinkingHabit[] | Prisma.ListEnumDrinkingHabitFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.DrinkingHabit[] | Prisma.ListEnumDrinkingHabitFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumDrinkingHabitNullableWithAggregatesFilter<$PrismaModel> | $Enums.DrinkingHabit | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumDrinkingHabitNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumDrinkingHabitNullableFilter<$PrismaModel>;
};
