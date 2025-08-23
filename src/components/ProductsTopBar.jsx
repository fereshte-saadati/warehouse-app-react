import styles from "./productsTopBar.module.css";
function ProductsTopBar() {
  return (
    <div className={styles.topBarContainer}>
      <div className={styles.search}>
        <img src="/img/search.png" alt="search" />
        <input type="text" placeholder="جستجو کالا" />
      </div>
      <div className={styles.admin}>
        <img src="/img/profile.png" alt="میلاد اعظمی" />
        <div>
          <h5>میلاد اعظمی</h5>
          <h6>مدیر</h6>
        </div>
      </div>
    </div>
  );
}

export default ProductsTopBar;
