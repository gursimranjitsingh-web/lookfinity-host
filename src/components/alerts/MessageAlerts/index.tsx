import React, { FC } from 'react'
import { Flex, message } from 'antd'
import { LFState, useAppSelector } from 'stores'
// import LookIcon from 'components/ui/LookIcon'

const CustomMessageAlerts: FC = () => {
  const key = 'customMessageAlert'
  const [messageApi, contextHolder] = message.useMessage()
  const { messageAlert } = useAppSelector((state: LFState) => state.alerts)

  if (messageAlert && Object.keys(messageAlert).length) {
    const { message: msg, type, time } = messageAlert
    messageApi.open({
      key,
      type,
      duration: time,
      content: (
        <Flex gap={8}>
          <div>{msg}</div>
          {/* if we want to persist the message, pass time as 0 & give close icon */}
          {/* TODO - When UI service will be ready  */}
          {/* {time === 0 && (
            <LookIcon
              icon="CloseOutlined"
              onClick={() => messageApi.destroy(key)}
            />
          )} */}
        </Flex>
      ),
    })
  } else {
    messageApi.destroy(key)
  }

  return contextHolder // No need to render anything in the component as the message is displayed by Ant Design's message component
}

export default React.memo(CustomMessageAlerts)
