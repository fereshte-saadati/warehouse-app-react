export const productReducer = (state, action) => {
  switch (action.type) {
    case "SET_PRODUCTS":
      return { ...state, products: action.payload };
    case "SET_PRODUCT":
      return { ...state, product: action.payload };
    case "TOGGLE_SELECTED":
      const isSelected = state.selectedProducts.includes(action.payload);
      return {
        ...state,
        selectedProducts: isSelected
          ? state.selectedProducts.filter((id) => id !== action.payload)
          : [...state.selectedProducts, action.payload],
      };
    case "ADD_PRODUCT":
      return {
        ...state,
        products: [...state.products, action.payload],
        product: {
          id: "",
          name: "",
          email: "",
          phone: "",
          job: "",
        },
      };
    case "SET_EDIT_MODE":
      const selectedToEdit = state.products.find(
        (p) => p.id === action.payload
      );
      return {
        ...state,
        editMode: true,
        product: selectedToEdit,
        modalShow: "",
      };
    case "EDIT_PRODUCT":
      const newProducts = state.products.map((p) =>
        p.id === action.payload.id ? action.payload : c
      );
      return {
        ...state,
        editMode: false,
        products: newProducts,
        product: {
          id: "",
          name: "",
          email: "",
          phone: "",
          job: "",
        },
      };
    case "DELETE_PRODUCT":
      return {
        ...state,
        products: state.products.filter((p) => p.id !== action.payload),
        selectedRow: "",
        modalShow: "",
      };
    case "CHANGE_INPUT":
      return {
        ...state,
        product: {
          ...state.product,
          [action.payload.name]: action.payload.value,
        },
      };
    case "CLEAR_SELECTED":
      return {
        ...state,
        products: state.products.filter(
          (p) => !state.selectedProducts.includes(p.id)
        ),
        selectedProducts: [],
        modalShow: "",
      };
    case "SERVER-ERROR":
      return { ...state, serverError: action.payload };
    case "OPEN-DELETE":
      return { ...state, modalShow: "delete", selectedRow: action.payload };
    case "OPEN-BULK-DELETE":
      return { ...state, modalShow: "bulkDelete" };
    case "OPEN-EDIT":
      return { ...state, modalShow: "edit", selectedRow: action.payload };
    case "CLOSE-MODAL":
      return { ...state, modalShow: "" };
    default:
      return state;
  }
};
