export const partFields = [
  {
    name: "vehicle",
    label: "Vehicle",
    type: "select",
    options: [
      { label: "Toyota Corolla 2018", value: "corolla-2018" },
      { label: "Ford Ranger 2020", value: "ranger-2020" },
    ],
  },

  {
    name: "category",
    label: "Category",
    type: "select",
    options: [
      { label: "Brake Pads", value: "brake-pads" },
      { label: "Oil Filters", value: "oil-filters" },
      { label: "Air Filters", value: "air-filters" },
    ],
  },

  {
    name: "ktype",
    label: "KType",
    placeholder: "KT20341",
  },

  {
    name: "manufacturer",
    label: "Manufacturer",
    placeholder: "Bosch",
  },

  {
    name: "oem",
    label: "OEM Number",
    placeholder: "OEM-12345",
  },

  {
    name: "competitor",
    label: "Competitor Part",
    placeholder: "COMP-9988",
  },
];