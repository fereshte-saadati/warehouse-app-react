import ProductsTopBar from "../components/ProductsTopBar";
import ProductsTable from "../components/ProductsTable";
import ProductsPagination from "../components/ProductsPagination";
import ModalDelete from "../components/ModalDelete";
import ModalAdd from "../components/ModalAdd";
import ModalEdit from "../components/ModalEdit";
import { useContext } from "react";
import { ProductContext } from "../context/productProvider";

function ProductsPage() {
  const { showModal } = useContext(ProductContext);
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
