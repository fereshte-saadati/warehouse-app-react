import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useContext } from "react";
import { ProductContext } from "../context/productProvider";
const useProductsData = () => {
  const queryKey = ["products"];
  const { keyword } = useContext(ProductContext);
  const queryFn = async () => {
    const res = await axios.get(
      `http://localhost:3000/products?page=1&limit=10&name=${keyword}`
    );
    return res.data.data;
  };

  return useQuery({ queryKey, queryFn });
};

export { useProductsData };
