import type { Access, CollectionConfig } from 'payload'

import {
  syncAppointmentSlotStatus,
  validateAppointmentSlot,
} from '../hooks/syncAppointmentSlotStatus'

const anyoneCanCreate: Access = () => true

const adminOnly: Access = ({ req }) => {
  return Boolean(req.user)
}

export const AppointmentRequests: CollectionConfig = {
  slug: 'appointment-requests',
  labels: {
    singular: 'درخواست نوبت و مشاوره',
    plural: 'درخواست‌های نوبت و مشاوره',
  },
  admin: {
    useAsTitle: 'fullName',
    defaultColumns: ['fullName', 'phone', 'requestType', 'service', 'slot', 'status', 'createdAt'],
    group: 'نوبت‌دهی',
    description:
      'درخواست‌های ثبت‌شده توسط مراجعه‌کنندگان؛ شامل رزرو نوبت، مشاوره درمان و بررسی بازسازی کامل دهان.',
  },
  access: {
    create: anyoneCanCreate,
    read: adminOnly,
    update: adminOnly,
    delete: adminOnly,
  },
  hooks: {
    beforeChange: [validateAppointmentSlot],
    afterChange: [syncAppointmentSlotStatus],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'اطلاعات مراجعه‌کننده',
          fields: [
            {
              name: 'requestType',
              label: 'نوع درخواست',
              type: 'select',
              required: true,
              defaultValue: 'appointment',
              options: [
                {
                  label: 'رزرو نوبت',
                  value: 'appointment',
                },
                {
                  label: 'مشاوره درمان',
                  value: 'treatment-consultation',
                },
                {
                  label: 'بررسی بازسازی کامل دهان',
                  value: 'full-mouth-review',
                },
              ],
              admin: {
                description:
                  'مشخص می‌کند درخواست برای رزرو زمان مراجعه است یا برای مشاوره و بررسی اولیه.',
              },
            },
            {
              name: 'fullName',
              label: 'نام و نام خانوادگی',
              type: 'text',
              required: true,
              admin: {
                placeholder: 'مثلاً محمد احمدی',
              },
            },
            {
              name: 'phone',
              label: 'شماره موبایل',
              type: 'text',
              required: true,
              admin: {
                placeholder: 'مثلاً 09123456789',
                description: 'شماره‌ای که برای هماهنگی با مراجعه‌کننده تماس گرفته می‌شود.',
              },
            },
            {
              name: 'message',
              label: 'توضیحات مراجعه‌کننده',
              type: 'textarea',
              admin: {
                rows: 5,
                placeholder: 'توضیحاتی که مراجعه‌کننده هنگام ثبت درخواست نوشته است.',
              },
            },
          ],
        },
        {
          label: 'درمان و زمان',
          fields: [
            {
              name: 'service',
              label: 'درمان موردنظر',
              type: 'relationship',
              relationTo: 'services',
              required: true,
              admin: {
                description: 'درمانی که مراجعه‌کننده انتخاب کرده است.',
              },
            },
            {
              name: 'slot',
              label: 'زمان انتخاب‌شده',
              type: 'relationship',
              relationTo: 'appointment-slots',
              required: false,
              admin: {
                description:
                  'برای رزرو نوبت استفاده می‌شود. در درخواست‌های مشاوره یا بررسی اولیه می‌تواند خالی باشد.',
              },
            },
          ],
        },
        {
          label: 'وضعیت پیگیری',
          fields: [
            {
              name: 'status',
              label: 'وضعیت درخواست',
              type: 'select',
              defaultValue: 'pending',
              required: true,
              options: [
                {
                  label: 'جدید',
                  value: 'new',
                },
                {
                  label: 'در انتظار بررسی',
                  value: 'pending',
                },
                {
                  label: 'تایید شده',
                  value: 'approved',
                },
                {
                  label: 'رد شده',
                  value: 'rejected',
                },
                {
                  label: 'تماس گرفته شد',
                  value: 'contacted',
                },
                {
                  label: 'لغو شده',
                  value: 'cancelled',
                },
              ],
              admin: {
                description: 'ادمین بعد از تماس یا بررسی درخواست، وضعیت را از اینجا تغییر می‌دهد.',
              },
            },
            {
              name: 'isManuallyBlocked',
              label: 'بستن دستی زمان انتخاب‌شده',
              type: 'checkbox',
              defaultValue: false,
              admin: {
                description:
                  'فقط وقتی درخواست زمان مشخص دارد استفاده شود. اگر فعال باشد، آن زمان برای مراجعه‌کننده قابل انتخاب نیست.',
              },
            },
            {
              name: 'adminNote',
              label: 'یادداشت ادمین',
              type: 'textarea',
              admin: {
                rows: 5,
                placeholder: 'یادداشت داخلی درباره این درخواست...',
              },
            },
          ],
        },
      ],
    },
  ],
}
