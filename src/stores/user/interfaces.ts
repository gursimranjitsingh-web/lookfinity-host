import { CcMeQuery, FeTrafficSourceName } from '__generated__/graphql'

type CcMember = NonNullable<CcMeQuery['ccMe']>
// type ExtendedUserSettings = NonNullable<CcMember["userSettings"]> & {
//   nomenclature?: NonNullable<NomenclatureListQuery["feNomenclatureList"]>;
// };

type ExtendedUserSettings = NonNullable<CcMember['userSettings']> & {
  nomenclature?: NonNullable<any['feNomenclatureList']>
}

type AssignedPlatform = {
  id?: string
  name?: string
  type?: FeTrafficSourceName
}

type MeDataType = CcMember & {
  userSettings: ExtendedUserSettings
  platforms?: AssignedPlatform[]
  userPermissions: Array<string> | undefined
}

type UserReducerType = {
  meDataLoading: boolean
  meData: MeDataType | null
  manualLogout: boolean
}

export type {
  UserReducerType,
  MeDataType,
  AssignedPlatform,
  CcMember,
  ExtendedUserSettings,
}
