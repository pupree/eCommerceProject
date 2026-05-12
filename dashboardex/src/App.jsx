
import Banner from "./components/banner/banner";
import BestSelling from "./components/BestSelling/BestSelling";
import Categori from "./components/categori/Categori";
import Contact from "./components/Contact/Contact";
import FlashSale from "./components/FlashSale/FlashSale";
import Order from "./components/Order/Order";
import ProductList from "./components/ProductList/ProductList";
import Products from "./components/Products/Products";
import Signin from "./components/Signin/Signin";
import Signup from "./components/Signup/Signup";
import SingleOrder from "./components/SingleOrder/SingleOrder";
import Subcategori from "./components/subCategori/subCategori";

import Home from "./pages/Home";
import { 
  createRoutesFromElements,
  createBrowserRouter,
  Route,
  RouterProvider 
} from "react-router-dom";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route>
      <Route path="/" element={<Home />}>
      <Route path="/banner" element={<Banner/>}></Route>
      <Route path="/categori" element={<Categori/>}></Route>   
      <Route path="/subcategori" element={<Subcategori/>}></Route>   
      <Route path="/flashsale" element={<FlashSale/>}></Route>   
      <Route path="/bestselling" element={<BestSelling/>}></Route>   
      <Route path="/products" element={<Products/>}></Route>   
      <Route path="/productlist" element={<ProductList/>}></Route>   
      <Route path="/order" element={<Order/>}></Route>   
      <Route path="/order/:id" element={<SingleOrder/>}></Route> 
      <Route path="/contact" element={<Contact/>}></Route>     
    </Route>
    <Route path="/signup" element={<Signup/>}></Route> 
    <Route path="/signin" element={<Signin/>}></Route> 
    </Route>
    
  )
)

function App() {

  return (
    <RouterProvider router={router} />
  )
}

export default App
