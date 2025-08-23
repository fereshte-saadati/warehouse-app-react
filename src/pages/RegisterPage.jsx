import Form from "../components/Form";
import { Link } from "react-router-dom";
import registerSchema from "../schema/registerSchema";
import styles from "../pages/authPage.module.css";

const inputs = [
  { type: "text", name: "userName", placeholder: "نام کاربری" },
  { type: "password", name: "password", placeholder: "رمز عبور" },
  { type: "password", name: "confirmPassword", placeholder: "تکرار رمز عبور" },
];
const onSubmit = () => console.log("form submited");
function RegisterPage() {
  return (
    <div className={styles.formContainer}>
      <img src="/img/Botostart.png" />
      <h3>فرم ثبت نام</h3>
      <Form
        inputs={inputs}
        schema={registerSchema}
        onSubmit={onSubmit}
        button="ثبت نام"
      />
      <Link to="/login">حساب کاربری دارید؟</Link>
    </div>
  );
}

export default RegisterPage;
