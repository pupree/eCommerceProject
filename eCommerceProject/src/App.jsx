/* eslint-disable no-unused-vars */
import React from 'react';
import {
  createRoutesFromElements,
  createBrowserRouter,
  Route,
  RouterProvider,
} from "react-router-dom";
import Homepage from './Pages/Home/Index';
import {RootMainLayOut} from "./Components/RootLayout/RootMainLayOut";
import ProductPage from "./Pages/Product/Index";
import ProductDetails from "./Pages/ProductDetails/Index";
import Login from "./Pages/Auth/Login/Login";
import WishList from "./Pages/WhishList/Index"; 
import AddToCart from "./Pages/AddToCart/AddToCart";
import MyAcount from "./Pages/MyAccount/Index";
import About from "./Pages/About/Index";
import Contact from "./Pages/Contact/Contact"; 
import Error from "./Pages/Error/Index";
import SignUP from "./Pages/SignUP/Index";
import ForgotPassword from "./Pages/ForgotPassword/Index";
import ResetPassword from "./Pages/RessetPassword/Index";
import Otp from "./Pages/OtpVerify/Index";
import Checkout from "./Pages/CheckOut/CheckOut";
import PaymentSuccess from "./Pages/PaymentSuccess/PaymentSuccess"



const router = createBrowserRouter(
  createRoutesFromElements(
    <Route>
      <Route path="/" element={<RootMainLayOut />}>
        <Route index element={<Homepage />}></Route>
        <Route path="/product" element={<ProductPage />}></Route>
        <Route path="/productdetails/:id" element={<ProductDetails />}></Route>
        <Route path="/productdetails" element={<ProductPage />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/wishlist" element={<WishList />}></Route>
        <Route path="/addtocart" element={<AddToCart />}></Route>
        <Route path="/myacount" element={<MyAcount />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
        <Route path="*" element={<Error />}></Route>
        <Route path="/singup" element={<SignUP />}></Route>
        <Route path="/forgotpassword" element={<ForgotPassword />} />
        <Route path="/resetpassword/:email" element={<ResetPassword />} />
        <Route path="/verifyotp/:email" element={<Otp />} />
        <Route path="/checkout" element={<Checkout/>} />
        <Route path="/paymentSucess" element={<PaymentSuccess/>} />
      </Route>
      {/* <Route path="/home" element={"This is home page"} />
      <Route path="/" element={<Homepage />} /> */}
    </Route>
  )
)

const App = () => {
  return (
    <RouterProvider router={router} />

  )
}

export default App