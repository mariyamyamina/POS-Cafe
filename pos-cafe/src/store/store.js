import { configureStore, combineReducers } from '@reduxjs/toolkit'

import inventoryReducer from './inventorySlice'
import itemRequestReducer from './itemRequestSlice'
import salesReducer from './salesSlice'

import {
  persistStore,
  persistReducer
} from 'redux-persist'

import storage from 'redux-persist/lib/storage'

/* 1. Combine all reducers */
const rootReducer = combineReducers({
  inventory: inventoryReducer,
  itemRequest: itemRequestReducer,
  sales : salesReducer 
})

/* 2. Persist config */
const persistConfig = {
  key: 'root',
  storage,
}

/* 3. Wrap ROOT reducer (IMPORTANT) */
const persistedReducer = persistReducer(persistConfig, rootReducer)

/* 4. Create store */
export const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
})

/* 5. Persistor */
export const persistor = persistStore(store)