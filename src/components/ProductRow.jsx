import styles from "./productsTable.module.css";
function ProductRow({ product }) {
  const { name, quantity, price, id } = product;
  return (
    <div className={styles.tableRow}>
      <div>{name}</div>
      <div>{quantity}</div>
      <div>{price} هزار تومان</div>
      <div>{id}</div>
      <div>
        <button>
          <img src="/img/edit.png" alt="edit" />
        </button>
        <button>
          <img src="/img/trash.png" alt="trash" />
        </button>
      </div>
    </div>
  );
}

export default ProductRow;
