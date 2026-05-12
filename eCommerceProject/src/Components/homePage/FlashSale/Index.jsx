import React from 'react';
import ProductCommonLayout from '../../commonComponents/ProductCommonLayout';
import ProductCard from '../../commonComponents/ProductCard';

import { useGetAllProductQuery } from '../../../Features/Api/exclusiveApi';

const FlashSale = () => {
  const{data, error, isLoading} = useGetAllProductQuery();
  
 return (
    <div className='container'>
      <div className='flex flex-col items-center border-b-[1px] border-b-black_363738 mb-10'>
        <ProductCommonLayout 
          ProductCard={ProductCard}
          timeStamp={true}
          timeofOffer={1}
          isArrowsTrue={true}
          heading="Today's"
          descriptions= "Flash Sales" 
          partialItemShow={8}
          componentData={data?.data}
          isLoading={isLoading}
        />
        <div className='pb-20'>
          <button className='px-[48px] py-4 bg-red_DB4444 rounded text-md font-poppins font-medium text-white_color hover:opacity-75 cursor-pointer'>
          View All Products
          </button> 
        </div>
      </div>
    
    </div>
  )
}

export default FlashSale

//   {/* <div className='mt-[140px] mb-[60px]'>
{/* <div className="flex items-end gap-x-[87px]"> */} 
{/* <Heading title={"Today's"} description={"Flash Sales"} /> */}
{/* <Timer /> */}
{/* </div> */}

{/* <div className="slider-container">
<Slider {...settings}>
      {[...new Array(10)].map((_, index)=>(
      <div className='pr-6' key={index}>
        <ProductCard />
      </div>
    )) }             
</Slider>          
</div>
</div> */}