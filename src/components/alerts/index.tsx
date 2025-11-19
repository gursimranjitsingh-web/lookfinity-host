import { FC } from 'react'
import { Alert, AlertProps, Flex } from 'antd'
import { LFState, useAppSelector } from 'stores'

export const CustomAlertMessage: FC<AlertProps> = (props) => {
  const { message, type } = props

  return (
    <Alert type={type} message={message} showIcon className="w-100 mb-10" />
  )
}

const CustomAlert: FC = () => {
  const { alerts } = useAppSelector((state: LFState) => state.alerts)

  return (
    <Flex>
      {alerts && Object.keys(alerts).length > 0 ? (
        <CustomAlertMessage
          key={alerts.type}
          message={alerts.message}
          type={alerts.type as 'error' | 'warning' | 'success'}
        />
      ) : null}
    </Flex>
  )
}

export default CustomAlert
