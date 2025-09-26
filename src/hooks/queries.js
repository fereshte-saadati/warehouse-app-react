import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useContext } from "react";
import { ProductContext } from "../context/productProvider";

const useProductsData = () => {
  const { keyword, page } = useContext(ProductContext);
  const queryKey = ["products", page, keyword];
  const queryFn = async () => {
    try {
      const res = await axios.get(
        `http://localhost:3000/products?page=${page}&limit=5&name=${keyword}`
      );
      return {
        products: res.data.data,
        totalPages: res.data.totalPages,
      };
    } catch (error) {
      if (error.response?.data?.message?.includes("out of bounds")) {
        return {
          products: [],
          totalPages: 0,
        };
      }
      throw error;
    }
  };

  return useQuery({ queryKey, queryFn });
};

export { useProductsData };
