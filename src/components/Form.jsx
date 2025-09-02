import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import styles from "./form.module.css";
function Form({ inputs, schema, onSubmit, button }) {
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
          />
          <p>{errors[input.name]?.message}</p>
        </div>
      ))}
      <button>{button}</button>
    </form>
  );
}

export default Form;
