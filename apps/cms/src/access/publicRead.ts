import type { Access } from 'payload'

export const publicRead: Access = () => true

export const publishedOrAdmin: Access = ({ req }) => {
  if (req.user) return true

  return {
    status: {
      equals: 'published',
    },
  }
}

export const adminOnly: Access = ({ req }) => {
  return Boolean(req.user)
}

export const availableSlotsOrAdmin: Access = ({ req }) => {
  if (req.user) return true

  return {
    status: {
      equals: 'available',
    },
  }
}
