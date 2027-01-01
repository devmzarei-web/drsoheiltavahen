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

export const AppointmentPage: GlobalConfig = {
  slug: 'appointment-page',
  label: 'صفحه رزرو نوبت',
  access: {
    read: publicRead,
  },
  admin: {
    group: 'صفحات سایت',
    description: 'تنظیمات متن، ظاهر و راهنمای صفحه رزرو نوبت.',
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
                  defaultValue: 'رزرو نوبت',
                },
                {
                  name: 'title',
                  label: 'عنوان اصلی',
                  type: 'text',
                  defaultValue: 'رزرو نوبت دندانپزشکی',
                },
                {
                  name: 'subtitle',
                  label: 'توضیح زیر عنوان',
                  type: 'textarea',
                  defaultValue:
                    'خدمت موردنظر و زمان مناسب خود را انتخاب کنید تا درخواست نوبت شما برای بررسی ادمین ثبت شود.',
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
                  defaultValue: 'رزرو نوبت کلینیک دندانپزشکی دکتر تواهن',
                },
              ],
            },
          ],
        },
        {
          label: 'راهنمای نوبت‌دهی',
          fields: [
            {
              name: 'guide',
              label: 'راهنمای سمت راست صفحه',
              type: 'group',
              fields: [
                {
                  name: 'eyebrow',
                  label: 'عنوان کوچک',
                  type: 'text',
                  defaultValue: 'درخواست نوبت',
                },
                {
                  name: 'title',
                  label: 'عنوان راهنما',
                  type: 'text',
                  defaultValue: 'زمان مناسب مراجعه خود را انتخاب کنید',
                },
                {
                  name: 'description',
                  label: 'توضیح راهنما',
                  type: 'textarea',
                  defaultValue:
                    'زمان‌های نمایش‌داده‌شده توسط ادمین کلینیک تعریف می‌شوند. ثبت درخواست به معنی تایید نهایی نیست؛ پس از بررسی، کلینیک برای هماهنگی با شما تماس می‌گیرد.',
                },
                {
                  name: 'steps',
                  label: 'مراحل راهنما',
                  type: 'array',
                  defaultValue: [
                    {
                      title: 'انتخاب خدمت',
                      description:
                        'ابتدا درمان موردنظر خود را انتخاب کنید تا زمان‌های مرتبط نمایش داده شوند.',
                    },
                    {
                      title: 'انتخاب زمان',
                      description: 'فقط زمان‌های آزاد و قابل انتخاب در فرم نمایش داده می‌شوند.',
                    },
                    {
                      title: 'تایید توسط کلینیک',
                      description:
                        'پس از ثبت، درخواست توسط ادمین بررسی می‌شود و تایید نهایی با تماس انجام می‌شود.',
                    },
                  ],
                  fields: [
                    {
                      name: 'title',
                      label: 'عنوان مرحله',
                      type: 'text',
                      required: true,
                    },
                    {
                      name: 'description',
                      label: 'توضیح مرحله',
                      type: 'textarea',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'متن‌های فرم',
          fields: [
            {
              name: 'form',
              label: 'فرم رزرو نوبت',
              type: 'group',
              fields: [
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
                  label: 'لیبل شماره موبایل',
                  type: 'text',
                  defaultValue: 'شماره موبایل',
                },
                {
                  name: 'phonePlaceholder',
                  label: 'Placeholder شماره موبایل',
                  type: 'text',
                  defaultValue: '09123456789',
                },
                {
                  name: 'serviceLabel',
                  label: 'لیبل خدمت',
                  type: 'text',
                  defaultValue: 'خدمت موردنظر',
                },
                {
                  name: 'servicePlaceholder',
                  label: 'متن گزینه انتخاب خدمت',
                  type: 'text',
                  defaultValue: 'انتخاب کنید',
                },
                {
                  name: 'slotLabel',
                  label: 'لیبل زمان‌ها',
                  type: 'text',
                  defaultValue: 'زمان‌های آزاد',
                },
                {
                  name: 'noServiceMessage',
                  label: 'پیام قبل از انتخاب خدمت',
                  type: 'textarea',
                  defaultValue: 'ابتدا خدمت موردنظر را انتخاب کنید.',
                },
                {
                  name: 'noSlotsMessage',
                  label: 'پیام نبود زمان آزاد',
                  type: 'textarea',
                  defaultValue: 'فعلاً زمان آزادی برای این خدمت ثبت نشده است.',
                },
                {
                  name: 'messageLabel',
                  label: 'لیبل توضیحات بیمار',
                  type: 'text',
                  defaultValue: 'توضیحات بیمار',
                },
                {
                  name: 'messagePlaceholder',
                  label: 'Placeholder توضیحات بیمار',
                  type: 'textarea',
                  defaultValue: 'اگر توضیح خاصی درباره شرایط مراجعه یا درمان دارید بنویسید...',
                },
                {
                  name: 'submitButtonLabel',
                  label: 'متن دکمه ثبت',
                  type: 'text',
                  defaultValue: 'ثبت درخواست نوبت',
                },
                {
                  name: 'successMessage',
                  label: 'پیام موفقیت پیش‌فرض',
                  type: 'textarea',
                  defaultValue: 'درخواست نوبت شما ثبت شد. پس از بررسی، کلینیک با شما تماس می‌گیرد.',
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
                colorField('guideBackgroundColor', 'رنگ باکس راهنما', '#FFF8EF'),
                colorField('formBackgroundColor', 'رنگ باکس فرم', '#11100E'),
                colorField('textColor', 'رنگ متن اصلی روشن', '#11100E'),
                colorField('mutedTextColor', 'رنگ متن توضیحی روشن', '#7E6A52'),
                colorField('formTextColor', 'رنگ متن فرم', '#F9F5ED'),
                colorField('formMutedTextColor', 'رنگ متن توضیحی فرم', '#DACFB6'),
                colorField('accentColor', 'رنگ تاکید', '#B89C82'),
                colorField('inputBackgroundColor', 'رنگ پس‌زمینه input', '#FFFFFF14'),
                colorField('inputBorderColor', 'رنگ border input', '#FFFFFF1A'),
                colorField('buttonBackgroundColor', 'رنگ دکمه ثبت', '#F9F5ED'),
                colorField('buttonTextColor', 'رنگ متن دکمه ثبت', '#11100E'),
                colorField('selectedSlotBackgroundColor', 'رنگ زمان انتخاب‌شده', '#F8F5EE'),
                colorField('selectedSlotTextColor', 'رنگ متن زمان انتخاب‌شده', '#000000'),
                colorField('successBackgroundColor', 'رنگ پس‌زمینه پیام موفقیت', '#F8F5EE'),
                colorField('successTextColor', 'رنگ متن پیام موفقیت', '#000000'),
                colorField('successBorderColor', 'رنگ کادر پیام موفقیت', 'rgba(181,165,139,0.48)'),
                colorField('successIconColor', 'رنگ آیکون پیام موفقیت', '#047857'),
              ],
            },
          ],
        },
      ],
    },
  ],
}
