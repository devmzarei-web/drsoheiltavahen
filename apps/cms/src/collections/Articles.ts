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

export const Articles: CollectionConfig = {
  slug: 'articles',
  labels: {
    singular: 'مقاله / صفحه داینامیک',
    plural: 'مقالات و صفحات داینامیک',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
    group: 'محتوای سایت',
    description: 'مدیریت مقالات مستقل وب‌سایت یا بخش‌های تفصیلی متصل به درمان‌ها.',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        // --- تب اول: اطلاعات اصلی ---
        {
          label: 'اطلاعات اصلی',
          fields: [
            {
              name: 'title',
              label: 'عنوان مقاله (جهت نمایش در پنل مدیریت)',
              type: 'text',
              required: true,
            },
            {
              name: 'slug',
              label: 'آدرس صفحه (Slug)',
              type: 'text',
              required: true,
              unique: true,
              admin: {
                description: 'مثال: dental-implants-guide',
              },
            },
          ],
        },

        // --- تب دوم: هیرو اختصاصی صفحه ---
        {
          label: 'هیرو صفحه',
          fields: [
            {
              name: 'hero',
              label: 'تنظیمات هیرو',
              type: 'group',
              fields: [
                {
                  name: 'eyebrow',
                  label: 'عنوان کوچک بالای تیتر',
                  type: 'text',
                },
                {
                  name: 'title',
                  label: 'عنوان اصلی هیرو',
                  type: 'text',
                },
                {
                  name: 'subtitle',
                  label: 'توضیحات کوتاه زیر تیتر',
                  type: 'textarea',
                },
                {
                  name: 'image',
                  label: 'تصویر پس‌زمینه دسکتاپ',
                  type: 'upload',
                  relationTo: 'media',
                },
                {
                  name: 'imageMobile',
                  label: 'تصویر پس‌زمینه موبایل',
                  type: 'upload',
                  relationTo: 'media',
                },
              ],
            },
          ],
        },

        // --- تب سوم: مدیریت کامپوننت‌ها و بلوک‌های محتوایی ---
        {
          label: 'بخش‌های مقاله (Content Blocks)',
          fields: [
            {
              name: 'articleBlocks',
              label: 'بخش‌های تشکیل‌دهنده مقاله',
              type: 'blocks',
              minRows: 1,
              blocks: [
                {
                  slug: 'textSection',
                  labels: { singular: 'بخش متن و اطلاعات', plural: 'بخش‌های متنی' },
                  fields: [
                    { name: 'title', label: 'عنوان این بخش', type: 'text', required: true },
                    { name: 'subtitle', label: 'عنوان کوچک بالای تیتر', type: 'text' },
                    {
                      name: 'body',
                      label: 'متن اطلاعات / پاراگراف‌ها',
                      type: 'textarea',
                      required: true,
                    },
                    {
                      name: 'faqs',
                      label: 'سوالات متداول (نمایش در سایدبار)',
                      type: 'array',
                      fields: [
                        { name: 'question', label: 'سوال', type: 'text', required: true },
                        { name: 'answer', label: 'پاسخ', type: 'textarea', required: true },
                      ],
                    },
                  ],
                },
                {
                  slug: 'mediaSection',
                  labels: { singular: 'بخش مدیا (تصویر/ویدیو)', plural: 'بخش‌های مدیا' },
                  fields: [
                    { name: 'title', label: 'عنوان تراز شده کنار مدیا', type: 'text' },
                    {
                      name: 'mediaItems',
                      label: 'فایل‌های رسانه (آپلود ۱ یا ۲ فایل جهت نمایش)',
                      type: 'array',
                      minRows: 1,
                      maxRows: 2,
                      required: true,
                      fields: [
                        {
                          type: 'row',
                          fields: [
                            {
                              name: 'mediaType',
                              label: 'نوع فایل',
                              type: 'select',
                              defaultValue: 'image',
                              options: [
                                { label: 'تصویر', value: 'image' },
                                { label: 'ویدیو', value: 'video' },
                              ],
                              admin: { width: '30%' },
                            },
                            {
                              name: 'file',
                              label: 'انتخاب فایل از رسانه',
                              type: 'upload',
                              relationTo: 'media',
                              required: true,
                              admin: { width: '70%' },
                            },
                          ],
                        },
                      ],
                    },
                    { name: 'caption', label: 'توضیحات زیر بخش مدیا', type: 'text' },
                  ],
                },
                {
                  slug: 'glassCardsSection',
                  labels: { singular: 'بخش کارت‌های شیشه‌ای', plural: 'بخش‌های کارت‌های شیشه‌ای' },
                  fields: [
                    {
                      name: 'title',
                      label: 'عنوان اصلی بالای کارت‌ها',
                      type: 'text',
                      required: true,
                    },
                    {
                      name: 'cards',
                      label: 'کارت‌ها',
                      type: 'array',
                      required: true,
                      fields: [
                        { name: 'title', label: 'عنوان کارت', type: 'text', required: true },
                        {
                          name: 'description',
                          label: 'توضیحات داخل کارت',
                          type: 'textarea',
                          required: true,
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },

        // --- تب چهارم: پالت رنگی متمایز صفحه ---
        {
          label: 'ظاهر',
          fields: [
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
              ],
            },
          ],
        },

        // --- تب پنجم: سئو و متا دیتا ---
        {
          label: 'سئو',
          fields: [
            {
              name: 'seo',
              label: 'تنظیمات سئو صفحه',
              type: 'group',
              fields: [
                { name: 'title', label: 'Meta Title', type: 'text' },
                { name: 'description', label: 'Meta Description', type: 'textarea' },
                {
                  name: 'image',
                  label: 'تصویر اشتراک‌گذاری سئو',
                  type: 'upload',
                  relationTo: 'media',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
