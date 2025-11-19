import {
  FeTrafficSourceName,
  UrFilterGroup,
  UrGroupTypeEnum,
  UrOrderInput,
} from '__generated__/graphql'
import { ID } from 'graphql-ws'

type SelectedItemType = {
  key: string
  selected: Array<string> | { search: string; key: string }
}

type QueryFilterVariables = {
  pageNumber: number
  pageSize: number
  search: string | null
  filter: SelectedItemType[]
  onComplete?: () => void
  onError?: () => void
}

type OrderInput = {
  direction: 'ASC' | 'DESC'
  field: string
}

type QueryReportingVariables = QueryFilterVariables & {
  order?: UrOrderInput
  startDate?: string
  endDate?: string
  timezone?: string
  trafficSourceId?: ID
  ffCampaignId?: ID
  flowId?: ID
  funnelId?: ID
  group: UrGroupTypeEnum
  extraFilters?: UrFilterGroup[]
  columnFilter?: UrFilterGroup[]
  groupFilter?: UrFilterGroup[]
  nestLevel?: number
}

type LabelValuePlatforms = {
  label: FeTrafficSourceName
  value: FeTrafficSourceName
}

export type {
  QueryFilterVariables,
  QueryReportingVariables,
  LabelValuePlatforms,
  OrderInput,
}
