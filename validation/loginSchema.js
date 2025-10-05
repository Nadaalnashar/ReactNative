import * as Yup from "yup";

export default Yup.object({
  username: Yup.string().min(3, "More than 2 chars").required("Username required"),
  password: Yup.string().min(9, "More than 8 chars").required("Password required"),
  email: Yup.string().email("Invalid email").required("Email required"),
  phone: Yup.string()
    .matches(/^[0-9]+$/, "Must be numbers")
    .required("Phone required"),
});
