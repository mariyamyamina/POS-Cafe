// utils/dateFilter.js

export const applyDateFilter = (
  data,
  dateField,
  dateFrom,
  dateTo
) => {
  let filtered = [...data]

  if (dateFrom) {
    filtered = filtered.filter(
      item =>
        new Date(item[dateField]) >=
        new Date(dateFrom)
    )
  }

  if (dateTo) {
    const endDate = new Date(dateTo)
    endDate.setHours(23, 59, 59, 999)

    filtered = filtered.filter(
      item =>
        new Date(item[dateField]) <= endDate
    )
  }

  return filtered
}