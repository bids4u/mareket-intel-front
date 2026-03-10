import * as yup from "yup";

export const manufacturerSchema = yup.object({

  name: yup
    .string()
    .required("Manufacturer name is required"),

  country: yup
    .string()
    .required("Country is required"),

  website: yup
    .string()
    .url("Invalid URL")
    .required("Website is required"),

  status: yup
    .string()
    .required("Status is required"),

});