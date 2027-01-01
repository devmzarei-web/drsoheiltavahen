import type { CollectionConfig } from 'payload'
import { publicRead } from '../access/publicRead'

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: {
    singular: 'صفحه',
    plural: 'صفحات',
  },
  access: {
    read: publicRead,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'template', 'status', 'updatedAt'],
    group: 'محتوای سایت',
    description: 'صفحات عمومی سایت. محتوای هر صفحه از همین بخش کنترل می‌شود.',
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'اطلاعات اصلی',
          fields: [
            {
              name: 'title',
              label: 'عنوان صفحه',
              type: 'text',
              required: true,
            },
            {
              name: 'slug',
              label: 'آدرس صفحه',
              type: 'text',
              required: true,
              unique: true,
              admin: {
                description: 'مثال: about-doctor',
              },
            },
            {
              name: 'template',
              label: 'قالب صفحه',
              type: 'select',
              required: true,
              defaultValue: 'standard',
              options: [
                {
                  label: 'صفحه استاندارد',
                  value: 'standard',
                },
                {
                  label: 'معرفی دکتر',
                  value: 'about-doctor',
                },
                {
                  label: 'معرفی',
                  value: 'clinic',
                },
                {
                  label: 'فهرست درمان‌ها',
                  value: 'services',
                },
                {
                  label: 'نمونه‌کارها',
                  value: 'gallery',
                },
                {
                  label: 'رزرو نوبت',
                  value: 'appointment',
                },
                {
                  label: 'تماس',
                  value: 'contact',
                },
                {
                  label: 'سوالات پرتکرار',
                  value: 'faqs',
                },
              ],
            },
            {
              name: 'status',
              label: 'وضعیت انتشار',
              type: 'select',
              defaultValue: 'published',
              options: [
                {
                  label: 'منتشر شده',
                  value: 'published',
                },
                {
                  label: 'پیش‌نویس',
                  value: 'draft',
                },
              ],
            },
          ],
        },
        {
          label: 'هیرو صفحه',
          fields: [
            {
              name: 'hero',
              label: 'هیرو',
              type: 'group',
              fields: [
                {
                  name: 'eyebrow',
                  label: 'عنوان کوچک',
                  type: 'text',
                },
                {
                  name: 'title',
                  label: 'عنوان اصلی',
                  type: 'text',
                },
                {
                  name: 'subtitle',
                  label: 'توضیح کوتاه',
                  type: 'textarea',
                },
                {
                  name: 'image',
                  label: 'تصویر دسکتاپ',
                  type: 'upload',
                  relationTo: 'media',
                },
                {
                  name: 'imageMobile',
                  label: 'تصویر موبایل',
                  type: 'upload',
                  relationTo: 'media',
                },
                {
                  name: 'imageAlt',
                  label: 'Alt تصویر',
                  type: 'text',
                },
              ],
            },
          ],
        },
        {
          label: 'بخش‌های صفحه',
          fields: [
            {
              name: 'sections',
              label: 'بخش‌ها',
              type: 'array',
              labels: {
                singular: 'بخش',
                plural: 'بخش‌ها',
              },
              admin: {
                initCollapsed: true,
              },
              fields: [
                {
                  name: 'layout',
                  label: 'نوع نمایش',
                  type: 'select',
                  defaultValue: 'split',
                  options: [
                    {
                      label: 'معرفی بزرگ',
                      value: 'featured',
                    },
                    {
                      label: 'متن و تصویر',
                      value: 'split',
                    },
                    {
                      label: 'کارت',
                      value: 'card',
                    },
                    {
                      label: 'کارت تیره',
                      value: 'dark-card',
                    },
                    {
                      label: 'نقل‌قول',
                      value: 'quote',
                    },
                  ],
                },
                {
                  name: 'eyebrow',
                  label: 'عنوان کوچک',
                  type: 'text',
                },
                {
                  name: 'title',
                  label: 'عنوان بخش',
                  type: 'text',
                  required: true,
                },
                {
                  name: 'description',
                  label: 'توضیحات',
                  type: 'textarea',
                },
                {
                  name: 'image',
                  label: 'تصویر',
                  type: 'upload',
                  relationTo: 'media',
                },
                {
                  name: 'imageAlt',
                  label: 'Alt تصویر',
                  type: 'text',
                },
                {
                  name: 'buttonLabel',
                  label: 'متن دکمه',
                  type: 'text',
                },
                {
                  name: 'buttonUrl',
                  label: 'لینک دکمه',
                  type: 'text',
                },
              ],
            },
          ],
        },
        {
          label: 'CTA',
          fields: [
            {
              name: 'cta',
              label: 'دعوت به اقدام',
              type: 'group',
              fields: [
                {
                  name: 'enabled',
                  label: 'نمایش CTA',
                  type: 'checkbox',
                  defaultValue: true,
                },
                {
                  name: 'eyebrow',
                  label: 'عنوان کوچک',
                  type: 'text',
                },
                {
                  name: 'title',
                  label: 'عنوان',
                  type: 'text',
                },
                {
                  name: 'description',
                  label: 'توضیحات',
                  type: 'textarea',
                },
                {
                  name: 'primaryButtonLabel',
                  label: 'متن دکمه اصلی',
                  type: 'text',
                },
                {
                  name: 'primaryButtonUrl',
                  label: 'لینک دکمه اصلی',
                  type: 'text',
                },
                {
                  name: 'secondaryButtonLabel',
                  label: 'متن دکمه دوم',
                  type: 'text',
                },
                {
                  name: 'secondaryButtonUrl',
                  label: 'لینک دکمه دوم',
                  type: 'text',
                },
              ],
            },
          ],
        },
        {
          label: 'ظاهر',
          fields: [
            {
              name: 'visual',
              label: 'ظاهر صفحه',
              type: 'group',
              fields: [
                {
                  name: 'backgroundColor',
                  label: 'رنگ پس‌زمینه',
                  type: 'text',
                  defaultValue: '#F8F5EE',
                },
                {
                  name: 'surfaceColor',
                  label: 'رنگ سطح کارت',
                  type: 'text',
                  defaultValue: '#FFFFFF',
                },
                {
                  name: 'darkBackgroundColor',
                  label: 'رنگ بخش تیره',
                  type: 'text',
                  defaultValue: '#000000',
                },
                {
                  name: 'textColor',
                  label: 'رنگ متن',
                  type: 'text',
                  defaultValue: '#000000',
                },
                {
                  name: 'mutedTextColor',
                  label: 'رنگ متن کم‌رنگ',
                  type: 'text',
                  defaultValue: '#5E554A',
                },
                {
                  name: 'accentColor',
                  label: 'رنگ تاکیدی',
                  type: 'text',
                  defaultValue: '#B5A58B',
                },
                {
                  name: 'borderColor',
                  label: 'رنگ خط',
                  type: 'text',
                  defaultValue: 'rgba(0,0,0,0.10)',
                },
              ],
            },
          ],
        },
        {
          label: 'سئو',
          fields: [
            {
              name: 'seo',
              label: 'SEO',
              type: 'group',
              fields: [
                {
                  name: 'title',
                  label: 'Meta Title',
                  type: 'text',
                },
                {
                  name: 'description',
                  label: 'Meta Description',
                  type: 'textarea',
                },
                {
                  name: 'image',
                  label: 'تصویر SEO',
                  type: 'upload',
                  relationTo: 'media',
                },
                {
                  name: 'canonical',
                  label: 'Canonical URL',
                  type: 'text',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
