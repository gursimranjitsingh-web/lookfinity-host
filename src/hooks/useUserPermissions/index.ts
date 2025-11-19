import { LFState, useAppSelector } from "stores";

const useUserPermissions = (permissions?: Array<string>) => {
  const userPermissions = useAppSelector(
    (state: LFState) => state.auth.userData?.role?.permissions,
  );

  const permissionCheckFn = (routePermissions: Array<string>) =>
    routePermissions?.some((permission) =>
      userPermissions?.find((item) =>
        item?.name === permission ? true : false,
      ),
    );

  return {
    isAllowed: permissions ? permissionCheckFn(permissions) : false,
    permissionCheckFn,
  };
};

export default useUserPermissions;
