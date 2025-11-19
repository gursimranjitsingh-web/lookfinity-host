import { TABLE_SIZES } from "utils/constants";
import { ITableConfig } from "./interfaces";

const initialState: ITableConfig = {
  globalTableSize: TABLE_SIZES.SMALL,
  reportingTableSize: TABLE_SIZES.SMALL,
  tableWiseConfigs: {},
  currentTableSettings: {
    columnsSet: [],
    tableId: "",
    ogColumns: [],
  },
  currentSelectedTableColumnSet: {
    id: "",
    columnSetName: "",
    columns: [],
  },
  currentSelectedTable: "",
};

export default initialState;
