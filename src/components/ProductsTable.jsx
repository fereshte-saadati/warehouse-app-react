import { useContext } from "react";
import { useProductsData } from "../hooks/queries.js";
import ProductRow from "./ProductRow.jsx";
import styles from "./productsTable.module.css";
import { ProductContext } from "../context/productProvider.jsx";

function ProductsTable() {
  const { setShowModal, keyword } = useContext(ProductContext);
  const { data = [], isLoading, error } = useProductsData();
  const filtered = data.filter((p) =>
    p.name.toLowerCase().includes(keyword.toLowerCase())
  );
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
        {isLoading && <p>در حال بارگذاری...</p>}
        {error && <p>خطا در دریافت داده‌ها</p>}
        {filtered.map((product) => (
          <ProductRow key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default ProductsTable;
