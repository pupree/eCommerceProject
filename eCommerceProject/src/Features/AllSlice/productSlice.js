import { createSlice } from '@reduxjs/toolkit';
import {ToastSucess, ToastError, infoToast} from "../../helpers/Toast"
import { act } from 'react';

const initialState = {
  cart: [],
  totalPrice: 0,
  totalItem: 0,
}

export const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    addToCart: (state, action) =>{
      const indexNumber =  state.cart.findIndex((item)=>{
       return item._id === action.payload._id;
      });
        if(indexNumber >= 0){
          state.cart[indexNumber].quantity += 1;
          infoToast(`${action.payload.name} again add to cart`);
          localStorage.setItem("cartItem", JSON.stringify(state.cart))
        }else{
          state.cart.push({...action.payload, quantity: 1});
          ToastSucess(`${action.payload.name} is add to cart`);
          localStorage.setItem("cartItem", JSON.stringify(state.cart))
        }   
    } ,
    removeCart : (state, action) =>{
      const containCartItem = state.cart.filter((item)=>{
        return item._id !== action.payload._id;
      });
      state.cart = containCartItem;
      localStorage.setItem("cartItem", JSON.stringify(state.cart));
      ToastError(`${action.payload.name} is removed`)
    },
    incrementCartItem: (state, action) =>{
      const findItem = state.cart.findIndex((item) =>{
        return item.id == action.payload._id;
      })
      state.cart[findItem].quantity += 1;
      localStorage.setItem("cartItem", JSON.stringify(state.cart));
      infoToast(`Again added ${action.payload.name}`)
    },
    decrementCartItem: (state, action) =>{
      const findIndex = state.cart.findIndex((item) =>{
        return item._id == action.payload._id
      });
      if (state.cart[findIndex].quantity > 1)
        {
          state.cart[findIndex].quantity -= 1;
          localStorage.setItem("cartItem", JSON.stringify(state.cart));
          infoToast(`Item ${action.payload.name}`)
      } 
    },
    getTotal:(state, action) =>{
     const reducecartItem = state.cart.reduce((initialItem, item) => {const{price, quantity} = item;
      let totalPrice = price * quantity;
      initialItem.allprice = totalPrice;
      initialItem.allquantity += quantity;
      return initialItem;
      },
      {allprice : 0, allquantity : 0});
      
      state.totalPrice = reducecartItem.allprice;
      state.totalItem = reducecartItem.allquantity;
     
    }
  },
})

// Action creators are generated for each case reducer function
export const { addToCart, removeCart, incrementCartItem, decrementCartItem, getTotal } = productSlice.actions

export default productSlice.reducer;

 





