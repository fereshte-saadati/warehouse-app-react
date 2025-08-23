import styles from "./productsTable.module.css";
function ProductsTable() {
  return (
    <div className={styles.tableContainer}>
      <div className={styles.top}>
        <div className={styles.title}>
          <img src="/img/setting.png" alt="مدیریت کالا" />
          <h1>مدیریت کالا</h1>
        </div>
        <button>افزودن محصول</button>
      </div>
      <div className={styles.table}>
        <div className={styles.tableHeader}>
          <div>نام کالا</div>
          <div>موجودی</div>
          <div>قیمت</div>
          <div>شناسه کالا</div>
          <div></div>
        </div>
        <div className={styles.tableRow}>
          <div>تیشرت طرح انگولار</div>
          <div>293</div>
          <div>90 هزار تومان</div>
          <div>90uf9g9h7895467g974</div>
          <div>
            <button>
              <img src="/img/edit.png" alt="edit" />
            </button>
            <button>
              <img src="/img/trash.png" alt="trash" />
            </button>
          </div>
        </div>
        <div className={styles.tableRow}>
          <div>تیشرت طرح انگولار</div>
          <div>293</div>
          <div>90 هزار تومان</div>
          <div>90uf9g9h7895467g974</div>
          <div>
            <button>
              <img src="/img/edit.png" alt="edit" />
            </button>
            <button>
              <img src="/img/trash.png" alt="trash" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductsTable;
