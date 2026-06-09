export const itemRequestData = [
  { id: 'REQ-00012', subject: 'Request for Coffee Beans',        requestedBy: 'Mariyam Yamina', requestedDate: '04 June 2026\n09:15 AM', expectingDelivery: '08 June 2026', status: 'Pending'   },
  { id: 'REQ-00011', subject: 'Request for Milk and Cream',       requestedBy: 'Malasri',  requestedDate: '04 June 2026\n04:30 PM', expectingDelivery: '08 June 2026', status: 'On the way' },
  { id: 'REQ-00010', subject: 'Request for Disposable Cups',      requestedBy: 'Nivethitha CL',  requestedDate: '04 June 2026\n11:05 AM', expectingDelivery: '08 June 2026', status: 'Received'   },
  { id: 'REQ-00009', subject: 'Request for Sugar and Sweeteners', requestedBy: 'Mathi',    requestedDate: '04 June 2026\n03:45 PM', expectingDelivery: '08 June 2026', status: 'Pending'   },
  { id: 'REQ-00008', subject: 'Request for Teabags',              requestedBy: 'Kalai Selvi',   requestedDate: '04 June 2026\n10:20 AM', expectingDelivery: '08 June 2026', status: 'On the way' },
  { id: 'REQ-00007', subject: 'Request for Chocolate Syrup',      requestedBy: 'Nasrin Fargana',  requestedDate: '03 June 2026\n02:10 PM', expectingDelivery: '18 June 2026', status: 'Received'   },
  { id: 'REQ-00006', subject: 'Request for Paper Napkins',        requestedBy: 'Gayathri',  requestedDate: '03 June 2026\n09:50 AM', expectingDelivery: '09 June 2026', status: 'Cancelled'  },
  { id: 'REQ-00005', subject: 'Request for Straws',               requestedBy: 'Sai Sathya',  requestedDate: '03 June 2026\n01:30 PM', expectingDelivery: '09 June 2026', status: 'On the way' },
  { id: 'REQ-00004', subject: 'Request for Vanilla Syrup',        requestedBy: 'Evangelin',  requestedDate: '03 June 2026\n05:25 PM', expectingDelivery: '09 June 2026', status: 'Pending'   },
  { id: 'REQ-00003', subject: 'Request for Oat Milk',             requestedBy: 'Ezhilmathi',   requestedDate: '03 June 2026\n10:00 AM', expectingDelivery: '10 June 2026', status: 'Received'   },
  { id: 'REQ-00002', subject: 'Request for Espresso Pods',        requestedBy: 'Fathima Safa',    requestedDate: '02 June 2026\n08:30 AM', expectingDelivery: '10 June 2026', status: 'Received'   },
  { id: 'REQ-00001', subject: 'Request for Cleaning Supplies',    requestedBy: 'Annie Mistica',   requestedDate: '02 June 2026\n03:00 PM', expectingDelivery: '10 June 2026', status: 'Cancelled'  },
]

export const requesters = [
  'Mariyam Yamina', 'Malasri', 'Nivethitha CL', 'Mathi',
  'Kalai Selvi',   'Nasrin Fargana', 'Gayathri', 'Sai Sathya',
  'Evangelin',  'Ezhilmathi',  'Fathima Safa',   'Annie Mistica',
]

export const STATUS_STYLES = {
  'Pending':    { bg: '#fef9c3', color: '#a16207', border: '#fde047' },
  'On the way': { bg: '#dbeafe', color: '#1d4ed8', border: '#93c5fd' },
  'Received':   { bg: '#dcfce7', color: '#15803d', border: '#86efac' },
  'Cancelled':  { bg: '#fee2e2', color: '#b91c1c', border: '#fca5a5' },
}
