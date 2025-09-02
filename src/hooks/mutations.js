import { useMutation } from "@tanstack/react-query";
import api from "../services/config.js";

const useAddUser = () => {
  try {
    const mutationFn = async (data) => {
      const res = await api.post("/auth/register", data);
      return res.data;
    };
    return useMutation({ mutationFn });
  } catch (err) {
    console.log("❌ Register Error:", err);
    throw err;
  }
};

const useLoginUser = () => {
  try {
    const mutationFn = async (data) => {
      const res = await api.post("/auth/login", data);
      return res.data;
    };
    return useMutation({ mutationFn });
  } catch (err) {
    console.log("❌ Login Error:", err);
    throw err;
  }
};

export { useAddUser, useLoginUser };
