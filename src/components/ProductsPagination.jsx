import styles from "./productsPagination.module.css";
function ProductsPagination() {
  return (
    <div className={styles.pagination}>
      <div className={styles.paginateItem}>
        <span>1</span>
      </div>
      <div className={styles.paginateItem}>
        <span>2</span>
      </div>
      <div className={styles.paginateItem}>
        <span>3</span>
      </div>
    </div>
  );
}

export default ProductsPagination;
