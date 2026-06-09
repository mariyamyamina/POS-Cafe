import {createSlice} from '@reduxjs/toolkit'

const salesSlice = createSlice({
    name : 'sales',
    initialState :{
        transactions:[],
    },

    reducers:{
        addSaleTransaction : (state , action) =>{
            state.transactions.unshift(action.payload)
            
            
        },

        clearSales:(state) =>{
            state.transactions = []
        },
        removeEmptyBills:(state)=>{
            state.transactions = state.transactions.filter(
                sale => sale.totalAmount > 0
            )
        }
    }
})

export const {addSaleTransaction, clearSales , removeEmptyBills} = salesSlice.actions

export const selectAllSales = state => state.sales.transactions

export default salesSlice.reducer