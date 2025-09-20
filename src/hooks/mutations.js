import { useMutation } from "@tanstack/react-query";
import api from "../services/config.js";

const useAddUser = () => {
  const mutationFn = async (data) => {
    const res = await api.post("/auth/register", data);
    return res.data;
  };
  return useMutation({ mutationFn });
};

const useLoginUser = () => {
  const mutationFn = (data) => api.post("auth/login", data);
  return useMutation({ mutationFn });
};

const useEditProduct = () => {
  const mutationFn = async ({ id, data }) => {
    const res = await api.put(`/products/${id}`, data);
    return res.data;
  };
  return useMutation({ mutationFn });
};

const useDeleteProduct = () => {
  const mutationFn = async (id) => {
    const res = await api.delete(`/products/${id}`);
    return res.data;
  };
  return useMutation({ mutationFn });
};
const useAddProduct = () => {
  const mutationFn = async (data) => {
    const res = await api.post("/products", data);
    return res.data;
  };
  return useMutation({ mutationFn });
};

export {
  useAddUser,
  useLoginUser,
  useEditProduct,
  useDeleteProduct,
  useAddProduct,
};
