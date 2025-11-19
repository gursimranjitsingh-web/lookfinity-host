// import UnAuthorized from "components/UnAuthorized";
import { ReactNode } from 'react'
import useUserPermissions from 'hooks/useUserPermissions'

type Props = {
  routePermissions: Array<string>
  element: ReactNode
}

const PermissionGuard = ({ routePermissions, element }: Props) => {
  const { isAllowed } = useUserPermissions(routePermissions)

  //TODO: true is temporary
  if (isAllowed) {
    return <div>{element}</div>
  }

  // TODO: Gursimranjit Handle unauthorized access properly
  return <>Token nhi hai tumhare pass</>

  // return <UnAuthorized />
}

export default PermissionGuard
