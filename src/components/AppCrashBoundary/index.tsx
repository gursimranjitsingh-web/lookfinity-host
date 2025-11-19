import { Result } from 'antd'
import * as Sentry from '@sentry/react'
// import LookButton from "../ui/LookButton";

const AppCrashBoundary = () => {
  // TODO - Ui Microservices
  // const onReloadClickHandler = () => {
  //   window.location.reload();
  // };

  return (
    <Sentry.ErrorBoundary
      fallback={
        <Result
          status="500"
          title="Something Broke!"
          subTitle="Sorry, we are looking into the matter."
          // extra={
          //   <LookButton label="Try to reload" onClick={onReloadClickHandler} />
          // }
        />
      }
    />
  )
}

export default AppCrashBoundary
