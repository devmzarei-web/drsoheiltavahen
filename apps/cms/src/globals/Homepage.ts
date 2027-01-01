import type { Field, GlobalConfig } from 'payload'
import { publicRead } from '../access/publicRead'

const colorField = (name: string, label: string, defaultValue: string): Field => ({
  name,
  label,
  type: 'text',
  defaultValue,
  admin: {
    description: 'کد رنگ HEX یا rgba، مثل #F8F5EE یا rgba(0,0,0,0.72)',
    components: {
      Field: '@/components/admin/ColorPickerField#ColorPickerField',
    },
  },
})

const visualFields = (
  defaults: {
    backgroundColor?: string
    textColor?: string
    mutedTextColor?: string
    accentColor?: string
    cardBackgroundColor?: string
    buttonBackgroundColor?: string
    buttonTextColor?: string
    borderColor?: string
  } = {},
): Field[] => [
  colorField('backgroundColor', 'رنگ پس‌زمینه بخش', defaults.backgroundColor || '#F8F5EE'),
  colorField('textColor', 'رنگ متن اصلی', defaults.textColor || '#000000'),
  colorField('mutedTextColor', 'رنگ متن توضیحی', defaults.mutedTextColor || '#5E554A'),
  colorField('accentColor', 'رنگ تاکید', defaults.accentColor || '#B5A58B'),
  colorField('cardBackgroundColor', 'رنگ کارت / باکس', defaults.cardBackgroundColor || '#DBCFB6'),
  colorField('buttonBackgroundColor', 'رنگ دکمه', defaults.buttonBackgroundColor || '#000000'),
  colorField('buttonTextColor', 'رنگ متن دکمه', defaults.buttonTextColor || '#F8F5EE'),
  colorField('borderColor', 'رنگ خط و حاشیه', defaults.borderColor || 'rgba(0,0,0,0.08)'),
]

const textImageSectionFields = (defaults: {
  enabled?: boolean
  eyebrow?: string
  title?: string
  description?: string
  buttonLabel?: string
  buttonUrl?: string
  imageAlt?: string
  backgroundColor?: string
  textColor?: string
  mutedTextColor?: string
  accentColor?: string
  cardBackgroundColor?: string
  buttonBackgroundColor?: string
  buttonTextColor?: string
  borderColor?: string
}): Field[] => [
  {
    type: 'tabs',
    tabs: [
      {
        label: 'محتوا',
        fields: [
          {
            name: 'enabled',
            label: 'نمایش این بخش',
            type: 'checkbox',
            defaultValue: defaults.enabled ?? true,
          },
          {
            name: 'eyebrow',
            label: 'عنوان کوچک',
            type: 'text',
            defaultValue: defaults.eyebrow,
          },
          {
            name: 'title',
            label: 'عنوان اصلی',
            type: 'text',
            defaultValue: defaults.title,
          },
          {
            name: 'description',
            label: 'توضیح',
            type: 'textarea',
            defaultValue: defaults.description,
            admin: {
              rows: 6,
            },
          },
          {
            type: 'row',
            fields: [
              {
                name: 'buttonLabel',
                label: 'متن دکمه',
                type: 'text',
                defaultValue: defaults.buttonLabel,
                admin: {
                  width: '50%',
                },
              },
              {
                name: 'buttonUrl',
                label: 'لینک دکمه',
                type: 'text',
                defaultValue: defaults.buttonUrl,
                admin: {
                  width: '50%',
                },
              },
            ],
          },
        ],
      },
      {
        label: 'تصویر',
        fields: [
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
            admin: {
              description: 'اختیاری است. اگر انتخاب شود در موبایل استفاده می‌شود.',
            },
          },
          {
            name: 'imageAlt',
            label: 'Alt تصویر',
            type: 'text',
            defaultValue: defaults.imageAlt,
          },
        ],
      },
      {
        label: 'ظاهر و رنگ‌ها',
        fields: visualFields(defaults),
      },
    ],
  },
]

const servicesSectionFields = (defaults: {
  enabled?: boolean
  eyebrow?: string
  title?: string
  description?: string
  layout?: 'horizontal' | 'grid'
  maxItems?: number
  backgroundColor?: string
  textColor?: string
  mutedTextColor?: string
  accentColor?: string
  cardBackgroundColor?: string
  buttonBackgroundColor?: string
  buttonTextColor?: string
  borderColor?: string
}): Field[] => [
  {
    type: 'tabs',
    tabs: [
      {
        label: 'محتوا',
        fields: [
          {
            name: 'enabled',
            label: 'نمایش این بخش',
            type: 'checkbox',
            defaultValue: defaults.enabled ?? true,
          },
          {
            name: 'eyebrow',
            label: 'عنوان کوچک',
            type: 'text',
            defaultValue: defaults.eyebrow,
          },
          {
            name: 'title',
            label: 'عنوان اصلی',
            type: 'text',
            defaultValue: defaults.title,
          },
          {
            name: 'description',
            label: 'توضیح',
            type: 'textarea',
            defaultValue: defaults.description,
            admin: {
              rows: 4,
            },
          },
          {
            type: 'row',
            fields: [
              {
                name: 'layout',
                label: 'حالت نمایش',
                type: 'select',
                defaultValue: defaults.layout || 'horizontal',
                options: [
                  {
                    label: 'اسکرول افقی',
                    value: 'horizontal',
                  },
                  {
                    label: 'گرید',
                    value: 'grid',
                  },
                ],
                admin: {
                  width: '50%',
                },
              },
              {
                name: 'maxItems',
                label: 'حداکثر تعداد نمایش',
                type: 'number',
                defaultValue: defaults.maxItems || 12,
                admin: {
                  width: '50%',
                  description: 'اگر خالی یا صفر باشد، همه آیتم‌های فیلتر شده نمایش داده می‌شوند.',
                },
              },
            ],
          },
          {
            name: 'buttonLabel',
            label: 'متن دکمه کارت‌ها',
            type: 'text',
            defaultValue: 'مشاهده خدمت',
          },
        ],
      },
      {
        label: 'ظاهر و رنگ‌ها',
        fields: visualFields(defaults),
      },
    ],
  },
]

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  label: 'صفحه اصلی',
  admin: {
    group: 'صفحات سایت',
    description:
      'تنظیم کامل صفحه اصلی سایت شخصی دکتر سهیل تواهن؛ همه بخش‌ها از اینجا قابل کنترل هستند.',
  },
  access: {
    read: publicRead,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        // --- ۱. تب هیرو ---
        {
          label: 'هیرو',
          fields: [
            {
              name: 'hero',
              label: 'هیرو صفحه اصلی',
              type: 'group',
              admin: {
                description:
                  'تصویر اصلی ابتدای سایت، H1 مخفی برای سئو و دکمه معرفی کلینیک روی هیرو.',
              },
              fields: [
                {
                  type: 'tabs',
                  tabs: [
                    {
                      label: 'تصاویر',
                      fields: [
                        {
                          name: 'imageDesktop',
                          label: 'تصویر هیرو دسکتاپ',
                          type: 'upload',
                          relationTo: 'media',
                          required: true,
                          admin: {
                            description:
                              'تصویر اصلی دسکتاپ. بهتر است با فضای کافی برای هدر و دکمه انتخاب شود.',
                          },
                        },
                        {
                          name: 'imageMobile',
                          label: 'تصویر هیرو موبایل',
                          type: 'upload',
                          relationTo: 'media',
                          admin: {
                            description:
                              'در صورت انتخاب، در موبایل به جای تصویر دسکتاپ استفاده می‌شود.',
                          },
                        },
                        {
                          name: 'imageAlt',
                          label: 'Alt تصویر هیرو',
                          type: 'text',
                          required: true,
                          defaultValue: 'دکتر سهیل تواهن، دندانپزشک زیبایی و بازسازی لبخند',
                        },
                      ],
                    },
                    {
                      label: 'سئو و دکمه',
                      fields: [
                        {
                          name: 'heroTitle',
                          label: 'عنوان اصلی نمایان',
                          type: 'text',
                          defaultValue: 'دکتر تواهن',
                          admin: {
                            description: 'عنوانی که در طراحی جدید دور تصویر قرار می‌گیرد.',
                          },
                        },
                        {
                          name: 'heroSubtitle',
                          label: 'عنوان فرعی',
                          type: 'text',
                          defaultValue: 'کلینیک تخصصی و طراحی لبخند',
                        },
                        {
                          name: 'heroSubtitleColor',
                          label: 'رنگ عنوان فرعی',
                          type: 'text',
                          defaultValue: '#D4AF37',
                          admin: { description: 'رنگ متن عنوان فرعی (مثل #D4AF37)' },
                        },
                        {
                          name: 'heroTitleColor',
                          label: 'رنگ عنوان اصلی',
                          type: 'text',
                          defaultValue: '#F8F5EE',
                          admin: { description: 'رنگ متن عنوان اصلی (مثل #F8F5EE)' },
                        },
                        {
                          name: 'heroDescription',
                          label: 'متن توضیحات',
                          type: 'textarea',
                          defaultValue: 'ارائه دهنده پیشرفته ترین خدمات دندانپزشکی زیبایی با بهره‌گیری از تکنولوژی روز دنیا در محیطی آرامش‌بخش.',
                          admin: {
                            description: 'متنی که زیر عنوان اصلی در بخش هیرو نمایش داده می‌شود.',
                          },
                        },
                        {
                          name: 'heroDescriptionColor',
                          label: 'رنگ متن توضیحات',
                          type: 'text',
                          defaultValue: '#F8F5EE',
                          admin: { description: 'رنگ متن توضیحات (مثل #F8F5EE)' },
                        },
                        {
                          name: 'hiddenH1',
                          label: 'H1 مخفی برای سئو',
                          type: 'text',
                          defaultValue:
                            'دکتر سهیل تواهن، دندانپزشک زیبایی و بازسازی کامل دهان در آبادان',
                          required: true,
                          admin: {
                            description:
                              'چون متن اصلی ممکن است به تنهایی کافی نباشد، این H1 برای سئو استفاده می‌شود.',
                          },
                        },
                        {
                          name: 'buttonLabel',
                          label: 'متن دکمه هیرو',
                          type: 'text',
                          defaultValue: 'کلینیک دکتر تواهن',
                        },
                        {
                          name: 'buttonUrl',
                          label: 'لینک دکمه هیرو',
                          type: 'text',
                          defaultValue: '/clinic',
                        },
                        {
                          name: 'showButton',
                          label: 'نمایش دکمه هیرو',
                          type: 'checkbox',
                          defaultValue: true,
                        },
                      ],
                    },
                    {
                      label: 'رنگ دکمه',
                      fields: [
                        colorField('buttonBackgroundColor', 'رنگ دکمه هیرو', '#F8F5EE'),
                        colorField('buttonTextColor', 'رنگ متن دکمه هیرو', '#000000'),
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },

        // --- ۲. تب بازسازی کامل دهان ---
        {
          label: 'بازسازی کامل دهان',
          fields: [
            {
              name: 'fullMouthSection',
              label: 'بخش بازسازی کامل دهان',
              type: 'group',
              admin: {
                description:
                  'بخش معرفی بازسازی کامل دهان در صفحه اصلی؛ مشابه بخش معرفی کلینیک با متن و تصویر.',
              },
              fields: textImageSectionFields({
                eyebrow: 'بازسازی کامل دهان',
                title: 'بازسازی کامل دهان با نگاه دقیق به عملکرد، زیبایی و آرامش بیمار',
                description:
                  'درمان‌های بازسازی کامل دهان برای افرادی طراحی می‌شود که به ترکیبی از درمان‌های زیبایی، ترمیمی و عملکردی نیاز دارند. هدف، رسیدن به لبخندی هماهنگ، سالم و قابل اعتماد است.',
                buttonLabel: 'مشاهده بازسازی کامل دهان',
                buttonUrl: '/services/full-mouth-reconstruction',
                imageAlt: 'بازسازی کامل دهان توسط دکتر سهیل تواهن',
                backgroundColor: '#F8F5EE',
                textColor: '#000000',
                mutedTextColor: '#5E554A',
                accentColor: '#B5A58B',
                cardBackgroundColor: '#DBCFB6',
                buttonBackgroundColor: '#000000',
                buttonTextColor: '#F8F5EE',
                borderColor: 'rgba(0,0,0,0.08)',
              }),
            },
          ],
        },

        // --- ۳. تب جدید درمان‌ها و خدمات اصلی (جایگزین تخصصی) ---
        {
          label: 'خدمات و درمان‌ها',
          fields: [
            {
              name: 'mainServicesSection',
              label: 'بخش جامع درمان‌های کلینیک',
              type: 'group',
              admin: {
                description:
                  'نمایش یکپارچه تمام خدمات و درمان‌های منتشر شده کلینیک (جرم‌گیری، روکش، عصب‌کشی، ایمپلنت و...) به صورت گرید یا اسلاید.',
              },
              fields: servicesSectionFields({
                eyebrow: 'خدمات کلینیک',
                title: 'خدمات تخصصی و عمومی با تکیه بر دندانپزشکی نوین',
                description:
                  'ارائه زنجیره کامل خدمات سلامت دهان و دندان با بهره‌گیری از تجهیزات مدرن و متریال تراز اول برای تضمین کیفیت درمان.',
                layout: 'horizontal',
                maxItems: 12,
                backgroundColor: '#F8F5EE',
                textColor: '#000000',
                mutedTextColor: '#5E554A',
                accentColor: '#B5A58B',
                cardBackgroundColor: '#DBCFB6',
                buttonBackgroundColor: '#000000',
                buttonTextColor: '#F8F5EE',
                borderColor: 'rgba(0,0,0,0.08)',
              }),
            },
          ],
        },

        // --- ۴. تب جدید خدمات زیبایی (جایگزین عمومی) ---
        {
          label: 'خدمات زیبایی',
          fields: [
            {
              name: 'aestheticServicesSection',
              label: 'بخش اختصاصی خدمات زیبایی (Aesthetic)',
              type: 'group',
              admin: {
                description:
                  'آیتم‌هایی که در کالکشن درمان‌ها به عنوان «درمان زیبایی» علامت خورده‌اند، در این معماری لوکس بصری نمایش داده می‌شوند.',
              },
              fields: servicesSectionFields({
                eyebrow: 'هنر طراحی لبخند',
                title: 'خلق لبخندهایی درخشان، طبیعی و متناسب با هارمونی چهره',
                description:
                  'کامپوزیت‌های سرامیکی، لمینت‌های فوق‌نازک، ارتودنسی‌های نامرئی و اصلاح اصولی خط لبخند متمرکز بر هنر ماندگار تجمل.',
                layout: 'horizontal',
                maxItems: 8,
                backgroundColor: '#DBCFB6',
                textColor: '#000000',
                mutedTextColor: '#5E554A',
                accentColor: '#000000',
                cardBackgroundColor: '#F8F5EE',
                buttonBackgroundColor: '#000000',
                buttonTextColor: '#F8F5EE',
                borderColor: 'rgba(0,0,0,0.08)',
              }),
            },
          ],
        },

        // --- ۵. تب لبخندهای شما ---
        {
          label: 'لبخندهای شما',
          fields: [
            {
              name: 'gallerySection',
              label: 'بخش لبخندهای شما / نمونه‌کارها',
              type: 'group',
              admin: {
                description: 'تنظیم عنوان, متن، دکمه و رنگ‌های بخش نمونه‌کارهای صفحه اصلی.',
              },
              fields: [
                {
                  type: 'tabs',
                  tabs: [
                    {
                      label: 'محتوا',
                      fields: [
                        {
                          name: 'enabled',
                          label: 'نمایش این بخش',
                          type: 'checkbox',
                          defaultValue: true,
                        },
                        {
                          name: 'eyebrow',
                          label: 'عنوان کوچک',
                          type: 'text',
                          defaultValue: 'لبخندهای شما',
                        },
                        {
                          name: 'title',
                          label: 'عنوان',
                          type: 'text',
                          defaultValue: 'نتیجه‌هایی که با دقت و سلیقه طراحی شده‌اند',
                        },
                        {
                          name: 'description',
                          label: 'توضیح',
                          type: 'textarea',
                          defaultValue:
                            'نمونه‌هایی از درمان‌ها و طراحی لبخندهایی که با رضایت بیمار امکان نمایش آن‌ها وجود دارد.',
                          admin: {
                            rows: 4,
                          },
                        },
                        {
                          name: 'buttonLabel',
                          label: 'متن دکمه',
                          type: 'text',
                          defaultValue: 'مشاهده همه لبخندها',
                        },
                        {
                          name: 'buttonUrl',
                          label: 'لینک دکمه',
                          type: 'text',
                          defaultValue: '/gallery',
                        },
                        {
                          name: 'maxItems',
                          label: 'حداکثر تعداد نمونه‌کار در صفحه اصلی',
                          type: 'number',
                          defaultValue: 10,
                        },
                      ],
                    },
                    {
                      label: 'ظاهر و رنگ‌ها',
                      fields: visualFields({
                        backgroundColor: '#DBCFB6',
                        textColor: '#000000',
                        mutedTextColor: '#5E554A',
                        accentColor: '#000000',
                        cardBackgroundColor: '#F8F5EE',
                        buttonBackgroundColor: '#000000',
                        buttonTextColor: '#F8F5EE',
                        borderColor: 'rgba(0,0,0,0.08)',
                      }),
                    },
                  ],
                },
              ],
            },
          ],
        },

        // --- ۶. تب تجربه دیگران ---
        {
          label: 'تجربه دیگران',
          fields: [
            {
              name: 'testimonialsSection',
              label: 'بخش نظرات بیماران',
              type: 'group',
              admin: {
                description:
                  'نظرات از collection «نظرات بیماران» خوانده می‌شوند و ظاهر این بخش از اینجا کنترل می‌شود.',
              },
              fields: [
                {
                  type: 'tabs',
                  tabs: [
                    {
                      label: 'محتوا',
                      fields: [
                        {
                          name: 'enabled',
                          label: 'نمایش این بخش',
                          type: 'checkbox',
                          defaultValue: true,
                        },
                        {
                          name: 'eyebrow',
                          label: 'عنوان کوچک',
                          type: 'text',
                          defaultValue: 'تجربه دیگران',
                        },
                        {
                          name: 'title',
                          label: 'عنوان',
                          type: 'text',
                          defaultValue: 'برخی تجربه‌های بیماران دکتر سهیل تواهن',
                        },
                        {
                          name: 'description',
                          label: 'توضیح',
                          type: 'textarea',
                          defaultValue:
                            'روایت کوتاه بیمارانی که تجربه درمان، مشاوره یا طراحی لبخند خود را با ما به اشتراک گذاشته‌اند.',
                          admin: {
                            rows: 4,
                          },
                        },
                        {
                          type: 'row',
                          fields: [
                            {
                              name: 'layout',
                              label: 'حالت نمایش',
                              type: 'select',
                              defaultValue: 'horizontal',
                              options: [
                                {
                                  label: 'اسکرول افقی',
                                  value: 'horizontal',
                                },
                                {
                                  label: 'گرید',
                                  value: 'grid',
                                },
                              ],
                              admin: {
                                width: '50%',
                              },
                            },
                            {
                              name: 'maxItems',
                              label: 'حداکثر تعداد نظر',
                              type: 'number',
                              defaultValue: 12,
                              admin: {
                                width: '50%',
                              },
                            },
                          ],
                        },
                      ],
                    },
                    {
                      label: 'ظاهر و رنگ‌ها',
                      fields: visualFields({
                        backgroundColor: '#F8F5EE',
                        textColor: '#000000',
                        mutedTextColor: '#5E554A',
                        accentColor: '#B5A58B',
                        cardBackgroundColor: '#DBCFB6',
                        buttonBackgroundColor: '#000000',
                        buttonTextColor: '#F8F5EE',
                        borderColor: 'rgba(0,0,0,0.08)',
                      }),
                    },
                  ],
                },
              ],
            },
          ],
        },

        // --- ۷. تب سوالات پرتکرار ---
        {
          label: 'سوالات پرتکرار',
          fields: [
            {
              name: 'faqSection',
              label: 'بخش پاسخ‌های کوتاه و کاربردی',
              type: 'group',
              admin: {
                description:
                  'سوالات از collection سوالات پرتکرار خوانده می‌شوند و متن و ظاهر بخش از اینجا کنترل می‌شود.',
              },
              fields: [
                {
                  type: 'tabs',
                  tabs: [
                    {
                      label: 'محتوا',
                      fields: [
                        {
                          name: 'enabled',
                          label: 'نمایش این بخش',
                          type: 'checkbox',
                          defaultValue: true,
                        },
                        {
                          name: 'eyebrow',
                          label: 'عنوان کوچک',
                          type: 'text',
                          defaultValue: 'پاسخ‌های کوتاه و کاربردی',
                        },
                        {
                          name: 'title',
                          label: 'عنوان',
                          type: 'text',
                          defaultValue: 'سوالاتی که معمولاً قبل از مراجعه پرسیده می‌شوند',
                        },
                        {
                          name: 'description',
                          label: 'توضیح',
                          type: 'textarea',
                          defaultValue:
                            'چند پاسخ کوتاه برای تصمیم‌گیری راحت‌تر قبل از رزرو نوبت یا شروع درمان.',
                          admin: {
                            rows: 4,
                          },
                        },
                        {
                          name: 'buttonLabel',
                          label: 'متن دکمه',
                          type: 'text',
                          defaultValue: 'مشاهده همه سوالات',
                        },
                        {
                          name: 'buttonUrl',
                          label: 'لینک دکمه',
                          type: 'text',
                          defaultValue: '/faqs',
                        },
                        {
                          name: 'maxItems',
                          label: 'حداکثر تعداد سوال',
                          type: 'number',
                          defaultValue: 6,
                        },
                      ],
                    },
                    {
                      label: 'ظاهر و رنگ‌ها',
                      fields: visualFields({
                        backgroundColor: '#DBCFB6',
                        textColor: '#000000',
                        mutedTextColor: '#5E554A',
                        accentColor: '#000000',
                        cardBackgroundColor: '#F8F5EE',
                        buttonBackgroundColor: '#000000',
                        buttonTextColor: '#F8F5EE',
                        borderColor: 'rgba(0,0,0,0.08)',
                      }),
                    },
                  ],
                },
              ],
            },
          ],
        },

        // --- ۸. تب CTA پایانی ---
        {
          label: 'CTA پایانی',
          fields: [
            {
              name: 'bigScrollCTA',
              label: 'CTA بزرگ پایانی',
              type: 'group',
              admin: {
                description:
                  'بخش پایانی مجهز به سیستم ماشین‌نویس چرخان متصل به فرم ارتباط با کلینیک.',
              },
              fields: [
                {
                  type: 'tabs',
                  tabs: [
                    {
                      label: 'محتوا',
                      fields: [
                        {
                          name: 'enabled',
                          label: 'نمایش این بخش',
                          type: 'checkbox',
                          defaultValue: true,
                        },
                        {
                          name: 'titles',
                          label: 'عناوین متحرک ماشین‌نویس (چرخان)',
                          type: 'array',
                          labels: {
                            singular: 'متن عنوان',
                            plural: 'متون عناوین',
                          },
                          defaultValue: [
                            { text: 'آماده شروع درمان هستید؟' },
                            { text: 'تجربه لبخندی بی‌نقص و طبیعی' },
                            { text: 'بازسازی کامل دهان با استانداردهای روز' },
                          ],
                          fields: [
                            {
                              name: 'text',
                              label: 'متن عبارات متنی',
                              type: 'text',
                              required: true,
                            },
                          ],
                        },
                        {
                          name: 'subtitle',
                          label: 'توضیح',
                          type: 'textarea',
                          defaultValue:
                            'برای دریافت مشاوره درمان، انتخاب زمان مناسب یا هماهنگی مراجعه، با کلینیک دکتر سهیل تواهن در ارتباط باشید.',
                          admin: {
                            rows: 4,
                          },
                        },
                        {
                          type: 'row',
                          fields: [
                            {
                              name: 'secondaryButtonLabel',
                              label: 'متن دکمه تماس',
                              type: 'text',
                              defaultValue: 'تماس با کلینیک',
                              admin: {
                                width: '50%',
                              },
                            },
                            {
                              name: 'secondaryButtonUrl',
                              label: 'لینک دکمه تماس',
                              type: 'text',
                              defaultValue: '/contact',
                              admin: {
                                width: '50%',
                              },
                            },
                          ],
                        },
                      ],
                    },
                    {
                      label: 'ظاهر و رنگ‌ها',
                      fields: [
                        colorField('backgroundColor', 'رنگ پس‌زمینه', '#000000'),
                        colorField('textColor', 'رنگ متن اصلی', '#F8F5EE'),
                        colorField('mutedTextColor', 'رنگ متن توضیحی', 'rgba(248,245,238,0.68)'),
                        colorField('progressColor', 'رنگ نوار پیشرفت / تاکید', '#B5A58B'),
                        colorField(
                          'secondaryButtonBackgroundColor',
                          'رنگ دکمه تماس',
                          'rgba(255,255,255,0.1)',
                        ),
                        colorField('secondaryButtonTextColor', 'رنگ متن دکمه تماس', '#F8F5EE'),
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },

        // --- ۹. تب سئو صفحه اصلی ---
        {
          label: 'سئو',
          fields: [
            {
              name: 'seo',
              label: 'سئوی صفحه اصلی',
              type: 'group',
              fields: [
                {
                  name: 'title',
                  label: 'Meta Title',
                  type: 'text',
                  defaultValue: 'دکتر سهیل تواهن | دندانپزشک زیبایی و بازسازی کامل دهان در آبادان',
                },
                {
                  name: 'description',
                  label: 'Meta Description',
                  type: 'textarea',
                  defaultValue:
                    'وب‌سایت شخصی دکتر سهیل تواهن؛ دندانپزشک زیبایی، طراحی لبخند، بازسازی کامل دهان، ایمپلنت، لمینت، کامپوزیت و درمان‌های تخصصی دندانپزشکی.',
                  admin: {
                    rows: 4,
                  },
                },
                {
                  name: 'image',
                  label: 'تصویر اشتراک‌گذاری',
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
