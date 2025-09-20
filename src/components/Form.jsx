import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import styles from "./form.module.css";
function Form({ inputs, schema, onSubmit, children }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });
  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      {inputs.map((input) => (
        <div className={styles.inputGroup} key={input.id}>
          <input
            {...register(`${input.name}`)}
            type={input.type}
            placeholder={input.placeholder}
            defaultValue={input.value}
          />
          <p>{errors[input.name]?.message}</p>
        </div>
      ))}
      {children}
    </form>
  );
}

export default Form;
