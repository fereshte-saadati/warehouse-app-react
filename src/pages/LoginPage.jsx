import Form from "../components/Form";
import { Link } from "react-router-dom";
import loginSchema from "../schema/loginSchema";
import styles from "../pages/authPage.module.css";
const inputs = [
  { type: "text", name: "userName", placeholder: "نام کاربری" },
  { type: "password", name: "password", placeholder: "رمز عبور" },
];
const onSubmit = () => console.log("form submited");
function LoginPage() {
  return (
    <div className={styles.formContainer}>
      <img src="/img/Botostart.png" />
      <h3>فرم ورود</h3>
      <Form
        inputs={inputs}
        schema={loginSchema}
        onSubmit={onSubmit}
        button="ورود"
      />
      <Link to="/register">ایجاد حساب کاربری!</Link>
    </div>
  );
}

export default LoginPage;
