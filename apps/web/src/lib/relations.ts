export const getRelationId = <T extends { id?: string }>(relation?: string | T | null) => {
  if (!relation) return ''

  if (typeof relation === 'string') {
    return relation
  }

  return relation.id || ''
}