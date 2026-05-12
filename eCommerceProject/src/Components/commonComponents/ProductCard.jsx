import React from 'react'
import { IoHeartOutline } from 'react-icons/io5';
import image from "../../assets/products/Frame 611.png"
import { MdOutlineRemoveRedEye } from 'react-icons/md';
import Star from "./Star";
import useCalculateDiscount from "../../Components/hooks/usecalculateDiscount";
import { Link } from 'react-router';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../Features/AllSlice/productSlice.js';


const ProductCard = ({itemData}) => {
  const dispath = useDispatch();

   //  handleaddtoCart fution implement
   const handleaddtoCart = (item) => {
    dispath(addToCart(item));
  };


  return (
    <div className='mt-10'>
      <div className='w-full'>
        <div className='bg-white_f5f5f5 pb-[55px] px-3 pt-4 rounded relative group cursor-pointer'>
            <div className='flex items-center justify-between'>
              {itemData.discountPercentage && (<span className='inline-block px-3 py-2 bg-red_DB4444 font-normal font-poppins text-sm text-white_f5f5f5  rounded'>
            -{itemData ? itemData.discountPercentage : 0}%
            </span>)}

            <span className='w-[35px] h-[35px] text-center flex items-center justify-center rounded-full bg-white_f5f5f5 text-xl cursor-pointer hover:bg-red_DB4444 hover:text-white_color'>
                  <IoHeartOutline />
            </span>
            </div>
            <div className='flex justify-between cursor-pointer'>
              <Link to={`/productdetails/${itemData._id}`}>
                <div className='w-[190px] h-[180px] flex-1'>
                  <picture>
                    <img src={itemData ? itemData.image[0] : image} alt={image} className='w-full h-full object-contain' />
                  </picture>
                </div>
              </Link>

                <span className='w-[35px] h-[35px] text-center flex items-center justify-center rounded-full bg-white_f5f5f5 text-xl cursor-pointer hover:bg-red_DB4444 hover:text-white_color mt-2'>
                  <MdOutlineRemoveRedEye />
            </span>
            </div>
            <div className="opacity-0 absolute left-0 bottom-0 font-poppins font-medium text-lg flex justify-center items-center overlay w-full h-12 bg-text_black000000 text-white_color cursor-pointer group-hover:opacity-100" onClick={() => handleaddtoCart(itemData)}>
              <h3>Add To Cart</h3>
            </div> 
        </div>
        <div className='flex flex-col items-start gap-y-2 mt-4'>
          <h2 className='text-lg font-poppins font-medium cursor-pointer'>
           {itemData ? itemData.name :" HAVIT HV-G92 Gamepad"}
          </h2>
          <div className='flex items-center gap-x-3 cursor-pointer'>

          <span className='text-red_DB4444 font-medium text-lg font-poppins inline-block'>
            $
            {useCalculateDiscount(itemData?.price,
                itemData?.discountPercentage
            ).toFixed(2)}
           </span>
          <span className='text-text_black000000 opacity-50 font-medium text-lg font-poppins inline-block line-through'>
            ${itemData ? itemData.price.toFixed(2) : 0}</span>
          </div>
          <div>
            <div className='flex items-center gap-x-1 cursor-pointer'>
            <Star rating={itemData && itemData.rating} />
            
            <h3 className='text-text_black000000 opacity-50 font-medium text-lg font-poppins'>{`(${itemData?.reviews?.length})`}</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductCard


{/* {[...new Array(5)].map((_, index)=>(
              <span className='text-yellow-400' key={index}><FaStar /></span>       
            ))} */}