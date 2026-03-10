import * as yup from "yup";

export const supplierSchema = yup.object({

  name: yup
    .string()
    .required("Supplier name is required"),

  country: yup
    .string()
    .required("Country is required"),

  contact: yup
    .string()
    .email("Invalid email")
    .required("Contact email is required"),

  status: yup
    .string()
    .required("Status is required"),

});