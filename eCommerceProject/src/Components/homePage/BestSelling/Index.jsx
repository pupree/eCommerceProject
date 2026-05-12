import React from 'react';
import ProductCommonLayout from '../../commonComponents/ProductCommonLayout';
import ProductCard from "../../commonComponents/ProductCard";
import {useGetAllProductQuery} from "../../../Features/Api/exclusiveApi";


const BestSelling = () => {
  const {data, error, isLoading} = useGetAllProductQuery();

  return (
    <div className='container border-t-[1.5px] border-gray-300'>
      <ProductCommonLayout
        heading="This month's"
        description="Best selling Product's"
        ProductCard={ProductCard}
        partialItemShow={6}
        componentData={data?.data}
        isLoading={isLoading}
        viewButton={true}
      />
    </div>
  )
}

export default BestSelling