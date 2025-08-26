import { useQuery } from "@tanstack/react-query";
import axios from "axios";
const useProductsData = () => {
  const queryKey = ["products"];

  const queryFn = async () => {
    const res = await axios.get(
      "http://localhost:3000/products?page=1&limit=10"
    );
    return res.data.data;
  };

  return useQuery({ queryKey, queryFn });
};

export { useProductsData };
