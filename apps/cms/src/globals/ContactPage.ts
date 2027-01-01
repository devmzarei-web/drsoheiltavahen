import type { Field, GlobalConfig } from 'payload'

import { publicRead } from '../access/publicRead'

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

export const ContactPage: GlobalConfig = {
  slug: 'contact-page',
  label: 'صفحه تماس با ما',
  admin: {
    group: 'صفحات سایت',
    description: 'تنظیمات محتوایی، فرم، اطلاعات تماس و ظاهر صفحه تماس با کلینیک.',
  },
  access: {
    read: publicRead,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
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
                  defaultValue: 'تماس با کلینیک',
                },
                {
                  name: 'title',
                  label: 'عنوان اصلی',
                  type: 'text',
                  defaultValue: 'برای مشاوره یا ارتباط با کلینیک پیام بگذارید',
                },
                {
                  name: 'subtitle',
                  label: 'زیرعنوان',
                  type: 'textarea',
                  defaultValue:
                    'برای مشاهده اطلاعات تماس، آدرس، ساعت کاری و راه‌های ارتباطی با دکتر سهیل تواهن از این صفحه استفاده کنید.',
                },
                {
                  name: 'image',
                  label: 'تصویر هیرو',
                  type: 'upload',
                  relationTo: 'media',
                },
				{
  name: 'imageMobile',
  label: 'تصویر هیرو موبایل',
  type: 'upload',
  relationTo: 'media',
  admin: {
    description: 'برای موبایل تصویر عمودی یا کراپ‌شده مناسب‌تر انتخاب کنید.',
  },
},
                {
                  name: 'imageAlt',
                  label: 'Alt تصویر هیرو',
                  type: 'text',
                  defaultValue: 'تماس با کلینیک دندانپزشکی دکتر تواهن',
                },
              ],
            },
          ],
        },
        {
          label: 'بخش اطلاعات تماس',
          fields: [
            {
              name: 'info',
              label: 'اطلاعات تماس صفحه',
              type: 'group',
              fields: [
                {
                  name: 'eyebrow',
                  label: 'عنوان کوچک',
                  type: 'text',
                  defaultValue: 'راه‌های ارتباطی',
                },
                {
                  name: 'title',
                  label: 'عنوان',
                  type: 'text',
                  defaultValue: 'با کلینیک دکتر تواهن در ارتباط باشید',
                },
                {
                  name: 'description',
                  label: 'توضیح',
                  type: 'textarea',
                  defaultValue:
                    'برای دریافت راهنمایی، هماهنگی مراجعه یا سوال درباره درمان‌ها، می‌توانید از طریق شماره‌های ثبت‌شده با ما در ارتباط باشید.',
                },
                {
                  name: 'showPhone',
                  label: 'نمایش شماره تماس',
                  type: 'checkbox',
                  defaultValue: true,
                },
                {
                  name: 'showWhatsapp',
                  label: 'نمایش واتساپ',
                  type: 'checkbox',
                  defaultValue: true,
                },
                {
                  name: 'showEmail',
                  label: 'نمایش ایمیل',
                  type: 'checkbox',
                  defaultValue: true,
                },
                {
                  name: 'showAddress',
                  label: 'نمایش آدرس',
                  type: 'checkbox',
                  defaultValue: true,
                },
                {
                  name: 'showWorkingHours',
                  label: 'نمایش ساعات کاری',
                  type: 'checkbox',
                  defaultValue: true,
                },
                {
                  name: 'showMapLink',
                  label: 'نمایش لینک نقشه',
                  type: 'checkbox',
                  defaultValue: true,
                },
              ],
            },
          ],
        },
        {
          label: 'فرم تماس',
          fields: [
            {
              name: 'form',
              label: 'متن‌های فرم',
              type: 'group',
              fields: [
                {
                  name: 'eyebrow',
                  label: 'عنوان کوچک فرم',
                  type: 'text',
                  defaultValue: 'درخواست مشاوره',
                },
                {
                  name: 'title',
                  label: 'عنوان فرم',
                  type: 'text',
                  defaultValue: 'پیام خود را برای کلینیک ارسال کنید',
                },
                {
                  name: 'description',
                  label: 'توضیح فرم',
                  type: 'textarea',
                  defaultValue:
                    'در متن پیام بنویسید برای چه موضوعی نیاز به مشاوره دارید. تیم کلینیک پس از بررسی، با شما تماس می‌گیرد.',
                },
                {
                  name: 'fullNameLabel',
                  label: 'لیبل نام',
                  type: 'text',
                  defaultValue: 'نام و نام خانوادگی',
                },
                {
                  name: 'fullNamePlaceholder',
                  label: 'Placeholder نام',
                  type: 'text',
                  defaultValue: 'مثلاً محمد احمدی',
                },
                {
                  name: 'phoneLabel',
                  label: 'لیبل شماره تماس',
                  type: 'text',
                  defaultValue: 'شماره تماس',
                },
                {
                  name: 'phonePlaceholder',
                  label: 'Placeholder شماره تماس',
                  type: 'text',
                  defaultValue: '09123456789',
                },
                {
                  name: 'emailLabel',
                  label: 'لیبل ایمیل',
                  type: 'text',
                  defaultValue: 'ایمیل - اختیاری',
                },
                {
                  name: 'emailPlaceholder',
                  label: 'Placeholder ایمیل',
                  type: 'text',
                  defaultValue: 'example@email.com',
                },
                {
                  name: 'messageLabel',
                  label: 'لیبل پیام',
                  type: 'text',
                  defaultValue: 'متن درخواست',
                },
                {
                  name: 'messagePlaceholder',
                  label: 'Placeholder پیام',
                  type: 'textarea',
                  defaultValue: 'لطفاً توضیح دهید برای چه موضوعی نیاز به تماس یا مشاوره دارید...',
                },
                {
                  name: 'submitButtonLabel',
                  label: 'متن دکمه ارسال',
                  type: 'text',
                  defaultValue: 'ارسال پیام',
                },
                {
                  name: 'successMessage',
                  label: 'پیام موفقیت',
                  type: 'textarea',
                  defaultValue: 'پیام شما ثبت شد. پس از بررسی، کلینیک با شما تماس می‌گیرد.',
                },
              ],
            },
          ],
        },
        {
          label: 'CTA رزرو نوبت',
          fields: [
            {
              name: 'appointmentCTA',
              label: 'دعوت به رزرو نوبت',
              type: 'group',
              fields: [
                {
                  name: 'enabled',
                  label: 'فعال باشد',
                  type: 'checkbox',
                  defaultValue: true,
                },
                {
                  name: 'eyebrow',
                  label: 'عنوان کوچک',
                  type: 'text',
                  defaultValue: 'نیاز به زمان مراجعه دارید؟',
                },
                {
                  name: 'title',
                  label: 'عنوان',
                  type: 'text',
                  defaultValue:
                    'اگر زمان مشخص برای مراجعه می‌خواهید، از صفحه رزرو نوبت استفاده کنید',
                },
                {
                  name: 'description',
                  label: 'توضیح',
                  type: 'textarea',
                  defaultValue:
                    'فرم تماس برای مشاوره و ارتباط کلی است. برای انتخاب زمان مراجعه، وارد صفحه رزرو نوبت شوید.',
                },
                {
                  name: 'buttonLabel',
                  label: 'متن دکمه',
                  type: 'text',
                  defaultValue: 'رفتن به رزرو نوبت',
                },
                {
                  name: 'buttonUrl',
                  label: 'لینک دکمه',
                  type: 'text',
                  defaultValue: '/appointment',
                },
              ],
            },
          ],
        },
        {
          label: 'ظاهر صفحه',
          fields: [
            {
              name: 'visual',
              label: 'رنگ‌ها و ظاهر',
              type: 'group',
              fields: [
                colorField('backgroundColor', 'رنگ پس‌زمینه صفحه', '#F9F5ED'),
                colorField('infoBackgroundColor', 'رنگ باکس اطلاعات تماس', '#FFF8EF'),
                colorField('formBackgroundColor', 'رنگ باکس فرم', '#11100E'),
                colorField('textColor', 'رنگ متن اصلی روشن', '#11100E'),
                colorField('mutedTextColor', 'رنگ متن توضیحی روشن', '#7E6A52'),
                colorField('formTextColor', 'رنگ متن فرم', '#F9F5ED'),
                colorField('formMutedTextColor', 'رنگ متن توضیحی فرم', '#DACFB6'),
                colorField('accentColor', 'رنگ تاکید', '#B89C82'),
                colorField('inputBackgroundColor', 'رنگ پس‌زمینه input', '#FFFFFF14'),
                colorField('inputBorderColor', 'رنگ border input', '#FFFFFF1A'),
                colorField('buttonBackgroundColor', 'رنگ دکمه فرم', '#F9F5ED'),
                colorField('buttonTextColor', 'رنگ متن دکمه فرم', '#11100E'),
                colorField('ctaBackgroundColor', 'رنگ باکس CTA', '#DACFB6'),
                colorField('ctaButtonBackgroundColor', 'رنگ دکمه CTA', '#11100E'),
                colorField('ctaButtonTextColor', 'رنگ متن دکمه CTA', '#F9F5ED'),
              ],
            },
          ],
        },
      ],
    },
  ],
}
