import Form from "../components/form";
import { Link } from "react-router-dom";
import styles from "../components/form.module.css";

function RegisterPage() {
  const inputs = [
    { type: "text", name: "username", placeholder: "نام کاربری" },
    { type: "password", name: "password", placeholder: "رمز عبور" },
    { type: "password", name: "re-password", placeholder: "تکرار رمز عبور" },
  ];
  return (
    <div className={styles.formContainer}>
      <img src="/img/Botostart.png" />
      <h3>فرم ثبت نام</h3>
      <Form inputs={inputs} button="ثبت نام" />
      <Link to="/login">حساب کاربری دارید؟</Link>
    </div>
  );
}

export default RegisterPage;
