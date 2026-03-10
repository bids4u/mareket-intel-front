export const supplierFields = [
  {
    name: "name",
    label: "Supplier Name",
    placeholder: "Repco",
  },

  {
    name: "country",
    label: "Country",
    placeholder: "Australia",
  },

  {
    name: "contact",
    label: "Contact Email",
    placeholder: "contact@supplier.com",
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