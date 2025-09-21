import { useContext } from "react";
import styles from "./productsTopBar.module.css";
import { ProductContext } from "../context/productProvider";
import { useQueryClient } from "@tanstack/react-query";
function ProductsTopBar() {
  const { setKeyword } = useContext(ProductContext);
  const queryClient = useQueryClient();
  const searchHandler = (e) => {
    queryClient.invalidateQueries(["products"]);
    setKeyword(e.target.value.trim());
  };
  return (
    <div className={styles.topBarContainer}>
      <div className={styles.search}>
        <img src="/img/search.png" alt="search" />
        <input type="text" placeholder="جستجو کالا" onInput={searchHandler} />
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
