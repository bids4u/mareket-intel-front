import * as yup from "yup";

export const vehicleSchema = yup.object({
  make: yup.string().required("Make is required"),
  model: yup.string().required("Model is required"),
  year: yup
    .number()
    .required("Year is required")
    .min(1950)
    .max(new Date().getFullYear()),
  ktype: yup.string().required("KType is required"),
});