export const getRequestStatus = (requestedDate, expectedDate, isCancelled) => {
  if (isCancelled) return 'Cancelled'

  if (!requestedDate || !expectedDate) return 'Pending'

  const req = new Date(requestedDate)
  const exp = new Date(expectedDate)

  if (isNaN(req) || isNaN(exp)) return 'Pending'

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  req.setHours(0, 0, 0, 0)
  exp.setHours(0, 0, 0, 0)

  if (today.getTime() === req.getTime()) return 'Pending'
  if (today > req && today < exp) return 'On the way'
  return 'Received'
}
export default getRequestStatus