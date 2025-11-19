import { FC } from 'react'
import { message } from 'antd'
import useOnlineStatus from 'hooks/useOnlineStatus'

type Props = {}

const InternetChecker: FC<Props> = () => {
  const [messageApi, contextHolder] = message.useMessage()
  const isInternetOn = useOnlineStatus()
  const key = 'internetChecker'

  if (!isInternetOn) {
    messageApi.open({
      key,
      type: 'warning',
      content: 'No Internet!',
      duration: 10,
    })
  } else {
    messageApi.destroy(key)
  }

  return contextHolder
}

export default InternetChecker
