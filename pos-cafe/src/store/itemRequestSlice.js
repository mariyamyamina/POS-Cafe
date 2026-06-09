import { createSlice } from '@reduxjs/toolkit' //create redux reducers and actions
// import { itemRequestData } from '../data/itemRequestData'
import getRequestStatus from '../utils/getRequestStatus'
import { receiveItemFromRequest } from './inventorySlice'

const itemRequestSlice = createSlice({
  name: 'itemRequest',

  initialState: {
    requests: [],
  },

  reducers: {
    addRequest: (state, action) => {
      state.requests.unshift(action.payload) //adds new item at beginning
    },

    updateRequest: (state, action) => {
      const index = state.requests.findIndex(
        r => r.id === action.payload.id
      )

      if (index !== -1) {
        state.requests[index] = action.payload
      }
    },

    deleteRequest: (state, action) => {
      state.requests = state.requests.filter(
        r => r.id !== action.payload
      )
    },
  },
})

export const {
  addRequest,
  updateRequest,
  deleteRequest,
} = itemRequestSlice.actions //Makes Action available everywere

// Selectors
export const selectAllRequests = state =>
  state.itemRequest.requests

export const selectRequestById = (state, id) =>
  state.itemRequest.requests.find(
    r => r.id === id
  )

export default itemRequestSlice.reducer //connected inside store

//This does not store status , it calculates dynamically
export const selectRequestWithStatus = (state) => {
  return state.itemRequest.requests.map(req => ({
    ...req,
    status: getRequestStatus(
      req.requestedDate,
      req.expectingDelivery,
      req.isCancelled || false
    )
  }))
}


//Request becomes Received -> Inventory automatically updates
const processInventoryForRequest = (request, dispatch, inventoryItems) => {
  const status = getRequestStatus(
    request.requestedDate,
    request.expectingDelivery,
    request.isCancelled
  )

  if (status !== 'Received' || request.hasReceivedProcessed) return

  request.items.forEach(item => {
    const matched = inventoryItems.find(
      inv => inv.name === item.itemName
    )

    if (matched && item.quantity > 0) {
      dispatch(
        receiveItemFromRequest({
          itemId: matched.id,
          qty: item.quantity,
        })
      )
    }
  })

  dispatch(updateRequest({
    ...request,
    hasReceivedProcessed: true,
  }))
}

//Handles Add and Update Req in a single func
export const saveRequest = (data) => (dispatch, getState) => {
  const state = getState() //current redux state
  const inventoryItems = state.inventory?.items || []
  const existing = state.itemRequest.requests.find(
    r => r.id === data.id
  )
  const requestPayload = {
    ...data,
    hasReceivedProcessed: data.hasReceivedProcessed || false,
  }

  if (existing) {
    dispatch(updateRequest(requestPayload))
  } else {
    dispatch(addRequest(requestPayload))
  }

  processInventoryForRequest(requestPayload, dispatch, inventoryItems)
}

//connects item req and inventory req module together
export const processReceivedRequests = () => (dispatch, getState) => {
  const state = getState()
  const inventoryItems = state.inventory?.items || []

  state.itemRequest.requests.forEach(request => {
    processInventoryForRequest(request, dispatch, inventoryItems)
  })
}
