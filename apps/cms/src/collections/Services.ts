import type { CollectionConfig, Field } from 'payload'

const colorField = (name: string, label: string, defaultValue: string): Field => ({
  name,
  label,
  type: 'text',
  defaultValue,
  admin: {
    description: 'کد رنگ HEX، مثل #b58a5f',
    components: {
      Field: '@/components/admin/ColorPickerField#ColorPickerField',
    },
  },
})

export const Services: CollectionConfig = {
  slug: 'services',
  labels: {
    singular: 'درمان',
    plural: 'درمان‌ها',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'order', 'slug', 'serviceGroup', 'status'], // اضافه شدن order به ستون‌ها
    group: 'محتوای سایت',
    description: 'مدیریت مقالات و صفحات اختصاصی درمان‌ها به صورت سکشن به سکشن.',
  },
  access: {
    read: ({ req: { user } }) => {
      if (user) return true
      return {
        status: {
          equals: 'published',
        },
      }
    },
  },
  fields: [
    // --- SIDEBAR SETTINGS (Metadata & Grouping) ---
    {
      name: 'status',
      label: 'وضعیت',
      type: 'select',
      defaultValue: 'published',
      admin: { position: 'sidebar' },
      options: [
        { label: 'منتشر شده', value: 'published' },
        { label: 'پیش‌نویس', value: 'draft' },
      ],
    },
    {
      name: 'order',
      label: 'ترتیب نمایش (اولویت)',
      type: 'number',
      defaultValue: 10,
      admin: {
        position: 'sidebar',
        description: 'اعداد کمتر (مثلا ۱) در ابتدای لیست و بالاتر نشان داده می‌شوند.',
      },
    },
    {
      name: 'showOnHomepage',
      label: 'نمایش در صفحه اصلی',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar' },
    },
    {
      name: 'serviceGroup',
      label: 'گروه درمانی اصلی',
      type: 'select',
      defaultValue: 'standard',
      required: true,
      admin: { position: 'sidebar' },
      options: [
        { label: 'درمان استاندارد کلینیک', value: 'standard' },
        { label: 'بازسازی کامل دهان (Full Mouth)', value: 'full-mouth-reconstruction' },
      ],
    },
    {
      name: 'isAesthetic',
      label: 'درمان زیبایی (Aesthetic)',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'علامت زدن این مورد به عنوان خدمات زیبایی برای دسته‌بندی و فیلترهای پویا.',
      },
    },

    // --- MAIN CONTENT FIELDS ---
    {
      name: 'title',
      label: 'عنوان درمان',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      label: 'آدرس صفحه اختصاصی (Slug)',
      type: 'text',
      required: false,
      index: true,
      admin: {
        description:
          'اختیاری: اگر این درمان صفحه مجزا و طولانی دارد (مثل implant)، اسلاگ را وارد کنید. در غیر این صورت خالی بگذارید.',
      },
      hooks: {
        beforeValidate: [
          ({ value }) => {
            if (!value || value.trim() === '') {
              return `inline-${Math.random().toString(36).substring(2, 10)}`
            }
            return value
          },
        ],
      },
    },
    {
      name: 'shortDescription',
      label: 'توضیح کوتاه معرفی (خلاصه هیرو)',
      type: 'textarea',
      required: true,
    },
    {
      name: 'heroImage',
      label: 'تصویر پس‌زمینه هیرو',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'icon',
      label: 'آیکون سرویس (نمایش در کارت‌های صفحه اصلی)',
      type: 'upload',
      relationTo: 'media',
      required: false,
      admin: {
        description: 'یک فایل SVG یا PNG بدون پس‌زمینه (شفاف) آپلود کنید.',
      },
    },
    {
      name: 'visual',
      label: 'تنظیمات ظاهری و رنگ‌بندی اختصاصی صفحه',
      type: 'group',
      fields: [
        colorField('backgroundColor', 'رنگ پس‌زمینه صفحه', '#f9f5ed'),
        colorField('surfaceColor', 'رنگ کارت‌ها و المان‌ها', '#fff8ef'),
        colorField('textColor', 'رنگ متن اصلی', '#11100E'),
        colorField('mutedTextColor', 'رنگ متن توضیحی', '#7e6a52'),
        colorField('accentColor', 'رنگ تاکید / لیزر هوشمند', '#b89c82'),
        colorField('darkSectionBackgroundColor', 'رنگ پس‌زمینه باکس دکمه نهایی', '#11100E'),
        colorField('darkSectionTextColor', 'رنگ متن باکس دکمه نهایی', '#f9f5ed'),
        {
          name: 'backgroundEffect',
          label: 'افکت پس‌زمینه (انیمیشن)',
          type: 'select',
          defaultValue: 'particles',
          options: [
            { label: 'بدون افکت', value: 'none' },
            { label: 'ذرات معلق لوکس (Particles)', value: 'particles' },
          ],
        },
      ],
    },
    {
      name: 'linkedArticle',
      label: 'مقاله متصل به این درمان',
      type: 'relationship',
      relationTo: 'articles',
      hasMany: false,
      admin: {
        position: 'sidebar',
        description:
          'اگر این درمان نیاز به توضیحات طولانی (متن، عکس، ویدیو، سوالات متداول) دارد، مقاله مربوطه را در اینجا انتخاب کنید.',
      },
    },
    {
      name: 'seo',
      label: 'تنظیمات سئو صفحه',
      type: 'group',
      fields: [
        { name: 'title', label: 'Meta Title', type: 'text' },
        { name: 'description', label: 'Meta Description', type: 'textarea' },
      ],
    },
  ],
}
