import ProductsTopBar from "../components/ProductsTopBar";
import ProductsTable from "../components/ProductsTable";
import ProductsPagination from "../components/ProductsPagination";
function ProductsPage() {
  return (
    <>
      <ProductsTopBar />
      <ProductsTable />
      <ProductsPagination />
    </>
  );
}

export default ProductsPage;
