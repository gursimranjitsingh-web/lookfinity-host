import { ColumnType } from 'antd/es/table'
import { FORMATTED_COLUMN } from 'utils/constants'

interface ExtraTableColumnProps<RecordType> extends ColumnType<RecordType> {
  columnOrder?: number
  disabled?: boolean
  numberFilter?: Omit<ColumnFilterProps, 'close'> | undefined
  formatColumn?: keyof typeof FORMATTED_COLUMN
  inSummary?: boolean
  label?: string // to implement the search on table columnSetting
  isPinned?: boolean
  noFilter?: boolean
  titleKey?: string // When we use title with TitleWithTooltip component (any Node component)
}

enum FILTER_OPERATORS {
  Eq = 'eq',
  Gt = 'gt',
  Gte = 'gte',
  Ilike = 'ilike',
  In = 'in',
  Like = 'like',
  Lt = 'lt',
  Lte = 'lte',
  NotEq = 'notEq',
  NotIn = 'notIn',
  NotLike = 'notLike',
  CustomRange = 'customRange',
  Tag = 'TAG',
}

type IFilterValue = {
  key?: string
  label?: string
  value?: string | number | string[]
  min?: number
  max?: number
  operator?: FILTER_OPERATORS
  type?: any
  include?: string[]
  exclude?: string[]
  selected?: string[]
  tagOperatorType?: string
}

type ColumnFilterProps = {
  // withParams?: boolean;
  filterKey: string
  initialOperator?: IFilterValue['operator']
  initialValue?: IFilterValue['value']
  label: string
  min?: number
  max?: number
  onApply: (value: IFilterValue) => void
  onReset: (key: string) => void
  onResetColumn?: (key: string) => void
  close: () => void
}

export type LookTableColumnType<T = any> = ExtraTableColumnProps<T>
