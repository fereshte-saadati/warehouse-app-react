import { Link } from "react-router-dom";
import registerSchema from "../schema/registerSchema";
import styles from "../pages/authPage.module.css";
import { useAddUser } from "../hooks/mutations";
import { useNavigate } from "react-router-dom";
import { getCookie } from "../utils/cookie";
import Form from "../components/Form";
import { useEffect } from "react";

const inputs = [
  { id: 1, type: "text", name: "userName", placeholder: "نام کاربری" },
  { id: 2, type: "password", name: "password", placeholder: "رمز عبور" },
  {
    id: 3,
    type: "password",
    name: "confirmPassword",
    placeholder: "تکرار رمز عبور",
  },
];

function RegisterPage() {
  const { mutate, isLoading, error } = useAddUser();

  const navigate = useNavigate();

  // useEffect(() => {
  //   const token = getCookie("token");
  //   if (token) {
  //     navigate("/products");
  //   }
  // }, []);

  const onSubmit = (formData) => {
    const userInfo = {
      username: formData.userName,
      password: formData.password,
    };

    mutate(userInfo, {
      onSuccess: () => navigate("/login"),
      onError: (error) => console.log(error),
    });
  };
  return (
    <>
    <h1 className={styles.header}>بوت کمپ بوتواستارت</h1>
    <div className={styles.formContainer}>
      <img src="/img/Botostart.png" />
      <h3>فرم ثبت نام</h3>
      {isLoading && <p>در حال ثبت...</p>}
      {error && <p>خطا در ثبت داده‌ها</p>}
      <Form inputs={inputs} schema={registerSchema} onSubmit={onSubmit} key="1">
        <button type="submit" className={styles.blueBtn}>
          ثبت نام
        </button>
      </Form>
      <Link to="/login">حساب کاربری دارید؟</Link>
    </div>
    </>
  );
}

export default RegisterPage;
