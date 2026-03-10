export const vehicleFields = [
  {
    name: "make",
    label: "Make",
    placeholder: "Toyota",
  },
  {
    name: "model",
    label: "Model",
    placeholder: "Corolla",
  },
  {
    name: "year",
    label: "Year",
    type: "number",
  },
  {
    name: "ktype",
    label: "KType",
  },
  {
    name: "fuel",
    label: "Fuel Type",
    type: "select",
    options: [
      { label: "Petrol", value: "petrol" },
      { label: "Diesel", value: "diesel" },
      { label: "Electric", value: "electric" },
    ],
  },
  {
    name: "notes",
    label: "Notes",
    type: "textarea",
  },
];