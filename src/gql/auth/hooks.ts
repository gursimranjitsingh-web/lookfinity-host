import { TAlertEnum, useAppDispatch } from 'stores'
import { pushMessageAlert } from 'stores/alert/services'
import { saveUserData, signout } from 'stores/auth'
import { CC_ME } from './queries'
// import { GET_NOMENCLATURE_LIST } from 'gql/settings'
// import { addNomenclatureSettings } from 'stores/nomenclature'
// import { CcUser } from '__generated__/graphql'
// import useOnlineStatus from 'hooks/useOnlineStatus'
// import { updateTimeZone } from 'stores/user'
// import { DEFAULT_TIMEZONE, GLOBAL_DATE_TIME_FORMAT } from 'utils/constants'
// import { getDateInTz } from 'components/GlobalDatePicker/helpers'
// import dayjs from 'dayjs'
// import { setInitialGlobalDatePickerValue } from 'stores/report'
// import useAppSearchParams from 'hooks/useAppSearchParams'
import { useCustomLazyQuery } from 'hooks/apolloClientHooks'
import { CcUser } from '__generated__/graphql'

export const useCcMe = () => {
  const dispatch = useAppDispatch()
  const [fetch, { loading }] = useCustomLazyQuery(CC_ME)
  // const [fetchNomenclature] = useCustomLazyQuery(GET_NOMENCLATURE_LIST)
  // const isInternetOn = useOnlineStatus()
  // const { end, start, tz } = useAppSearchParams()
  const fetcher = () => {
    fetch({
      onCompleted: (data) => {
        dispatch(saveUserData(data?.ccMe as CcUser))
        // fetchNomenclature({
        //   onCompleted: (nomenclatureObj) => {
        //     const nomenclature = nomenclatureObj.feNomenclatureList
        //     dispatch(addNomenclatureSettings(nomenclature as any))
        //   },
        // })
        // if (!data.ccMe.userSettings?.settingOptions?.timeZone!) {
        //   dispatch(updateTimeZone({ timeZone: DEFAULT_TIMEZONE }))
        // } else {
        //   const timezone =
        //     data.ccMe.userSettings?.settingOptions?.timeZone! ||
        //     DEFAULT_TIMEZONE
        //   const today = getDateInTz(dayjs(), timezone)
        //   const dateRange = [today.startOf('day'), today.endOf('day')]

        //   // Parse dates from URL in the correct timezone, matching DatePicker logic
        //   const startDate = start
        //     ? tz && tz.includes('UTC')
        //       ? dayjs.utc(start, GLOBAL_DATE_TIME_FORMAT)
        //       : dayjs.tz(start, GLOBAL_DATE_TIME_FORMAT, tz!)
        //     : dateRange[0]

        //   const endDate = end
        //     ? tz && tz.includes('UTC')
        //       ? dayjs.utc(end, GLOBAL_DATE_TIME_FORMAT)
        //       : dayjs.tz(end, GLOBAL_DATE_TIME_FORMAT, tz!)
        //     : dateRange[1]

        //   dispatch(
        //     setInitialGlobalDatePickerValue({
        //       dateRange: start ? [startDate, endDate] : dateRange,
        //       timezone: tz || timezone,
        //     }),
        //   )

        //   // dispatch(
        //   //   setInitialGlobalDatePickerValue({
        //   //     dateRange: start
        //   //       ? [
        //   //           getDateInTz(dayjs(start, GLOBAL_DATE_TIME_FORMAT), tz!),
        //   //           getDateInTz(dayjs(end, GLOBAL_DATE_TIME_FORMAT), tz!),
        //   //         ]
        //   //       : dateRange,
        //   //     timezone: tz || timezone,
        //   //   }),
        //   // );
        // }
      },
      onError: (error) => {
        if (true) {
          dispatch(signout())
        }
        dispatch(
          pushMessageAlert({ type: TAlertEnum.ERROR, message: error.message }),
        )
      },
    })
  }

  return { fetcher, loading }
}
