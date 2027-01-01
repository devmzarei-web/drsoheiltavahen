import type { GlobalConfig } from 'payload'

import { publicRead } from '../access/publicRead'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'تنظیمات سایت',
  admin: {
    group: 'تنظیمات کلی',
    description: 'اطلاعات اصلی برند شخصی دکتر، لوگو، تماس، آدرس و ساعات کاری.',
  },
  access: {
    read: publicRead,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'برند',
          fields: [
            {
              name: 'brand',
              label: 'برند',
              type: 'group',
              fields: [
                {
                  name: 'clinicName',
                  label: 'نام نمایشی اصلی',
                  type: 'text',
                  defaultValue: 'دکتر سهیل تواهن',
                  required: true,
                },
                {
                  name: 'englishName',
                  label: 'نام انگلیسی',
                  type: 'text',
                  defaultValue: 'Dr.Soheil Tavahen',
                },
                {
                  name: 'professionalTitle',
                  label: 'عنوان حرفه‌ای',
                  type: 'text',
                  defaultValue: 'دندانپزشک زیبایی و بازسازی لبخند',
                },
                {
                  name: 'logo',
                  label: 'لوگو',
                  type: 'upload',
                  relationTo: 'media',
                  admin: {
                    description: 'لوگوی اصلی سایت، معمولاً برای هدر و فوتر.',
                  },
                },
                {
                  name: 'darkLogo',
                  label: 'لوگو برای پس‌زمینه روشن',
                  type: 'upload',
                  relationTo: 'media',
                  admin: {
                    description: 'اگر برای پس‌زمینه روشن لوگوی متفاوت داری، اینجا انتخاب کن.',
                  },
                },
                {
                  name: 'favicon',
                  label: 'فاوآیکون',
                  type: 'upload',
                  relationTo: 'media',
                },
              ],
            },
          ],
        },
        {
          label: 'تماس',
          fields: [
            {
              name: 'contact',
              label: 'اطلاعات تماس',
              type: 'group',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'phone',
                      label: 'شماره تماس',
                      type: 'text',
                      admin: {
                        width: '50%',
                      },
                    },
                    {
                      name: 'emergencyPhone',
                      label: 'شماره دوم / ضروری',
                      type: 'text',
                      admin: {
                        width: '50%',
                      },
                    },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'whatsapp',
                      label: 'واتساپ',
                      type: 'text',
                      admin: {
                        width: '50%',
                      },
                    },
                    {
                      name: 'email',
                      label: 'ایمیل',
                      type: 'email',
                      admin: {
                        width: '50%',
                      },
                    },
                  ],
                },
                {
                  name: 'address',
                  label: 'آدرس مطب / کلینیک',
                  type: 'textarea',
                  admin: {
                    rows: 4,
                  },
                },
                {
                  name: 'mapLink',
                  label: 'لینک نقشه',
                  type: 'text',
                  admin: {
                    description: 'لینک Google Maps، نشان، بلد یا هر نقشه‌ای که می‌خواهی.',
                  },
                },
                {
                  name: 'workingHours',
                  label: 'ساعات کاری',
                  type: 'textarea',
                  admin: {
                    rows: 4,
                    description: 'مثلاً شنبه تا پنجشنبه، ۹ تا ۱۳ و ۱۷ تا ۲۱',
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
