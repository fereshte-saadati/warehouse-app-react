import ProductsTopBar from "../components/ProductsTopBar";
import ProductsTable from "../components/ProductsTable";
import ProductsPagination from "../components/ProductsPagination";
import ModalDelete from "../components/ModalDelete";
import ModalAdd from "../components/ModalAdd";
import ModalEdit from "../components/ModalEdit";
import { useContext, useEffect } from "react";
import { ProductContext } from "../context/productProvider";
import { useNavigate } from "react-router-dom";
import { getCookie } from "../utils/cookie";

function ProductsPage() {
  const { showModal } = useContext(ProductContext);

  const navigate = useNavigate();

  useEffect(() => {
    const token = getCookie("token");
    if (!token) {
      navigate("/login");
    }
  }, []);

  return (
    <>
      <ProductsTopBar />
      <ProductsTable />
      <ProductsPagination />
      {showModal === "delete" && <ModalDelete />}
      {showModal === "add" && <ModalAdd />}
      {showModal === "edit" && <ModalEdit />}
    </>
  );
}

export default ProductsPage;
