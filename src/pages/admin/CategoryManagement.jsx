import { useState } from "react";

import DataTable from "../../components/tables/DataTable";
import EmptyState from "../../components/tables/EmptyState";
import TableToolbar from "../../components/tables/TableToolbar";
import FormModal from "../../components/forms/FormModal";

import { categoryFields } from "../../forms/category.fields";
import { categorySchema } from "../../schemas/category.schema";

export default function CategoryManagement() {

  const [open, setOpen] = useState(false);

  const [categories, setCategories] = useState([
    {
      id: 1,
      name: "Brake Pads",
      description: "Brake pad components for vehicles",
    },
    {
      id: 2,
      name: "Oil Filters",
      description: "Engine oil filtration components",
    },
  ]);

  /* DELETE */

  const handleDelete = (id) => {
    setCategories((prev) =>
      prev.filter((c) => c.id !== id)
    );
  };

  /* TABLE */

const columns = [
  {
    key: "image",
    label: "Image",
    sortable: false,
    render: (row) => (
      <img
        src={row.image}
        alt={row.name}
        className="w-12 h-12 rounded object-cover"
      />
    ),
  },

  { key: "name", label: "Category Name", sortable: true },

  { key: "description", label: "Description", sortable: true },

  {
    key: "actions",
    label: "Actions",
    sortable: false,
    render: (row) => (
      <div className="flex gap-3">

        <button className="text-blue-500 text-sm hover:underline">
          Edit
        </button>

        <button
          className="text-red-500 text-sm hover:underline"
          onClick={(e) => {
            e.stopPropagation();
            handleDelete(row.id);
          }}
        >
          Delete
        </button>

      </div>
    ),
  },
];

  return (
    <div className="space-y-6">

      <TableToolbar
        title="Category Management"
        description="Manage automotive part categories."
        actionLabel="Add Category"
        onAction={() => setOpen(true)}
      />

      {categories.length === 0 ? (
        <EmptyState message="No categories found" />
      ) : (
        <DataTable
          columns={columns}
          data={categories}
        />
      )}

      {/* FORM MODAL */}

      <FormModal
        open={open}
        onClose={() => setOpen(false)}
        title="Add Category"
        schema={categorySchema}
        fields={categoryFields}
        submitLabel="Save Category"
        onSubmit={(data) => {
          setCategories((prev) => [
            ...prev,
            { id: Date.now(), ...data },
          ]);
          setOpen(false);
        }}
      />

    </div>
  );
}