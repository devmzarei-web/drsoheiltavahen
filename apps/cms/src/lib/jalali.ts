import dayjs from 'dayjs'
import jalaliday from 'jalaliday'

dayjs.extend(jalaliday)

export const toJalaliDate = (value?: string | Date | null) => {
  if (!value) return ''

  return dayjs(value).calendar('jalali').locale('fa').format('YYYY/MM/DD')
}

export const toJalaliDateTime = (value?: string | Date | null) => {
  if (!value) return ''

  return dayjs(value).calendar('jalali').locale('fa').format('dddd YYYY/MM/DD - HH:mm')
}
