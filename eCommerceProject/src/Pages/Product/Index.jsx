import React from "react";
import ProductLeft from "../../Components/ProductPageComponent/ProductLeft";
import { BreadCrumb } from "../../Components/commonComponents/BreadCrumb";
import ProductRight from "../../Components/ProductPageComponent/ProductRight";
import { useGetAllCategoriQuery } from "../../Features/Api/exclusiveApi.js";

const ProductPage = () => {
  const { data, error, isLoading } = useGetAllCategoriQuery();

  return (
    <div className="container py-20">
      <BreadCrumb />
      <div className="flex justify-between">
        <ProductLeft
          categoriData={data?.data}
          isLoading={isLoading}
          error={error}
        />
        <ProductRight />
      </div>
    </div>
  );
};

export default ProductPage;