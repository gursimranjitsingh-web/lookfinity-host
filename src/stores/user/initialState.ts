import { UserReducerType } from "./interfaces";

const initialUserState: UserReducerType = {
  meDataLoading: true,
  meData: null,
  manualLogout: false,
};

export default initialUserState;
