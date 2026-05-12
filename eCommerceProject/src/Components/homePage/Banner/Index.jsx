import React, { useState } from 'react'
// import { categori } from '../../../../Data/data';
import "slick-carousel/slick/slick.css";
import Slider from "react-slick";
import BannerImage from "../../../assets/banner/banner.jpg";
import { useGetAllBannerQuery, useGetAllCategoriQuery } from "../../../Features/Api/exclusiveApi.js"
// import { IoIosArrowDown } from 'react-icons/io';
import { MdOutlineKeyboardArrowDown, MdOutlineKeyboardArrowUp } from 'react-icons/md';

const Banner = () => {
    const [openDropdown, setOpenDropdown] = useState(null);
    const [currentSlide, setCurrentSlide] = useState(0);
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1, 
        slidesToScroll: 1,
        arrows: false,
        appendDots: dots => (
          <div
            style={{
              position: "absolute",
              bottom: "4%",
              left: "50%",
              transform: "translateX(-50%)",
              borderRadius: "10px",
              padding: "10px"
            }}
          >
            <ul style={{ margin: "0px", display: "flex"}}> {dots} </ul>
          </div>
        ),
        customPaging: (i) => (
          i == currentSlide? (<div
            style={{
              width: "20px",
              height: "20px",
              background: "#DB4444",
              borderRadius: "50%",
              border: "3px solid #fff",
              marginRight: "12px",
              cursor: "pointer",
            }}
          >
          </div>) : (<div
            style={{
              width: "20px",
              height: "20px",
              background: "#fff",
              borderRadius: "50%",
              opacity: "0.5",
              marginRight: "12px",
              cursor: "pointer",
            }}
          >
          </div>)
          
        ),
        afterChange: function(currentSlide) {
          setCurrentSlide(currentSlide)
          
        }
      };
    
     const { data, isLoading, isError } = useGetAllBannerQuery();
     const categoriData = useGetAllCategoriQuery();
    
     
     
  // handlesubCategori
  const handlesubCategori = (id)=>{
    setOpenDropdown(openDropdown === id ? null : id);
  }
     
  return (
    <div className='container'>
      <div className='flex justify-center'>
        <div className='w-[30%] pt-10 border-r-[1.5px] border-r-text_black7D8184'>
          {categoriData?.isLoading ? (<ul>
                {[... new Array(9)].map((_, index)=>(
                    <div className='flex items-center transition-all justify-between hover:bg-gray-300 cursor-pointer' key={index}>
                        <li className='bg-text_black7D8184 my-2 animate-pulse mr-3 rounded w-full font-normal py-6 cursor-pointer'>
                          {" "}
                          ggggg
                        </li>
                    </div>
                ))}
            </ul>) : (<ul>
                {categoriData?.data?.data?.map((item)=>(
                    <div className='flex items-center transition-all justify-between hover:bg-gray-300 cursor-pointer' key={item.id} onClick={()=>handlesubCategori(item._id)}>
                        <li className='font-poppins transition-all hover:px-5 text-md text-text_black000000 pl-4 font-normal py-3 cursor-pointer'>
                        {item.name}
                        {openDropdown === item._id &&
                        item.subCategori.map((subItem) => (
                          <div
                            key={subItem._id}
                            className="flex flex-col hover:bg-blue-200 transition-all bg-gray-300 my-2 mr-10 "
                          >
                            <li className="font-popins hover:px-5 transition-all text-md text-text_black000000 font-normal py-3 cursor-pointer">
                              {subItem.name}
                            </li>
                          </div>
                        ))}
                        </li>
                        {item.subCategori && (<span className='pr-10 text-xl text-text_black000000'>
                       { openDropdown === item._id ? (<MdOutlineKeyboardArrowUp />) : (<MdOutlineKeyboardArrowDown />) 
                       }
                          
                      </span>)}               
                    </div>
                ))}
            </ul>)}
  
        </div>
  <div className='w-[70%] px-[45px] pt-10'>
    <div className="slider-container h-[344px]">        
      <Slider {...settings}>
        {isLoading? [...new Array(3)].map((item)=>(
           <div className="w-[77%] h-[454px] bg-red-500 animate-pulse" key={item}></div>
        ))
        : data?.data.map((item)=>(
          <div key={item._id}> 
          <picture>
            <img src={item.image} alt={BannerImage} className='w-full h-full object-cover'/>
          </picture>
          </div>
      ))}
        
      </Slider>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Banner;