function Form({ inputs, button }) {
  return (
    <form style={{ display: "flex", flexDirection: "column" }}>
      {inputs.map((input) => (
        <input
          type={input.type}
          name={input.name}
          placeholder={input.placeholder}
        />
      ))}
      <button>{button}</button>
    </form>
  );
}

export default Form;
