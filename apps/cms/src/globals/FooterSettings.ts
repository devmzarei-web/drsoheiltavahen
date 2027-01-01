import type { Field, GlobalConfig } from 'payload'
import { publicRead } from '../access/publicRead'

const colorField = (name: string, label: string, defaultValue: string): Field => ({
  name,
  label,
  type: 'text',
  defaultValue,
  admin: {
    description: 'کد رنگ HEX یا rgba، مثل #11100E یا rgba(255,255,255,0.72)',
    components: {
      Field: '@/components/admin/ColorPickerField#ColorPickerField',
    },
  },
})

export const FooterSettings: GlobalConfig = {
  slug: 'footer-settings',
  label: 'تنظیمات فوتر',
  access: {
    read: publicRead,
  },
  admin: {
    group: 'تنظیمات سایت',
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'محتوا',
          fields: [
            {
              name: 'description',
              label: 'توضیح کوتاه فوتر',
              type: 'textarea',
              defaultValue:
                'وب‌سایت شخصی دکتر سهیل تواهن در آبادان؛ معرفی درمان‌های تخصصی، درمان‌های زیبایی، درمان‌های عمومی و مسیر رزرو نوبت.',
            },
            {
              name: 'showSocialLinks',
              label: 'نمایش شبکه‌های اجتماعی',
              type: 'checkbox',
              defaultValue: true,
            },
            {
              name: 'showWorkingHours',
              label: 'نمایش ساعات کاری',
              type: 'checkbox',
              defaultValue: true,
            },
            {
              name: 'quickLinks',
              label: 'لینک‌های سریع',
              type: 'array',
              labels: {
                singular: 'لینک',
                plural: 'لینک‌ها',
              },
              fields: [
                {
                  name: 'label',
                  label: 'عنوان',
                  type: 'text',
                  required: true,
                },
                {
                  name: 'url',
                  label: 'لینک',
                  type: 'text',
                  required: true,
                },
              ],
            },
            {
              name: 'legalText',
              label: 'متن کپی‌رایت',
              type: 'text',
              defaultValue: 'تمام حقوق این وب‌سایت متعلق به دکتر سهیل تواهن است.',
            },
          ],
        },
        {
          label: 'ظاهر و رنگ‌ها',
          fields: [
            colorField('backgroundColor', 'رنگ پس‌زمینه فوتر', '#11100E'),
            colorField('surfaceColor', 'رنگ کارت / باکس‌ها', 'rgba(255,255,255,0.06)'),
            colorField('textColor', 'رنگ متن اصلی', '#F9F5ED'),
            colorField('mutedTextColor', 'رنگ متن توضیحی', 'rgba(249,245,237,0.68)'),
            colorField('headingColor', 'رنگ تیترها', '#FFFFFF'),
            colorField('linkColor', 'رنگ لینک‌ها', 'rgba(249,245,237,0.76)'),
            colorField('linkHoverColor', 'رنگ لینک در هاور', '#FFFFFF'),
            colorField('accentColor', 'رنگ تاکید / آیکون‌ها', '#D8B47C'),
            colorField('borderColor', 'رنگ خط‌ها و حاشیه‌ها', 'rgba(255,255,255,0.12)'),
            colorField('logoBoxBackgroundColor', 'رنگ باکس لوگو', 'rgba(255,255,255,0.08)'),
            colorField('bottomTextColor', 'رنگ متن پایین فوتر', 'rgba(249,245,237,0.46)'),
          ],
        },
      ],
    },
  ],
}