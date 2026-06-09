// src/utils/dateTime.js

export const getCurrentDateTime = () => {
  const now = new Date()

  return {
    dateStr: now.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }),

    dayStr: now.toLocaleDateString('en-GB', {
      weekday: 'long',
    }),

    timeStr: now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    }),
  }
}


export const formatDate = (date) => {
  if(!date) return ''
  return new Date(date).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}