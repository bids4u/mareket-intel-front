import * as yup from "yup";

export const partSchema = yup.object({

  vehicle: yup
    .string()
    .required("Vehicle is required"),

  category: yup
    .string()
    .required("Category is required"),

  ktype: yup
    .string()
    .required("KType is required"),

  manufacturer: yup
    .string()
    .required("Manufacturer is required"),

  oem: yup
    .string()
    .required("OEM number is required"),

  competitor: yup
    .string()
    .required("Competitor part number is required"),

});