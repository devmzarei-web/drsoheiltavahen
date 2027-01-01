import type { Field, GlobalConfig } from 'payload'

import { publicRead } from '../access/publicRead'

const colorField = (name: string, label: string, defaultValue: string): Field => ({
  name,
  label,
  type: 'text',
  defaultValue,
  admin: {
    description: 'کد رنگ HEX یا rgba، مثل #F8F5EE یا rgba(0,0,0,0.72)',
    components: {
      Field: '@/components/admin/ColorPickerField#ColorPickerField',
    },
  },
})

export const ThemeSettings: GlobalConfig = {
  slug: 'theme-settings',
  label: 'تنظیمات تم',
  access: {
    read: publicRead,
  },
  admin: {
    group: 'تنظیمات کلی',
    description:
      'تم کلی سایت شخصی دکتر سهیل تواهن. دو تم اصلی قابل انتخاب است: روشن گرم و تیره لوکس.',
  },
  fields: [
    {
      name: 'preset',
      label: 'تم فعال سایت',
      type: 'select',
      defaultValue: 'doctor-personal-light',
      options: [
        {
          label: 'روشن شخصی دکتر',
          value: 'doctor-personal-light',
        },
        {
          label: 'تیره شخصی دکتر',
          value: 'doctor-personal-dark',
        },
      ],
      admin: {
        description:
          'بعد از تغییر تم، رنگ‌های پایین را مطابق همین تم تنظیم کن یا از اسکریپت اعمال پالت استفاده کن.',
      },
    },
    {
      name: 'colors',
      label: 'رنگ‌های تم فعال',
      type: 'group',
      fields: [
        colorField('primary', 'رنگ اصلی', '#C5A880'),
        colorField('secondary', 'رنگ دوم', '#EADFC9'),
        colorField('accent', 'رنگ تاکید', '#C5A880'),
        colorField('background', 'رنگ پس‌زمینه کلی', '#FAF9F5'),
        colorField('surface', 'رنگ سطح / کارت', '#F3EDE0'),
        colorField('text', 'رنگ متن اصلی', '#1C1816'),
        colorField('mutedText', 'رنگ متن کم‌رنگ', '#6E6259'),
        colorField('headerText', 'رنگ متن هدر روی هیرو', '#FFFFFF'),
        colorField('button', 'رنگ دکمه‌ها', '#1C1816'),
        colorField('buttonText', 'رنگ متن دکمه‌ها', '#FAF9F5'),
        colorField('energy', 'رنگ انرژی / هایلایت', '#C5A880'),
        colorField('energySoft', 'رنگ انرژی ملایم', '#EADFC9'),
        colorField('glow', 'رنگ هاله نور', 'rgba(197,168,128,0.22)'),
      ],
    },
    {
      name: 'typography',
      label: 'تایپوگرافی',
      type: 'group',
      fields: [
        {
          name: 'bodyFont',
          label: 'فونت متن‌ها',
          type: 'select',
          defaultValue: 'iransansx',
          options: [
            { label: 'IRANSansX', value: 'iransansx' },
            { label: 'Yekan Bakh', value: 'yekanbakh' },
            { label: 'Vazirmatn', value: 'vazirmatn' },
          ],
        },
        {
          name: 'displayFont',
          label: 'فونت تیترها',
          type: 'select',
          defaultValue: 'yekanbakh',
          options: [
            { label: 'Yekan Bakh', value: 'yekanbakh' },
            { label: 'IRANSansX', value: 'iransansx' },
            { label: 'Vazirmatn', value: 'vazirmatn' },
          ],
        },
        {
          name: 'accentFont',
          label: 'فونت تاکیدی',
          type: 'select',
          defaultValue: 'yekanbakh',
          options: [
            { label: 'Yekan Bakh', value: 'yekanbakh' },
            { label: 'IRANSansX', value: 'iransansx' },
            { label: 'Vazirmatn', value: 'vazirmatn' },
            { label: 'BTitr', value: 'btitr' },
          ],
        },
      ],
    },
  ],
}
