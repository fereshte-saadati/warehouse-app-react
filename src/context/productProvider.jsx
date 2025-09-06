import { createContext, useReducer } from "react";
import { productReducer } from "./productReducer";
export const ProductContext = createContext();
function ProductProvider({ children }) {
  const initialState = {
    product: { name:"", quantity:"", price:"", id:"" },
    products: [],
    editMode: false,
    selectedContacts: [],
    serverError: "",
    modalShow: "",
    selectedRow: "",
  };
  const [state, dispatch] = useReducer(productReducer, initialState);
  return (
    <ProductContext.Provider
      value={{
        state,
        dispatch,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}
export default ProductProvider;
