import { FC, useEffect } from 'react'
import { Result } from 'antd'
import { useNavigate, useLocation } from 'react-router-dom'
// import LookButton from '../ui/LookButton'
import { ROUTE_PATH_REPORTS } from 'routes/constants/reports'

type Props = {}

const NotFound: FC<Props> = () => {
  const navigate = useNavigate()
  const location = useLocation()

  // const onClickingBackButton = () => {
  //   // going one step back in browser history on the click of back button
  //   navigate(-1)
  // }

  // TODO: TEMPORARY - Remove this useEffect by December 2025
  // This redirects old report paths to dashboard during migration period
  useEffect(() => {
    const { pathname } = location

    // List of allowed report paths that should not redirect
    const allowedReportPaths = [
      ROUTE_PATH_REPORTS.Amalfa,
      ROUTE_PATH_REPORTS.Arbitrage,
      ROUTE_PATH_REPORTS.Leadgen,
    ]

    // Check if it's a report path that should redirect to dashboard
    const shouldRedirect =
      pathname.includes(ROUTE_PATH_REPORTS.BASE) ||
      (pathname.includes('-reports') &&
        !allowedReportPaths.some((path) => pathname.includes(path)))

    if (shouldRedirect) {
      console.log('Navigating to reports dashboard')
      navigate('/dashboard')
    }
  }, [location, navigate])
  return (
    <Result
      status="404"
      title="404"
      subTitle="Sorry, the page you visited does not exist."
      // extra={<LookButton onClick={onClickingBackButton}>Back</LookButton>}
    />
  )
}

export default NotFound
