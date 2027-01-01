import type { GlobalConfig } from 'payload'

import { publicRead } from '../access/publicRead'

export const HeaderSettings: GlobalConfig = {
  slug: 'header-settings',
  label: 'تنظیمات هدر',
  access: {
    read: publicRead,
  },
  admin: {
    group: 'تنظیمات کلی',
    description: 'ناوبری و دکمه‌های هدر سایت شخصی دکتر.',
  },
  fields: [
    {
      name: 'mode',
      label: 'حالت هدر',
      type: 'select',
      defaultValue: 'transparent',
      options: [
        {
          label: 'شفاف روی هیرو',
          value: 'transparent',
        },
        {
          label: 'روشن',
          value: 'light',
        },
        {
          label: 'تیره',
          value: 'dark',
        },
      ],
    },
    {
      name: 'layout',
      label: 'چیدمان هدر',
      type: 'select',
      defaultValue: 'brand-nav-right-actions-left',
      options: [
        {
          label: 'برند و منو راست، تماس و رزرو چپ',
          value: 'brand-nav-right-actions-left',
        },
      ],
    },
    {
      name: 'maxWidth',
      label: 'حداکثر عرض هدر',
      type: 'select',
      defaultValue: 'wide',
      options: [
        {
          label: 'عریض',
          value: 'wide',
        },
        {
          label: 'تمام عرض',
          value: 'full',
        },
      ],
    },
    {
      name: 'showBrandText',
      label: 'نمایش نام دکتر کنار لوگو',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'brandSubtitle',
      label: 'زیرنویس برند',
      type: 'text',
      defaultValue: 'Dr.Soheil Tavahen',
    },
    {
      name: 'showPhone',
      label: 'نمایش شماره تماس',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'showSocialLinks',
      label: 'نمایش شبکه‌های اجتماعی',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'showAppointmentButton',
      label: 'نمایش دکمه رزرو',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'appointmentButtonLabel',
      label: 'متن دکمه رزرو',
      type: 'text',
      defaultValue: 'رزرو نوبت',
    },
    {
      name: 'appointmentButtonUrl',
      label: 'لینک دکمه رزرو',
      type: 'text',
      defaultValue: '/appointment',
    },
    {
      name: 'navigation',
      label: 'منوی اصلی',
      type: 'array',
      defaultValue: [
        {
          label: 'خانه',
          url: '/',
          childrenSource: 'manual',
        },
        {
          label: 'بازسازی کامل دهان',
          url: '/#full-mouth-reconstruction',
          childrenSource: 'manual',
        },
        {
          label: 'درمان‌های تخصصی',
          url: '/#specialty-treatments',
          childrenSource: 'manual',
        },
        {
          label: 'درمان‌های عمومی',
          url: '/#general-treatments',
          childrenSource: 'manual',
        },
        {
          label: 'لبخندهای شما',
          url: '/gallery',
          childrenSource: 'manual',
        },
        {
          label: 'تجربه دیگران',
          url: '/#patient-testimonials',
          childrenSource: 'manual',
        },
        {
          label: 'سوالات پرتکرار',
          url: '/faqs',
          childrenSource: 'manual',
        },
      ],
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
        {
          name: 'childrenSource',
          label: 'منبع زیرمنو',
          type: 'select',
          defaultValue: 'manual',
          options: [
            {
              label: 'دستی',
              value: 'manual',
            },
            {
              label: 'ناوبری سایت',
              value: 'services',
            },
          ],
        },
        {
          name: 'children',
          label: 'زیرمنوهای دستی',
          type: 'array',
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
      ],
    },
  ],
}
