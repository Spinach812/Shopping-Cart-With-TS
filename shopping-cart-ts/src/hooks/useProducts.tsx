import { useContext } from "react";
import ProductsContext from "../contexts/productsProvider";
import { type UseProductsContextType } from "../contexts/productsProvider";

const useProducts = (): UseProductsContextType => {
  return useContext(ProductsContext);
};

export default useProducts;
