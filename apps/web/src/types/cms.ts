export type Media = {
  id?: string
  createdAt?: string
  updatedAt?: string
  alt?: string
  caption?: string
  filename?: string
  mimeType?: string
  filesize?: number
  width?: number
  height?: number
  url?: string
}

export type CollectionResponse<T> = {
  docs: T[]
  totalDocs?: number
  limit?: number
  totalPages?: number
  page?: number
  pagingCounter?: number
  hasPrevPage?: boolean
  hasNextPage?: boolean
  prevPage?: number | null
  nextPage?: number | null
}

export type Relation<T> = string | T

export type SocialLink = {
  id: string
  createdAt?: string
  updatedAt?: string
  title?: string
  platform?: 'instagram' | 'whatsapp' | 'telegram' | 'youtube' | 'linkedin' | 'aparat' | 'other'
  url?: string
  active?: boolean
  order?: number
}

export type ArticleBlockFAQ = {
  id?: string
  question: string
  answer: string
}

export type ArticleBlockMediaItem = {
  id?: string
  mediaType: 'image' | 'video' | string
  file: Relation<Media>
}

export type ArticleBlockCard = {
  id?: string
  title: string
  description: string
}

export type ArticleBlock = {
  id?: string
  blockType: 'textSection' | 'mediaSection' | 'glassCardsSection' | string
  title?: string
  subtitle?: string
  body?: string
  caption?: string
  faqs?: ArticleBlockFAQ[]
  mediaItems?: ArticleBlockMediaItem[]
  cards?: ArticleBlockCard[]
}

export type ArticleVisual = {
  backgroundColor?: string
  surfaceColor?: string
  textColor?: string
  mutedTextColor?: string
  accentColor?: string
}

export type Article = {
  id: string
  createdAt?: string
  updatedAt?: string
  title: string
  slug: string
  hero?: {
    eyebrow?: string
    title?: string
    subtitle?: string
    image?: Relation<Media> | null
    imageMobile?: Relation<Media> | null
  }
  articleBlocks?: ArticleBlock[]
  visual?: ArticleVisual
  seo?: {
    title?: string
    description?: string
    image?: Relation<Media> | null
  }
}

export type ContactMessageStatus = 'new' | 'in-review' | 'contacted' | 'closed'

export type ContactMessage = {
  id: string
  createdAt?: string
  updatedAt?: string
  fullName: string
  phone: string
  email?: string
  message: string
  status: ContactMessageStatus
  adminNote?: string
}

export type ServiceGroup = 'standard' | 'full-mouth-reconstruction'

export type Service = {
  id: string
  createdAt?: string
  updatedAt?: string
  title?: string
  slug?: string
  shortDescription?: string
  serviceGroup?: ServiceGroup
  isAesthetic?: boolean
  showOnHomepage?: boolean
  status?: 'published' | 'draft'
  order?: number
  heroImage?: Media
  icon?: Media
  linkedArticle?: Relation<Article> | null
  intro?: {
    eyebrow?: string
    title?: string
    description?: string
    image?: Media
  }
  benefits?: {
    id?: string
    title?: string
    description?: string
  }[]
  steps?: {
    id?: string
    title?: string
    description?: string
  }[]
  gallery?: {
    id?: string
    image?: Media
    caption?: string
  }[]
  faq?: {
    id?: string
    question?: string
    answer?: string
  }[]
  cta?: {
    eyebrow?: string
    title?: string
    description?: string
    primaryButtonLabel?: string
    primaryButtonUrl?: string
    secondaryButtonLabel?: string
    secondaryButtonUrl?: string
  }
  visual?: {
    backgroundColor?: string
    surfaceColor?: string
    textColor?: string
    mutedTextColor?: string
    accentColor?: string
    darkSectionBackgroundColor?: string
    darkSectionTextColor?: string
    backgroundEffect?: 'none' | 'particles'
  }
  seo?: {
    title?: string
    description?: string
    image?: Media
  }
}

export type SiteSettings = {
  brand?: {
    clinicName?: string
    englishName?: string
    professionalTitle?: string
    logo?: Media
    darkLogo?: Media
    favicon?: Media
  }
  contact?: {
    phone?: string
    emergencyPhone?: string
    whatsapp?: string
    email?: string
    address?: string
    mapLink?: string
    workingHours?: string
  }
}

export type ThemeSettings = {
  preset?: string
  colors?: {
    primary?: string
    secondary?: string
    accent?: string
    background?: string
    surface?: string
    text?: string
    mutedText?: string
    headerText?: string
    button?: string
    buttonText?: string
    energy?: string
    energySoft?: string
    glow?: string
  }
  typography?: {
    bodyFont?: 'iransansx' | 'yekanbakh' | 'vazirmatn'
    displayFont?: 'iransansx' | 'yekanbakh' | 'vazirmatn'
    accentFont?: 'btitr' | 'yekanbakh' | 'iransansx'
  }
}

export type NavigationChild = {
  id?: string
  label?: string
  url?: string
}

export type NavigationItem = {
  id?: string
  label?: string
  url?: string
  hasDropdown?: boolean
  childrenSource?: 'manual' | 'services'
  children?: NavigationChild[]
}

export type HeaderSettings = {
  mode?: 'transparent' | 'light' | 'dark'
  layout?: 'brand-nav-right-actions-left'
  maxWidth?: 'wide' | 'full'
  showBrandText?: boolean
  brandSubtitle?: string
  showPhone?: boolean
  showSocialLinks?: boolean
  showAppointmentButton?: boolean
  appointmentButtonLabel?: string
  appointmentButtonUrl?: string
  navigation?: NavigationItem[]
}

export type FooterSettings = {
  description?: string
  showSocialLinks?: boolean
  showWorkingHours?: boolean
  legalText?: string
  quickLinks?: {
    id?: string
    label?: string
    url?: string
  }[]
  backgroundColor?: string
  surfaceColor?: string
  textColor?: string
  mutedTextColor?: string
  headingColor?: string
  linkColor?: string
  linkHoverColor?: string
  accentColor?: string
  borderColor?: string
  logoBoxBackgroundColor?: string
  bottomTextColor?: string
}

export type HomeSectionVisual = {
  backgroundColor?: string
  textColor?: string
  mutedTextColor?: string
  accentColor?: string
  cardBackgroundColor?: string
  buttonBackgroundColor?: string
  buttonTextColor?: string
  borderColor?: string
}

export type HomeTextSection = HomeSectionVisual & {
  enabled?: boolean
  eyebrow?: string
  title?: string
  description?: string
  buttonLabel?: string
  buttonUrl?: string
  image?: Media
  imageMobile?: Media
  imageAlt?: string
  maxItems?: number
}

export type HomeToggleSection = HomeTextSection

export type HomeServicesSection = HomeSectionVisual & {
  enabled?: boolean
  eyebrow?: string
  title?: string
  description?: string
  layout?: 'horizontal' | 'grid'
  maxItems?: number
  buttonLabel?: string
}

export type HomeTestimonialsSection = HomeSectionVisual & {
  enabled?: boolean
  eyebrow?: string
  title?: string
  description?: string
  layout?: 'horizontal' | 'grid'
  maxItems?: number
}

export type HomeBigScrollCTA = {
  enabled?: boolean
  title?: string
  subtitle?: string
  primaryButtonLabel?: string
  primaryButtonUrl?: string
  secondaryButtonLabel?: string
  secondaryButtonUrl?: string
  backgroundColor?: string
  textColor?: string
  mutedTextColor?: string
  progressColor?: string
  primaryButtonBackgroundColor?: string
  primaryButtonTextColor?: string
  secondaryButtonBackgroundColor?: string
  secondaryButtonTextColor?: string
}

export type Homepage = {
  hero?: {
    imageDesktop?: Media
    imageMobile?: Media
    heroTitle?: string
    heroSubtitle?: string
    heroSubtitleColor?: string
    heroTitleColor?: string
    heroDescription?: string
    heroDescriptionColor?: string
    hiddenH1?: string
    imageAlt?: string
    buttonLabel?: string
    buttonUrl?: string
    showButton?: boolean
    buttonBackgroundColor?: string
    buttonTextColor?: string
  }
  fullMouthSection?: HomeTextSection
  mainServicesSection?: HomeServicesSection
  aestheticServicesSection?: HomeServicesSection
  specialtyServicesSection?: HomeServicesSection
  generalServicesSection?: HomeServicesSection
  gallerySection?: HomeTextSection
  testimonialsSection?: HomeTestimonialsSection
  faqSection?: HomeTextSection
  bigScrollCTA?: HomeBigScrollCTA
  seo?: {
    title?: string
    description?: string
    image?: Media
  }
}

export type PageSection = {
  id?: string
  layout?: 'featured' | 'split' | 'card' | 'dark-card' | 'quote'
  eyebrow?: string
  title?: string
  description?: string
  image?: Media
  imageAlt?: string
  buttonLabel?: string
  buttonUrl?: string
}

export type Page = {
  id: string
  createdAt?: string
  updatedAt?: string
  title?: string
  slug?: string
  template?: 'standard' | 'about-doctor' | 'clinic' | 'services' | 'gallery' | 'appointment' | 'contact' | 'faqs'
  hero?: {
    eyebrow?: string
    title?: string
    subtitle?: string
    image?: Media
    imageMobile?: Media
    imageAlt?: string
  }
  sections?: PageSection[]
  cta?: {
    enabled?: boolean
    eyebrow?: string
    title?: string
    description?: string
    primaryButtonLabel?: string
    primaryButtonUrl?: string
    secondaryButtonLabel?: string
    secondaryButtonUrl?: string
  }
  visual?: {
    backgroundColor?: string
    surfaceColor?: string
    darkBackgroundColor?: string
    textColor?: string
    mutedTextColor?: string
    accentColor?: string
    borderColor?: string
  }
  status?: 'published' | 'draft'
  seo?: {
    title?: string
    description?: string
    image?: Media
    canonical?: string
  }
}


export type GalleryCase = {
  id: string
  createdAt?: string
  updatedAt?: string
  title?: string
  slug?: string
  service?: Relation<Service>
  mainImage?: Media
  beforeImage?: Media
  afterImage?: Media
  description?: string
  patientConsent?: boolean
  featured?: boolean
  status?: 'published' | 'draft'
  order?: number
}

export type PatientTestimonial = {
  id: string
  createdAt?: string
  updatedAt?: string
  fullName?: string
  slug?: string
  treatmentTitle?: string
  shortSummary?: string
  video?: Relation<Media> | null
  coverImage?: Relation<Media> | null
  linkedArticle?: Relation<Article> | null
  quote?: string
  rating?: number
  order?: number
  status?: 'published' | 'draft'
  avatar?: Media
  avatarAlt?: string
  visual?: {
    backgroundColor?: string
    textColor?: string
    mutedTextColor?: string
    accentColor?: string
    borderColor?: string
  }
}

export type FAQ = {
  id: string
  createdAt?: string
  updatedAt?: string
  question?: string
  answer?: string
  category?: string
  order?: number
  status?: 'published' | 'draft'
}

export type AppointmentSlot = {
  id: string
  createdAt?: string
  updatedAt?: string
  dateTime?: string
  jalaliDisplay?: string
  service?: Relation<Service>
  status?: 'available' | 'pending' | 'reserved' | 'blocked'
  capacity?: number
  reservedCount?: number
  adminNote?: string
}

export type AppointmentRequest = {
  id: string
  createdAt?: string
  updatedAt?: string
  fullName?: string
  phone?: string
  email?: string
  requestType?: 'appointment' | 'treatment-consultation' | 'full-mouth-review'
  service?: Relation<Service>
  slot?: Relation<AppointmentSlot>
  preferredDateTime?: string
  sourcePage?: string
  message?: string
  status?: 'new' | 'pending' | 'contacted' | 'scheduled' | 'completed' | 'rejected' | 'cancelled'
  priority?: 'normal' | 'important' | 'urgent'
  adminNote?: string
}

export type AppointmentPageSettings = {
  hero?: {
    eyebrow?: string
    title?: string
    subtitle?: string
    image?: Media
    imageMobile?: Media
    imageAlt?: string
  }
  guide?: {
    eyebrow?: string
    title?: string
    description?: string
    steps?: {
      id?: string
      title?: string
      description?: string
    }[]
  }
  form?: {
    eyebrow?: string
    title?: string
    description?: string
    requestTypeLabel?: string
    requestTypePlaceholder?: string
    fullNameLabel?: string
    fullNamePlaceholder?: string
    phoneLabel?: string
    phonePlaceholder?: string
    emailLabel?: string
    emailPlaceholder?: string
    serviceLabel?: string
    servicePlaceholder?: string
    slotLabel?: string
    noServiceMessage?: string
    noSlotsMessage?: string
    preferredDateTimeLabel?: string
    preferredDateTimePlaceholder?: string
    messageLabel?: string
    messagePlaceholder?: string
    submitButtonLabel?: string
    successMessage?: string
  }
  visual?: {
    backgroundColor?: string
    guideBackgroundColor?: string
    formBackgroundColor?: string
    textColor?: string
    mutedTextColor?: string
    formTextColor?: string
    formMutedTextColor?: string
    accentColor?: string
    inputBackgroundColor?: string
    inputBorderColor?: string
    buttonBackgroundColor?: string
    buttonTextColor?: string
    selectedSlotBackgroundColor?: string
    selectedSlotTextColor?: string
    successBackgroundColor?: string
    successTextColor?: string
    successBorderColor?: string
    successIconColor?: string
  }
}

export type ContactPageSettings = {
  hero?: {
    eyebrow?: string
    title?: string
    subtitle?: string
    image?: Media
    imageMobile?: Media
    imageAlt?: string
  }
  info?: {
    eyebrow?: string
    title?: string
    description?: string
    showPhone?: boolean
    showWhatsapp?: boolean
    showEmail?: boolean
    showAddress?: boolean
    showWorkingHours?: boolean
    showMapLink?: boolean
  }
  form?: {
    eyebrow?: string
    title?: string
    description?: string
    fullNameLabel?: string
    fullNamePlaceholder?: string
    phoneLabel?: string
    phonePlaceholder?: string
    emailLabel?: string
    emailPlaceholder?: string
    messageLabel?: string
    messagePlaceholder?: string
    submitButtonLabel?: string
    successMessage?: string
  }
  appointmentCTA?: {
    enabled?: boolean
    eyebrow?: string
    title?: string
    description?: string
    buttonLabel?: string
    buttonUrl?: string
  }
  visual?: {
    backgroundColor?: string
    infoBackgroundColor?: string
    formBackgroundColor?: string
    textColor?: string
    mutedTextColor?: string
    formTextColor?: string
    formMutedTextColor?: string
    accentColor?: string
    inputBackgroundColor?: string
    inputBorderColor?: string
    buttonBackgroundColor?: string
    buttonTextColor?: string
    ctaBackgroundColor?: string
    ctaButtonBackgroundColor?: string
    ctaButtonTextColor?: string
  }
}
