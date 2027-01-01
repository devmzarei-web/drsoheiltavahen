import type { CollectionConfig } from 'payload'

import { publishedOrAdmin } from '../access/publicRead'

const persianMap: Record<string, string> = {
  آ: 'a',
  ا: 'a',
  ب: 'b',
  پ: 'p',
  ت: 't',
  ث: 's',
  ج: 'j',
  چ: 'ch',
  ح: 'h',
  خ: 'kh',
  د: 'd',
  ذ: 'z',
  ر: 'r',
  ز: 'z',
  ژ: 'zh',
  س: 's',
  ش: 'sh',
  ص: 's',
  ض: 'z',
  ط: 't',
  ظ: 'z',
  ع: 'a',
  غ: 'gh',
  ف: 'f',
  ق: 'gh',
  ک: 'k',
  ك: 'k',
  گ: 'g',
  ل: 'l',
  م: 'm',
  ن: 'n',
  و: 'v',
  ه: 'h',
  ی: 'y',
  ي: 'y',
  ء: '',
  ئ: 'y',
  أ: 'a',
  إ: 'e',
  ؤ: 'v',
  '‌': '-',
}

const toSlug = (value?: string) => {
  if (!value) return ''

  const normalized = value
    .trim()
    .split('')
    .map((char) => persianMap[char] ?? char)
    .join('')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-')

  return normalized || `case-${Date.now()}`
}

export const GalleryCases: CollectionConfig = {
  slug: 'gallery-cases',
  labels: {
    singular: 'نمونه‌کار',
    plural: 'نمونه‌کارها',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'service', 'featured', 'status', 'order'],
    group: 'محتوای سایت',
    description:
      'نمونه‌کارهای کلینیک شامل تصویر اصلی، قبل/بعد، خدمت مرتبط و وضعیت نمایش در صفحه اصلی.',
  },
  access: {
    read: publishedOrAdmin,
  },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (!data) return data

        if (!data.slug && data.title) {
          data.slug = toSlug(data.title)
        }

        if (data.slug) {
          data.slug = toSlug(data.slug)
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
          label: 'اطلاعات اصلی',
          fields: [
            {
              name: 'title',
              label: 'عنوان نمونه‌کار',
              type: 'text',
              required: true,
              admin: {
                placeholder: 'مثلاً اصلاح طرح لبخند با لمینت',
              },
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'slug',
                  label: 'آدرس صفحه',
                  type: 'text',
                  required: true,
                  unique: true,
                  admin: {
                    width: '50%',
                    placeholder: 'smile-design-laminate',
                    description:
                      'بهتر است انگلیسی و بدون فاصله باشد. اگر خالی بماند از عنوان ساخته می‌شود.',
                  },
                },
                {
                  name: 'service',
                  label: 'خدمت مرتبط',
                  type: 'relationship',
                  relationTo: 'services',
                  admin: {
                    width: '50%',
                  },
                },
              ],
            },
            {
              name: 'description',
              label: 'توضیحات',
              type: 'textarea',
              admin: {
                rows: 5,
              },
            },
          ],
        },
        {
          label: 'تصاویر',
          fields: [
            {
              name: 'mainImage',
              label: 'تصویر اصلی',
              type: 'upload',
              relationTo: 'media',
              required: true,
              admin: {
                description:
                  'اگر قبل/بعد وارد نشده باشد، همین تصویر در کارت و صفحه نمونه‌کار نمایش داده می‌شود.',
              },
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'beforeImage',
                  label: 'تصویر قبل',
                  type: 'upload',
                  relationTo: 'media',
                  admin: {
                    width: '50%',
                    description: 'برای اسلایدر مقایسه قبل/بعد استفاده می‌شود.',
                  },
                },
                {
                  name: 'afterImage',
                  label: 'تصویر بعد',
                  type: 'upload',
                  relationTo: 'media',
                  admin: {
                    width: '50%',
                    description: 'برای اسلایدر مقایسه قبل/بعد استفاده می‌شود.',
                  },
                },
              ],
            },
          ],
        },
        {
          label: 'نمایش و وضعیت',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'patientConsent',
                  label: 'رضایت بیمار برای نمایش تصویر وجود دارد',
                  type: 'checkbox',
                  defaultValue: false,
                  admin: {
                    width: '50%',
                    description:
                      'برای نمایش قبل/بعد، این گزینه باید فعال باشد. اگر فعال نباشد فقط تصویر اصلی نمایش داده می‌شود.',
                  },
                },
                {
                  name: 'featured',
                  label: 'نمایش در صفحه اصلی',
                  type: 'checkbox',
                  defaultValue: false,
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
                  name: 'order',
                  label: 'ترتیب نمایش',
                  type: 'number',
                  defaultValue: 0,
                  admin: {
                    width: '50%',
                    description: 'عدد کمتر زودتر نمایش داده می‌شود.',
                  },
                },
                {
                  name: 'status',
                  label: 'وضعیت',
                  type: 'select',
                  defaultValue: 'published',
                  admin: {
                    width: '50%',
                  },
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
          ],
        },
      ],
    },
  ],
}
