import { useContext } from "react";
import { useAddProduct } from "../hooks/mutations";
import productSchema from "../schema/productSchema";
import styles from "./modal.module.css";
import { ProductContext } from "../context/productProvider";
import Form from "./Form";
import { useQueryClient } from "@tanstack/react-query";

const inputs = [
  { type: "text", name: "productName", placeholder: "نام کالا" },
  { type: "text", name: "quantity", placeholder: "تعداد موجودی" },
  { type: "text", name: "price", placeholder: "قیمت" },
];

function ModalAdd() {
  const queryClient = useQueryClient();
  const { setShowModal, page, keyword } = useContext(ProductContext);
  const { mutate } = useAddProduct();

  const onSubmit = (formData) => {
    const productInfo = {
      name: formData.productName,
      quantity: formData.quantity,
      price: formData.price,
    };

    mutate(productInfo, {
      onSuccess: () => {
        queryClient.invalidateQueries(["products", page, keyword]);
        setShowModal("");
      },
      onError: (error) => console.log(error),
    });
  };
  return (
    <div className={styles.modalBehind}>
      <div className={`${styles.modalContainer} ${styles.modalAdd}`}>
        <h2>ایجاد محصول جدید</h2>
        <Form
          inputs={inputs}
          schema={productSchema}
          onSubmit={onSubmit}
          key="1"
        >
          <div className={styles.btnContainer}>
            <button type="submit" className={styles.blueBtn}>
              ایجاد
            </button>
            <button
              type="button"
              className={styles.grayBtn}
              onClick={() => setShowModal("")}
            >
              انصراف
            </button>
          </div>
        </Form>
      </div>
    </div>
  );
}

export default ModalAdd;
