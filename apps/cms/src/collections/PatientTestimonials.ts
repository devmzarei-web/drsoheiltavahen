import type { CollectionConfig, Field } from 'payload'
import { publishedOrAdmin } from '../access/publicRead'

const colorField = (name: string, label: string, defaultValue: string): Field => ({
  name,
  label,
  type: 'text',
  defaultValue,
  admin: {
    description: 'کد رنگ HEX یا rgba، مثل #B5A58B',
    components: {
      Field: '@/components/admin/ColorPickerField#ColorPickerField',
    },
  },
})

export const PatientTestimonials: CollectionConfig = {
  slug: 'patient-testimonials',
  labels: {
    singular: 'تجربه ویدیویی بیمار',
    plural: 'تجربه‌های ویدیویی بیماران',
  },
  admin: {
    useAsTitle: 'fullName',
    defaultColumns: ['fullName', 'treatmentTitle', 'status', 'order'],
    group: 'محتوای سایت',
    description:
      'مدیریت ویدیوهای عمودی رضایت بیماران (مشابه ریلز اینستاگرام) همراه با کاور، هاور واچ و لینک به صفحه جزئیات.',
  },
  access: {
    read: publishedOrAdmin,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'اطلاعات بیمار',
          fields: [
            {
              name: 'fullName',
              label: 'نام بیمار',
              type: 'text',
              required: true,
              defaultValue: 'بیمار دکتر تواهن',
            },
            {
              name: 'slug',
              label: 'اسلاگ انگلیسی (برای آدرس صفحه مثل: reza-implant)',
              type: 'text',
              required: true,
              unique: true,
            },
            {
              name: 'treatmentTitle',
              label: 'نوع درمان انجام‌شده',
              type: 'text',
              defaultValue: 'اصلاح طرح لبخند',
            },
            {
              name: 'shortSummary',
              label: 'خلاصه کپشن کوتاه روی ویدیو',
              type: 'text',
              defaultValue: 'تجربه جراحی ایمپلنت بدون درد دندان',
            },
            {
              name: 'order',
              label: 'ترتیب نمایش',
              type: 'number',
              defaultValue: 0,
            },
            {
              name: 'status',
              label: 'وضعیت انتشار',
              type: 'select',
              defaultValue: 'published',
              options: [
                { label: 'منتشر شده', value: 'published' },
                { label: 'پیش‌نویس', value: 'draft' },
              ],
            },
            {
              name: 'linkedArticle',
              label: 'مقاله داستان موفقیت (Success Story)',
              type: 'relationship',
              relationTo: 'articles',
              hasMany: false,
              admin: {
                position: 'sidebar',
                description:
                  'اگر این نظر دارای یک صفحه کامل از داستان درمان بیمار است، مقاله مربوطه را اینجا متصل کنید.',
              },
            },
          ],
        },
        {
          label: 'ویدیو و رسانه',
          fields: [
            {
              name: 'video',
              label: 'فایل ویدیوی عمودی (9:16 MP4)',
              type: 'upload',
              relationTo: 'media',
              required: true,
              admin: {
                description: 'ویدیوی کوتاه رضایت بیمار با فرمت mp4 و نسبت تصویر عمودی ریلز.',
              },
            },
            {
              name: 'coverImage',
              label: 'تصویر کاور ویدیو (پوستر پیش‌فرض)',
              type: 'upload',
              relationTo: 'media',
              required: true,
              admin: {
                description:
                  'تصویر ثابتی که قبل از حرکت ماوس روی ویدیو یا در حال بارگذاری نمایش داده می‌شود.',
              },
            },
          ],
        },
        {
          label: 'تنظیمات رنگ',
          fields: [
            {
              name: 'visual',
              label: 'پوسته رنگی متن روی ویدیو',
              type: 'group',
              fields: [
                colorField('textColor', 'رنگ نام بیمار', '#FFFFFF'),
                colorField('mutedTextColor', 'رنگ عنوان درمان', '#E2D9C8'),
                colorField('accentColor', 'رنگ ایکون‌ها و عناصر فعال', '#B5A58B'),
              ],
            },
          ],
        },
      ],
    },
  ],
}
