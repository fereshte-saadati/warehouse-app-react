import { useContext } from "react";
import { ProductContext } from "../context/productProvider";
import styles from "./productsTable.module.css";
function ProductRow({ product }) {
  const { name, quantity, price, id } = product;
  const { setShowModal, activeRowId, setActiveRowId,setProduct } = useContext(ProductContext);
  const modalHandler = (id, action) => {
    setProduct(product);
    switch (action) {
      case "delete":
        setShowModal("delete");
        break;
      case "edit":
        setShowModal("edit");
        break;
      default:
        break;
    }

    setActiveRowId(id);
  };
  return (
    <div
      className={`${styles.tableRow} ${activeRowId === id && styles.activeRow}`}
    >
      <div>{name}</div>
      <div>{quantity}</div>
      <div>{price} هزار تومان</div>
      <div>{id}</div>
      <div>
        <button onClick={() => modalHandler(id, "edit")}>
          <img src="/img/edit.png" alt="edit" />
        </button>
        <button onClick={() => modalHandler(id, "delete")}>
          <img src="/img/trash.png" alt="trash" />
        </button>
      </div>
    </div>
  );
}

export default ProductRow;
