import type { CollectionAfterChangeHook, CollectionBeforeChangeHook } from 'payload'

type RelationValue = string | number | { id?: string | number } | null | undefined

const getRelationId = (value: RelationValue) => {
  if (!value) return null
  if (typeof value === 'string') return value
  if (typeof value === 'number') return String(value)
  if (value.id) return String(value.id)

  return null
}

export const validateAppointmentSlot: CollectionBeforeChangeHook = async ({
  data,
  originalDoc,
  req,
  operation,
}) => {
  const slotId = getRelationId(data?.slot)
  if (!slotId) return data

  const originalSlotId = getRelationId(originalDoc?.slot)
  const isSameSlot = originalSlotId === slotId

  if (operation === 'update' && isSameSlot) {
    return data
  }

  const slot = await req.payload.findByID({
    collection: 'appointment-slots' as any,
    id: slotId,
    depth: 0,
  })

  if (slot.status !== 'available') {
    throw new Error('این زمان دیگر قابل رزرو نیست.')
  }

  return data
}

export const syncAppointmentSlotStatus: CollectionAfterChangeHook = async ({
  doc,
  previousDoc,
  req,
  operation,
}) => {
  const slotId = getRelationId(doc?.slot)
  if (!slotId) return doc

  const previousStatus = previousDoc?.status
  const currentStatus = doc?.status

  if (operation === 'update' && previousStatus === currentStatus) {
    return doc
  }

  if (currentStatus === 'approved') {
    await req.payload.update({
      collection: 'appointment-slots' as any,
      id: slotId,
      data: {
        status: 'reserved',
        reservedCount: 1,
      },
      depth: 0,
    })

    return doc
  }

  if (currentStatus === 'new' || currentStatus === 'pending') {
    await req.payload.update({
      collection: 'appointment-slots' as any,
      id: slotId,
      data: {
        status: 'pending',
      },
      depth: 0,
    })

    return doc
  }

  if (currentStatus === 'rejected' || currentStatus === 'cancelled') {
    await req.payload.update({
      collection: 'appointment-slots' as any,
      id: slotId,
      data: {
        status: 'available',
        reservedCount: 0,
      },
      depth: 0,
    })
  }

  return doc
}
