import { useQueryClient } from "@tanstack/react-query";
import { useDeleteProduct } from "../hooks/mutations";
import styles from "./modal.module.css";
import { useContext } from "react";
import { ProductContext } from "../context/productProvider";
function ModalDelete() {
  const { mutate } = useDeleteProduct();
  const queryClient = useQueryClient();
  const { setShowModal, activeRowId, page, keyword } =
    useContext(ProductContext);
  const deleteHandler = () => {
    mutate(activeRowId, {
      onSuccess: () => {
        queryClient.invalidateQueries(["products", page, keyword]);
        setShowModal("");
      },
      onError: (error) => console.log(error),
    });
  };
  return (
    <div className={styles.modalBehind}>
      <div className={`${styles.modalContainer} ${styles.modalDelete}`}>
        <img src="/img/Close.png" />
        <h2>آیا از حذف این محصول مطمئنید؟</h2>
        <div className={styles.btnContainer}>
          <button
            className={`${styles.btn} ${styles.redBtn}`}
            onClick={deleteHandler}
          >
            حذف
          </button>
          <button
            className={`${styles.btn} ${styles.grayBtn}`}
            onClick={() => setShowModal("")}
          >
            لغو
          </button>
        </div>
      </div>
    </div>
  );
}

export default ModalDelete;
