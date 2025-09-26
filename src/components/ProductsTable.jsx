import { useContext, useEffect } from "react";
import { useProductsData } from "../hooks/queries.js";
import ProductRow from "./ProductRow.jsx";
import styles from "./productsTable.module.css";
import { ProductContext } from "../context/productProvider.jsx";

function ProductsTable() {
  const { setShowModal, setTotalPages } = useContext(ProductContext);
  const { data = [], isPending, isSuccess, isError, error } = useProductsData();
  useEffect(() => {
    setTotalPages(data.totalPages);
  }, [[data]]);

  return (
    <div className={styles.tableContainer}>
      <div className={styles.top}>
        <div className={styles.title}>
          <img src="/img/setting.png" alt="مدیریت کالا" />
          <h1>مدیریت کالا</h1>
        </div>
        <button onClick={() => setShowModal("add")}>افزودن محصول</button>
      </div>
      <div className={styles.table}>
        <div className={styles.tableHeader}>
          <div>نام کالا</div>
          <div>موجودی</div>
          <div>قیمت</div>
          <div>شناسه کالا</div>
          <div></div>
        </div>
        {isPending && <p>در حال بارگذاری...</p>}
        {isError && <p>خطا: `{error.message}`</p>}
        {isSuccess && data.products.length === 0 && (
          <p>هیچ داده‌ای موجود نیست</p>
        )}
        {isSuccess &&
          data.products?.map((p) => <ProductRow key={p.id} product={p} />)}
      </div>
    </div>
  );
}

export default ProductsTable;
