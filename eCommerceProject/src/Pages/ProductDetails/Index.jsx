import React from "react";
import { BreadCrumb } from "../../Components/commonComponents/BreadCrumb";
import ImageGallery from "../../Components/commonComponents/ProductDetails/ImageGallery";
import ProductDetailsSkeletion from "../../Components/Skeletion/ProductDetailsSkeletion";
import Heading from "../../Components/commonComponents/Heading";
import SpecificProductDetails from "../../Components/commonComponents/ProductDetails/SpecificProductDetails";
import { useParams } from "react-router-dom";
import Slider from "react-slick";
import { useGetSingleProductQuery } from "../../Features/Api/exclusiveApi.js";
import ProductCard from "../../Components/commonComponents/ProductCard";


const ProductDetails = () => {
//   const navigate = useNavigate();
  const params = useParams();
  
  const { data, isLoading } = useGetSingleProductQuery(params?.id);
  // const [addToCart] =useAddToCartMutation();


  /**
   * todo : useGetProductByCategoryQuery query invoked
   */

  // const categoryData = useGetProductByCategoryQuery(data?.category);

  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 3,
  };

  const realtedProduct = data?.data?.category?.product;

  return (
    <div className="py-20">
      <div className="container">
        {isLoading ? (
          <ProductDetailsSkeletion />
        ) : (
          <div>
            <BreadCrumb />

            <div className="grid grid-cols-2 gap-x-[70px]">
              <div className="">
                <ImageGallery image={data?.data?.image} />
              </div>
              <div className="w-full ">
                <SpecificProductDetails ProductDetailsData={data?.data} />
              </div>
            </div>
          </div>
        )}

        {/* related product */}
        <div className="py-[140px]">
          <Heading title="Related Item" description={false} />
          <Slider {...settings}>
            {realtedProduct?.map((item) => (
              <div
                className="px-4"
                key={item._id}
                onClick={() =>
                  (window.location.href = `/productdetails/${item._id}`)
                }
              >
                <ProductCard itemData={item} />
              </div>
            ))}
          </Slider>
        </div>
        {/* related product */}
      </div>
    </div>
  );
};

export default ProductDetails;
