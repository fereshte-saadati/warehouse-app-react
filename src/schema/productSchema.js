import * as yup from "yup";

const productSchema = yup.object().shape({
  productName: yup
    .string()
    .required("name is required")
    .min(3, "name must be at least 3 characters long"),
  quantity: yup
    .number()
    .typeError("Quantity is required")
    .required("Quantity is required"),
  price: yup
    .number()
    .typeError("Price is required")
    .required("Price is required"),
});

export default productSchema;
