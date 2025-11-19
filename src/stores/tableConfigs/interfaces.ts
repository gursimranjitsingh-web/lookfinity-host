import { LookTableColumnType } from 'types/components/LookTable.type'
import { TableSizeType } from 'utils/constants'

export interface ITableColumnsConfig {
  id: string
  columnSetName: string
  columns: LookTableColumnType[]
}

export interface ITableWiseSettings {
  tableId: string
  tableSize?: TableSizeType
  columnsSet: Array<ITableColumnsConfig>
  ogColumns?: LookTableColumnType[]
}

export interface ITableConfig {
  currentSelectedTable: string
  currentTableSettings: ITableWiseSettings
  tableWiseConfigs: Record<
    string,
    {
      columnSets: ITableColumnsConfig[]
      selectedColumnSet?: ITableColumnsConfig
      ogColumns?: LookTableColumnType[]
    }
  >
  globalTableSize: TableSizeType
  reportingTableSize: TableSizeType
  currentSelectedTableColumnSet: ITableColumnsConfig
}
