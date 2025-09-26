import { useContext, useEffect } from "react";
import styles from "./productsPagination.module.css";
import { ProductContext } from "../context/productProvider";

function ProductsPagination() {
  const { page, setPage, totalPages } = useContext(ProductContext);
  return (
    totalPages && (
      <div className={styles.pagination}>
        <button
          className={`${styles.paginateItem} ${styles.arrow}`}
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
        >
          {"<"}
        </button>
        {Array.from({ length: totalPages }).map((_, i) => (
          <div
            key={i + 1}
            className={`${styles.paginateItem} ${
              page === i + 1 && styles.active
            }`}
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </div>
        ))}

        <button
          className={`${styles.paginateItem} ${styles.arrow}`}
          onClick={() => setPage(page + 1)}
          disabled={page === totalPages}
        >
          {">"}
        </button>
      </div>
    )
  );
}

export default ProductsPagination;
