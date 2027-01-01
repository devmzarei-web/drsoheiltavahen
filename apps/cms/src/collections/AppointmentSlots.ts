import type { Access, CollectionConfig } from 'payload'

import { availableSlotsOrAdmin } from '../access/publicRead'
import { toJalaliDateTime } from '../lib/jalali'

const adminOnly: Access = ({ req }) => {
  return Boolean(req.user)
}

export const AppointmentSlots: CollectionConfig = {
  slug: 'appointment-slots',
  labels: {
    singular: 'زمان نوبت',
    plural: 'زمان‌های نوبت',
  },
  admin: {
    useAsTitle: 'jalaliDisplay',
    defaultColumns: ['jalaliDisplay', 'service', 'status', 'capacity', 'reservedCount'],
    group: 'نوبت‌دهی',
    description:
      'زمان‌هایی که ادمین برای رزرو نوبت تعریف می‌کند. بیمار فقط زمان‌های قابل انتخاب را می‌بیند.',
  },
  access: {
    read: availableSlotsOrAdmin,
    create: adminOnly,
    update: adminOnly,
    delete: adminOnly,
  },
  hooks: {
    beforeChange: [
      ({ data }) => {
        if (data.dateTime) {
          data.jalaliDisplay = toJalaliDateTime(data.dateTime)
        }

        return data
      },
    ],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'زمان و خدمت',
          fields: [
            {
              name: 'dateTime',
              label: 'تاریخ و ساعت',
              type: 'date',
              required: true,
              admin: {
                date: {
                  pickerAppearance: 'dayAndTime',
                  displayFormat: 'yyyy/MM/dd HH:mm',
                },
                description:
                  'در دیتابیس به‌صورت میلادی ذخیره می‌شود. فیلد نمایش شمسی به‌صورت خودکار ساخته می‌شود.',
              },
            },
            {
              name: 'jalaliDisplay',
              label: 'نمایش شمسی',
              type: 'text',
              admin: {
                readOnly: true,
                description: 'این مقدار خودکار ساخته می‌شود و برای نمایش بهتر در CMS است.',
              },
            },
            {
              name: 'service',
              label: 'خدمت مرتبط',
              type: 'relationship',
              relationTo: 'services',
              admin: {
                description:
                  'اگر خالی باشد، این زمان برای همه درمان‌ها قابل استفاده است. اگر انتخاب شود، فقط برای همان درمان نمایش داده می‌شود.',
              },
            },
          ],
        },
        {
          label: 'ظرفیت و وضعیت',
          fields: [
            {
              name: 'status',
              label: 'وضعیت',
              type: 'select',
              required: true,
              defaultValue: 'available',
              options: [
                {
                  label: 'قابل انتخاب',
                  value: 'available',
                },
                {
                  label: 'در انتظار تایید',
                  value: 'pending',
                },
                {
                  label: 'رزرو شده',
                  value: 'reserved',
                },
                {
                  label: 'بسته شده توسط ادمین',
                  value: 'blocked',
                },
              ],
              admin: {
                description:
                  'برای نمایش به بیمار باید روی «قابل انتخاب» باشد. بعد از ثبت درخواست، وضعیت توسط سیستم یا ادمین تغییر می‌کند.',
              },
            },
            {
              name: 'capacity',
              label: 'ظرفیت',
              type: 'number',
              defaultValue: 1,
              min: 1,
              admin: {
                description: 'تعداد درخواست قابل قبول برای این زمان. معمولاً 1 است.',
              },
            },
            {
              name: 'reservedCount',
              label: 'تعداد رزرو شده',
              type: 'number',
              defaultValue: 0,
              min: 0,
              admin: {
                readOnly: true,
                description: 'این عدد با ثبت درخواست‌ها توسط سیستم به‌روزرسانی می‌شود.',
              },
            },
          ],
        },
        {
          label: 'یادداشت داخلی',
          fields: [
            {
              name: 'adminNote',
              label: 'یادداشت ادمین',
              type: 'textarea',
              admin: {
                rows: 5,
                placeholder: 'مثلاً این زمان فقط برای بیماران خاص یا درمان خاص باشد...',
              },
            },
          ],
        },
      ],
    },
  ],
}
