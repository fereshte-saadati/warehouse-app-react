import { Link } from "react-router-dom";
import loginSchema from "../schema/loginSchema";
import styles from "../pages/authPage.module.css";
import { useLoginUser } from "../hooks/mutations";
import { useNavigate } from "react-router-dom";
import { setCookie, getCookie } from "../utils/cookie";
import Form from "../components/Form";
import { useEffect } from "react";
const inputs = [
  { type: "text", name: "userName", placeholder: "نام کاربری" },
  { type: "password", name: "password", placeholder: "رمز عبور" },
];
function LoginPage() {
  const { mutate, isLoading, error } = useLoginUser();

  const navigate = useNavigate();

  useEffect(() => {
    const token = getCookie("token");
    if (token) {
      navigate("/products");
    }
  }, []);

  const onSubmit = (formData) => {
    const userInfo = {
      username: formData.userName,
      password: formData.password,
    };

    mutate(userInfo, {
      onSuccess: (data) => {
        navigate("/products");
        setCookie("token", data.token);
      },
      onError: (error) => console.log(error),
    });
  };
  return (
    <>
      <h1 className={styles.header}>بوت کمپ بوتواستارت</h1>
      <div className={styles.formContainer}>
        <img src="/img/Botostart.png" />
        <h3>فرم ورود</h3>
        {isLoading && <p>در حال ثبت...</p>}
        {error && <p>خطا در ثبت داده‌ها</p>}
        <Form inputs={inputs} schema={loginSchema} onSubmit={onSubmit} key="1">
          <button type="submit" className={styles.blueBtn}>
            ورود
          </button>
        </Form>
        <Link to="/register">ایجاد حساب کاربری!</Link>
      </div>
    </>
  );
}

export default LoginPage;
