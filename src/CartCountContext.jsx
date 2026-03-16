import { createContext, useContext, useEffect, useState } from "react";
import { api, API_PATH } from "./utilities/setToken";

const CartCountContext = createContext();
const getcartInitCount = () => {
  try {
    const getCartCount = async () => {
      const response = await api.get(`/api${API_PATH}/cart`);
      return response.data.data.carts.length;
    };
    return getCartCount();
  } catch (error) {
    console.log(error);
  }
};

export const CartCountProvider = ({ children }) => {
  const [cartCount, setCartCount] = useState(5);

  const syncCartCount = () => {
    setCartCount(getcartInitCount());
  };
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCartCount(getcartInitCount());
  }, []);
  return (
    <CartCountContext.Provider value={{ cartCount, syncCartCount }}>
      {children};
    </CartCountContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useCartCount = () => useContext(CartCountContext);
