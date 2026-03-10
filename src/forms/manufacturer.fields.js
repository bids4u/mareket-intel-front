export const manufacturerFields = [
  {
    name: "name",
    label: "Manufacturer Name",
    placeholder: "Bosch",
  },

  {
    name: "country",
    label: "Country",
    placeholder: "Germany",
  },

  {
    name: "website",
    label: "Website",
    placeholder: "https://bosch.com",
  },

  {
    name: "status",
    label: "Status",
    type: "select",
    options: [
      { label: "Active", value: "active" },
      { label: "Inactive", value: "inactive" },
    ],
  },
];