import styles from "./productsPagination.module.css";
function ProductsPagination() {
  return (
    <div className={styles.pagination}>
      <div className={styles.paginateItem}>1</div>
      <div className={styles.paginateItem}>2</div>
      <div className={styles.paginateItem}>3</div>
    </div>
  );
}

export default ProductsPagination;
