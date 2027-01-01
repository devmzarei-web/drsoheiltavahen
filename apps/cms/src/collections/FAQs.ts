import type { CollectionConfig } from 'payload'

import { publishedOrAdmin } from '../access/publicRead'

export const FAQs: CollectionConfig = {
  slug: 'faqs',
  labels: {
    singular: 'سوال پرتکرار',
    plural: 'سوالات پرتکرار',
  },
  admin: {
    useAsTitle: 'question',
    defaultColumns: ['question', 'category', 'order', 'status'],
    group: 'محتوای سایت',
    description: 'سوالات پرتکرار عمومی سایت. FAQ اختصاصی هر خدمت داخل خود همان خدمت مدیریت می‌شود.',
  },
  access: {
    read: publishedOrAdmin,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'سوال و پاسخ',
          fields: [
            {
              name: 'question',
              label: 'سوال',
              type: 'text',
              required: true,
              admin: {
                placeholder: 'مثلاً آیا ایمپلنت درد دارد؟',
              },
            },
            {
              name: 'answer',
              label: 'پاسخ',
              type: 'textarea',
              required: true,
              admin: {
                rows: 6,
              },
            },
          ],
        },
        {
          label: 'دسته‌بندی و نمایش',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'category',
                  label: 'دسته‌بندی',
                  type: 'text',
                  admin: {
                    width: '50%',
                    placeholder: 'مثلاً ایمپلنت، عمومی، هزینه‌ها',
                  },
                },
                {
                  name: 'order',
                  label: 'ترتیب نمایش',
                  type: 'number',
                  defaultValue: 0,
                  admin: {
                    width: '25%',
                  },
                },
                {
                  name: 'status',
                  label: 'وضعیت',
                  type: 'select',
                  defaultValue: 'published',
                  admin: {
                    width: '25%',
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
