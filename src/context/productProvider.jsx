import { createContext, useState } from "react";
export const ProductContext = createContext();
function ProductProvider({ children }) {
  const [showModal, setShowModal] = useState("");
  const [activeRowId, setActiveRowId] = useState("");
  const [product, setProduct] = useState({});
  const [keyword, setKeyword]=useState("");
  const states = {
    showModal,
    setShowModal,
    activeRowId,
    setActiveRowId,
    product,
    setProduct,
    keyword,
    setKeyword
  };
  return (
    <ProductContext.Provider value={states}>{children}</ProductContext.Provider>
  );
}
export default ProductProvider;
