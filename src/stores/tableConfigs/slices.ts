import { PayloadAction, createSlice } from '@reduxjs/toolkit'
import { TableSizeType } from 'utils/constants'
import initialState from './state'
import {
  ITableColumnsConfig,
  ITableConfig,
  ITableWiseSettings,
} from './interfaces'
import { LookTableColumnType } from 'types/components/LookTable.type'

const tableSettingsSlice = createSlice({
  name: 'tableConfig',
  initialState,
  reducers: {
    setTableSpecificConfig: (
      state: ITableConfig,
      action: PayloadAction<string>,
    ) => ({
      ...state,
      currentSelectedTable: action.payload,
    }),
    setCurrentTableSetting: (
      state,
      action: PayloadAction<ITableWiseSettings>,
    ) => ({ ...state, currentTableSettings: action.payload }),
    setCurrentSelectedTableColumnSet: (
      state: ITableConfig,
      action: PayloadAction<ITableColumnsConfig>,
    ) => ({
      ...state,
      currentSelectedTableColumnSet: action.payload,
    }),
    setGlobalTableSize: (
      state: ITableConfig,
      action: PayloadAction<TableSizeType>,
    ) => ({ ...state, globalTableSize: action.payload }),
    setReportingTableSize: (
      state: ITableConfig,
      action: PayloadAction<TableSizeType>,
    ) => ({ ...state, reportingTableSize: action.payload }),
    setTablesConfig: (state, action) => ({
      ...state,
      tableWiseConfigs: action?.payload,
    }),
    addNewColumnSet: (
      state: ITableConfig,
      action: PayloadAction<{
        columnSet: ITableColumnsConfig
        tableName: string
        setAsSelected?: boolean
      }>,
    ) => {
      const { columnSet, tableName, setAsSelected = false } = action.payload

      const tableData = state.tableWiseConfigs[tableName] || {}

      const tableWiseConfigs = {
        ...state.tableWiseConfigs,
        [tableName]: {
          ...tableData,
          columnSets: [...(tableData.columnSets || []), columnSet],
          selectedColumnSet: setAsSelected
            ? columnSet
            : tableData.selectedColumnSet,
        },
      }
      return {
        ...state,
        currentTableSettings: {
          ...state.currentTableSettings,
          columnsSet: [
            ...state.currentTableSettings.columnsSet,
            action.payload?.columnSet,
          ],
        },
        tableWiseConfigs,
      }
    },
    setOgColumns: (
      state,
      action: PayloadAction<{
        ogColumns: LookTableColumnType[]
        tableName: string
      }>,
    ) => ({
      ...state,
      currentTableSettings: {
        ...state?.currentTableSettings,
        ogColumns: action?.payload?.ogColumns,
        tableId: action?.payload?.tableName,
      },
      tableWiseConfigs: {
        ...state.tableWiseConfigs,
        [action?.payload?.tableName]: {
          ...state.tableWiseConfigs[action?.payload?.tableName],
          ogColumns: action?.payload?.ogColumns,
        },
      },
    }),
    deleteColumnSet: (
      state: ITableConfig,
      action: PayloadAction<{
        tableName: string
        updatedSets: ITableColumnsConfig[]
      }>,
    ) => ({
      ...state,
      currentTableSettings: {
        ...state.currentTableSettings,
        columnsSet: action?.payload?.updatedSets,
      },
      tableWiseConfigs: {
        ...state.tableWiseConfigs,
        [action?.payload?.tableName]: {
          columnSets: action?.payload?.updatedSets,
          selectedColumnSet: { id: '', columnSetName: '', columns: [] },
        },
      },
    }),
    updateColumnSet: (
      state: ITableConfig,
      action: PayloadAction<{
        tableName: string
        updatedSet: ITableColumnsConfig
        currentSelectedTableColumnSet: ITableColumnsConfig
        newUpdatedSets: ITableColumnsConfig[]
      }>,
    ) => ({
      ...state,
      currentTableSettings: {
        ...state.currentTableSettings,
        columnsSet: action?.payload?.newUpdatedSets,
      },
      tableWiseConfigs: {
        ...state.tableWiseConfigs,
        [action?.payload?.tableName]: {
          ...state.tableWiseConfigs[action.payload.tableName],
          columnSets: action?.payload?.newUpdatedSets,
          selectedColumnSet: action?.payload?.currentSelectedTableColumnSet,
        },
      },
      currentSelectedTableColumnSet: action?.payload?.updatedSet,
    }),
    addNewTableConfig: (
      state,
      action: PayloadAction<{
        tableName: string
        columnSets: ITableColumnsConfig[]
        selectedColumnSet?: ITableColumnsConfig
        ogColumns?: LookTableColumnType[]
      }>,
    ) => ({
      ...state,
      tableWiseConfigs: {
        ...state.tableWiseConfigs,
        [action?.payload?.tableName]: {
          ...state.tableWiseConfigs[action?.payload?.tableName],
          columnSets: action?.payload?.columnSets,
          selectedColumnSet: action?.payload?.selectedColumnSet,
          ogColumns: action?.payload?.ogColumns,
        },
      },
    }),
    resetTableConfig: () => initialState,
  },
})

export const {
  setTableSpecificConfig,
  setCurrentSelectedTableColumnSet,
  setGlobalTableSize,
  setReportingTableSize,
  addNewColumnSet,
  deleteColumnSet,
  updateColumnSet,
  setCurrentTableSetting,
  addNewTableConfig,
  setOgColumns,
  setTablesConfig,
  resetTableConfig,
} = tableSettingsSlice.actions

export default tableSettingsSlice.reducer
