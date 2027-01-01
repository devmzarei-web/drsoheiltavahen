import type { CollectionConfig } from 'payload'
import type { Access } from 'payload'

const activeOrAdmin: Access = ({ req }) => {
  if (req.user) return true

  return {
    active: {
      equals: true,
    },
  }
}

export const SocialLinks: CollectionConfig = {
  slug: 'social-links',
  labels: {
    singular: 'شبکه اجتماعی',
    plural: 'شبکه‌های اجتماعی',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'platform', 'url', 'active', 'order'],
  },
  access: {
    read: activeOrAdmin,
  },
  fields: [
    {
      name: 'title',
      label: 'عنوان',
      type: 'text',
      required: true,
    },
    {
      name: 'platform',
      label: 'پلتفرم',
      type: 'select',
      required: true,
      options: [
        {
          label: 'Instagram',
          value: 'instagram',
        },
        {
          label: 'WhatsApp',
          value: 'whatsapp',
        },
        {
          label: 'Telegram',
          value: 'telegram',
        },
        {
          label: 'YouTube',
          value: 'youtube',
        },
        {
          label: 'LinkedIn',
          value: 'linkedin',
        },
        {
          label: 'Aparat',
          value: 'aparat',
        },
        {
          label: 'Other',
          value: 'other',
        },
      ],
    },
    {
      name: 'url',
      label: 'لینک',
      type: 'text',
      required: true,
    },
    {
      name: 'active',
      label: 'فعال',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'order',
      label: 'ترتیب نمایش',
      type: 'number',
      defaultValue: 0,
    },
  ],
}
