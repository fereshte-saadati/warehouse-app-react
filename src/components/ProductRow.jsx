import { useNavigate } from "react-router-dom";
import { useDeleteUser, useEditUser } from "../hooks/mutations";
import styles from "./productsTable.module.css";
import { useQueryClient } from "@tanstack/react-query";
function ProductRow({ product }) {
  const { name, quantity, price, id } = product;
  const { mutate, isLoading, error } = useDeleteUser();
  const queryClient = useQueryClient();
  const editHandler = () => {
    console.log("edit");
  };
  const deleteHandler = () => {
    mutate(id, {
      onSuccess: () => queryClient.invalidateQueries(["products"]),
      onError: (error) => console.log(error),
    });
  };
  return (
    <div className={styles.tableRow}>
      {isLoading && <p>در حال حذف...</p>}
      {error && <p>خطا در حذف داده‌ها</p>}
      <div>{name}</div>
      <div>{quantity}</div>
      <div>{price} هزار تومان</div>
      <div>{id}</div>
      <div>
        <button onClick={editHandler}>
          <img src="/img/edit.png" alt="edit" />
        </button>
        <button onClick={deleteHandler}>
          <img src="/img/trash.png" alt="trash" />
        </button>
      </div>
    </div>
  );
}

export default ProductRow;
