import type { CollectionConfig } from 'payload'
import { publicRead } from '../access/publicRead'

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    useAsTitle: 'alt',
    defaultColumns: ['alt', 'filename', 'mimeType', 'filesize', 'updatedAt'],
  },
  access: {
    read: publicRead,
  },
  upload: {
    staticDir: 'media',
    mimeTypes: ['image/*', 'video/*', 'application/pdf'],
  },
  fields: [
    {
      name: 'alt',
      label: 'متن جایگزین تصویر',
      type: 'text',
      required: true,
    },
    {
      name: 'caption',
      label: 'کپشن',
      type: 'text',
    },
    {
      name: 'seoTitle',
      label: 'عنوان سئو تصویر',
      type: 'text',
    },
    {
      name: 'seoDescription',
      label: 'توضیح سئو تصویر',
      type: 'textarea',
    },
  ],
}
