import type { Access, CollectionConfig } from 'payload'

import { adminOnly } from '../access/publicRead'

const anyoneCanCreate: Access = () => true

export const ContactMessages: CollectionConfig = {
  slug: 'contact-messages',
  labels: {
    singular: 'پیام تماس',
    plural: 'پیام‌های تماس',
  },
  admin: {
    useAsTitle: 'fullName',
    defaultColumns: ['fullName', 'phone', 'email', 'status', 'createdAt'],
    group: 'نوبت‌دهی',
    description: 'پیام‌ها و درخواست‌های مشاوره عمومی ارسال‌شده از صفحه تماس با ما.',
  },
  access: {
    create: anyoneCanCreate,
    read: adminOnly,
    update: adminOnly,
    delete: adminOnly,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'اطلاعات پیام',
          fields: [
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
              type: 'row',
              fields: [
                {
                  name: 'phone',
                  label: 'شماره تماس',
                  type: 'text',
                  required: true,
                  admin: {
                    width: '50%',
                    placeholder: '09123456789',
                  },
                },
                {
                  name: 'email',
                  label: 'ایمیل (اختیاری)',
                  type: 'email',
                  admin: {
                    width: '50%',
                    placeholder: 'example@email.com',
                  },
                },
              ],
            },
            {
              name: 'message',
              label: 'متن پیام',
              type: 'textarea',
              required: true,
              admin: {
                rows: 6,
              },
            },
          ],
        },
        {
          label: 'وضعیت پیگیری',
          fields: [
            {
              name: 'status',
              label: 'وضعیت',
              type: 'select',
              required: true,
              defaultValue: 'new',
              options: [
                {
                  label: 'جدید',
                  value: 'new',
                },
                {
                  label: 'در حال بررسی',
                  value: 'in-review',
                },
                {
                  label: 'تماس گرفته شد',
                  value: 'contacted',
                },
                {
                  label: 'بسته شده',
                  value: 'closed',
                },
              ],
            },
            {
              name: 'adminNote',
              label: 'یادداشت داخلی ادمین',
              type: 'textarea',
              admin: {
                rows: 5,
                placeholder: 'یادداشت پیگیری تیم کلینیک...',
              },
            },
          ],
        },
      ],
    },
  ],
}
