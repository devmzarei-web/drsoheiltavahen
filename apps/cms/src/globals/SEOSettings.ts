import type { GlobalConfig } from 'payload'
import { publicRead } from '../access/publicRead'

export const SEOSettings: GlobalConfig = {
  slug: 'seo-settings',
  label: 'تنظیمات سئو',
  access: {
    read: publicRead,
  },
  fields: [
    {
      name: 'siteName',
      label: 'نام سایت',
      type: 'text',
      defaultValue: 'کلینیک دندانپزشکی دکتر تواهن',
    },
    {
      name: 'defaultTitle',
      label: 'عنوان پیش‌فرض',
      type: 'text',
      defaultValue: 'کلینیک دندانپزشکی دکتر تواهن در آبادان',
    },
    {
      name: 'defaultDescription',
      label: 'توضیح پیش‌فرض',
      type: 'textarea',
    },
    {
      name: 'defaultImage',
      label: 'تصویر پیش‌فرض Open Graph',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'canonicalBaseUrl',
      label: 'دامنه اصلی',
      type: 'text',
      admin: {
        description: 'مثلاً https://drsoheiltavahen.ir',
      },
    },
  ],
}
