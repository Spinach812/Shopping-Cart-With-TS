import { useContext } from "react";
import CartContext from "../contexts/cartProvider";
import { type UseCartContextType } from "../contexts/cartProvider";

const useCart = (): UseCartContextType => {
  return useContext(CartContext);
};

export default useCart;
