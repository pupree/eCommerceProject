import React from 'react';
import ProductCommonLayout from '../../commonComponents/ProductCommonLayout';
import CategoriItem from '../../commonComponents/CategoriItem';
// import { categoriBrowse } from '../../../../Data/data';
import {useGetAllCategoriQuery} from "../../../Features/Api/exclusiveApi";

const Categori = () => {
  const { data, isLoading, isError } = useGetAllCategoriQuery();
  return (
    <div>
        <ProductCommonLayout heading={"Categories"}
        description={"Browse By Categori"}
        isArrowsTrue={true}
        ProductCard={CategoriItem}
        partialItemShow={6}
        componentData={data?.data}
        isLoading={isLoading}
        />
    </div>
  )
}

export default Categori