import { createContext, useState } from "react";
export const ProductContext = createContext();
function ProductProvider({ children }) {
  const [showModal, setShowModal] = useState("");
  const [activeRowId, setActiveRowId] = useState("");
  const [product, setProduct] = useState({});
  const [keyword, setKeyword] = useState("");
  const [totalPages, setTotalPages] = useState(0);
  const [page, setPage] = useState(1);

  const states = {
    showModal,
    setShowModal,
    activeRowId,
    setActiveRowId,
    product,
    setProduct,
    keyword,
    setKeyword,
    totalPages,
    setTotalPages,
    page,
    setPage,
  };
  return (
    <ProductContext.Provider value={states}>{children}</ProductContext.Provider>
  );
}
export default ProductProvider;
