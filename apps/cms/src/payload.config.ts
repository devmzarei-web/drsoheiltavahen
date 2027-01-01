import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { AppointmentRequests } from './collections/AppointmentRequests'
import { AppointmentSlots } from './collections/AppointmentSlots'
import { ContactMessages } from './collections/ContactMessages'
import { FAQs } from './collections/FAQs'
import { GalleryCases } from './collections/GalleryCases'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { PatientTestimonials } from './collections/PatientTestimonials'
import { Services } from './collections/Services'
import { SocialLinks } from './collections/SocialLinks'
import { Users } from './collections/Users'
import { Articles } from './collections/Articles'

import { AppointmentPage } from './globals/AppointmentPage'
import { ContactPage } from './globals/ContactPage'
import { FooterSettings } from './globals/FooterSettings'
import { HeaderSettings } from './globals/HeaderSettings'
import { Homepage } from './globals/Homepage'
import { SEOSettings } from './globals/SEOSettings'
import { SiteSettings } from './globals/SiteSettings'
import { ThemeSettings } from './globals/ThemeSettings'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [
    Users,
    Media,
    Pages,
    Articles,
    Services,
    GalleryCases,
    PatientTestimonials,
    AppointmentSlots,
    AppointmentRequests,
    ContactMessages,
    FAQs,
    SocialLinks,
  ],
  globals: [
    SiteSettings,
    ThemeSettings,
    HeaderSettings,
    FooterSettings,
    Homepage,
    SEOSettings,
    AppointmentPage,
    ContactPage,
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URI || process.env.MONGODB_URI || '',
  }),
  sharp,
  plugins: [],
})
