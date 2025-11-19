import { CcTimeZone } from '__generated__/graphql'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import { GLOBAL_DATE_FORMAT, GLOBAL_DATE_TIME_FORMAT } from 'utils/constants'

dayjs.extend(relativeTime)

export type DateParam = Parameters<typeof dayjs>[0]

export const formatRelativeTime = (date: DateParam) => dayjs().to(dayjs(date))

export const formatDateTime = (date: dayjs.Dayjs | null | undefined) => {
  if (!date) return ''
  return date.format(GLOBAL_DATE_TIME_FORMAT)
}

export const formatDate = (date: dayjs.Dayjs | null | undefined) => {
  if (!date) return ''
  return date.format(GLOBAL_DATE_FORMAT)
}

export type TimezoneObject = CcTimeZone

export const formatTimezone = (timezoneObj: TimezoneObject) =>
  `(GMT${timezoneObj?.offset!}) ${timezoneObj?.timezone}`

export const getTimezoneFromFormatted = (formattedTimezone: string) =>
  formattedTimezone?.slice(-3)

export const dateFormatter = (
  date: string | null | undefined,
  dateFormat: string,
) => {
  const dayJsDate = dayjs(date)
  const formattedDate = dayJsDate?.format(dateFormat)
  return formattedDate
}
