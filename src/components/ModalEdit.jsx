import { useContext } from "react";
import { useEditProduct } from "../hooks/mutations";
import productSchema from "../schema/productSchema";
import styles from "./modal.module.css";
import { ProductContext } from "../context/productProvider";
import { useQueryClient } from "@tanstack/react-query";
import Form from "./Form";

function ModalEdit() {
  const queryClient = useQueryClient();
  const { setShowModal, activeRowId, product, page, keyword } =
    useContext(ProductContext);
  const { mutate } = useEditProduct();
  const inputs = [
    {
      type: "text",
      name: "productName",
      placeholder: "نام کالا",
      value: product.name,
    },
    {
      type: "text",
      name: "quantity",
      placeholder: "تعداد موجودی",
      value: product.quantity,
    },
    { type: "text", name: "price", placeholder: "قیمت", value: product.price },
  ];
  const onSubmit = (formData) => {
    const productInfo = {
      name: formData.productName,
      quantity: formData.quantity,
      price: formData.price,
    };

    mutate(
      { id: activeRowId, data: productInfo },
      {
        onSuccess: () => {
          queryClient.invalidateQueries(["products", page, keyword]);
          setShowModal("");
        },
        onError: (error) => console.log(error),
      }
    );
  };

  return (
    <div className={styles.modalBehind}>
      <div className={`${styles.modalContainer} ${styles.modalAdd}`}>
        <h2>ویرایش اطلاعات</h2>
        <Form inputs={inputs} schema={productSchema} onSubmit={onSubmit}>
          <div className={styles.btnContainer}>
            <button type="submit" className={styles.blueBtn}>
              ثبت اطلاعات جدید
            </button>
            <button
              type="button"
              className={styles.graybtn}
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

export default ModalEdit;
