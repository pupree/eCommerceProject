import React, { useState } from 'react';
import { Link, NavLink } from "react-router";
import {FcSearch} from "react-icons/fc";
import { FaRegHeart } from "react-icons/fa";
import { BsCart } from "react-icons/bs";
import { FaUser } from "react-icons/fa";
import { LuShoppingBag, LuUser } from 'react-icons/lu';
import { ImCancelCircle } from 'react-icons/im';
import { IoMdStarOutline } from 'react-icons/io';
import { RiLogoutCircleLine } from 'react-icons/ri';
import { useSelector } from 'react-redux';

const Navbar = () => {
  const navItem = [
    {
      id: 1,
      item: "Home"
    },
    {
      id: 2,
      item: "About"
    },
    {
      id: 3,
      item: "Contact"
    },
    {
      id: 4,
      item: "Sign Up"
    },
]

const [account, setAccount] = useState(false);

const handleAccount = () =>{
  setAccount(!account);
}

const {cart, totalItem, toalPrice} = useSelector(
  (state) => state?.product
)

  return (
    <div className='pt-10 pb-4 border-b-[1.5px] border-b-text_black7D8184'>
        <div className='container'>
       <div className='flex items-center justify-between'>
          <div>
            <h1 className='text-[24px] text-bold font-inter text-text_black000000 cursor-pointer hover:text-text_black7D8184'>
              Exclusive
            </h1>
          </div>
          <div>
            <ul className='flex items-center gap-x-[48px]'>      
            {navItem?.map((nav)=>(
                <li key={nav.id} className='menuUnderLine'>
                <NavLink
                  to={`/${nav.item}`} className={({isPending, isActive}) => isPending? "text-black text-[16px] font-normal font-poppins" : isActive ? "text-red-500 text-[16px] font-normal font-poppins" : "text-black text-[16px] font-normal font-poppins"}>
                  {nav.item}
             
                </NavLink>
                </li>   
            ))}
            </ul>  
          </div>
          <div className='basis-1/3 relative flex justify-between'>
            <div>
              <input type="text" className='py-2 bg-white_f5f5f5 rounded px-10 ' placeholder='What are you looking for?' />
              <span className='absolute right-[41%] translate-y-1/2 text-xl'><FcSearch /></span>
            </div>
            <div className='flex items-center gap-x-[20px]'>
              <span className='text-text_black7D8184 text-2xl cursor-pointer'>
                <FaRegHeart />
              </span>
              <Link to={"/addtocart"}>
              <span className='text-text_black7D8184 text-2xl amount cursor-pointer' data-amount={totalItem}>
                <BsCart />
              </span>
              </Link>
              <span className='relative text-white_FEFAF1 text-xl rounded-full bg-red_DB4444 p-2 cursor-pointer' 
              onClick={handleAccount}>
                  <FaUser /> 
                </span>
              
              {account && (<div 
              className={`absolute top-[150%] right-[0%] z-30 bg-[rgba(0,0,0,0.68)] flex flex-col gap-y-3 py-7 rounded w-[300px]`}
              >
                    <div className='flex items-center gap-x-2 hover:bg-white_f5f5f5 hover:py-3 transition-all hover:text-text_black000000  text-white_FEFAF1 pl-5 hover:cursor-pointer'>
                      <span className='text-3xl '><LuUser /></span>
                      <h3 className='text-xl font-normal font-poppins'>Manage My Account</h3>
                    </div>
                    <div className='flex items-center gap-x-2 hover:bg-white_f5f5f5 hover:py-3 transition-all hover:text-text_black000000 text-white_FEFAF1 pl-5 hover:cursor-pointer'>
                      <span className='text-3xl'><LuShoppingBag /></span>
                      <h3 className='text-xl font-normal font-poppins'>My Order</h3>
                    </div>
                    <div className='flex items-center gap-x-2 hover:bg-white_f5f5f5 hover:py-3 transition-all hover:text-text_black000000  text-white_FEFAF1 pl-5 hover:cursor-pointer'>
                      <span className='text-3xl'><ImCancelCircle /></span>
                      <h3 className='text-xl font-normal font-poppins'>My Collections</h3>
                    </div>
                    <div className='flex items-center gap-x-2 hover:bg-white_f5f5f5 hover:py-3 transition-all hover:text-text_black000000  text-white_FEFAF1 pl-5 hover:cursor-pointer'>
                      <span className='text-3xl'><IoMdStarOutline /></span>
                      <h3 className='text-xl font-normal font-poppins'>My Reviews</h3>
                    </div>
                    <div className='flex items-center gap-x-2 hover:bg-white_f5f5f5 hover:py-3 transition-all hover:text-text_black000000  text-white_FEFAF1 pl-5 hover:cursor-pointer'>
                      <span className='text-3xl'><RiLogoutCircleLine /></span>
                      <h3 className='text-xl font-normal font-poppins'>Logout</h3>
                    </div>
              </div>)}
              
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar