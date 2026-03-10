import { useState } from "react";

import DataTable from "../../components/tables/DataTable";
import EmptyState from "../../components/tables/EmptyState";
import TableToolbar from "../../components/tables/TableToolbar";
import FormModal from "../../components/forms/FormModal";

import { manufacturerFields } from "../../forms/manufacturer.fields";
import { manufacturerSchema } from "../../schemas/manufacturer.schema";

export default function Manufacturers() {

  const [open, setOpen] = useState(false);

  const [manufacturers, setManufacturers] = useState([
    {
      id: 1,
      name: "Bosch",
      country: "Germany",
      website: "https://bosch.com",
      status: "active",
    },
    {
      id: 2,
      name: "Denso",
      country: "Japan",
      website: "https://denso.com",
      status: "active",
    },
  ]);

  /* DELETE */

  const handleDelete = (id) => {
    setManufacturers((prev) =>
      prev.filter((m) => m.id !== id)
    );
  };

  /* TABLE */

  const columns = [
    { key: "name", label: "Manufacturer", sortable: true },

    { key: "country", label: "Country", sortable: true },

    {
      key: "website",
      label: "Website",
      sortable: false,
      render: (row) => (
        <a
          href={row.website}
          target="_blank"
          className="text-blue-500 hover:underline"
        >
          Visit
        </a>
      ),
    },

    {
      key: "status",
      label: "Status",
      sortable: true,
      render: (row) => (
        <span
          className={`px-2 py-1 text-xs rounded ${
            row.status === "active"
              ? "bg-green-100 text-green-700"
              : "bg-gray-100 text-gray-600"
          }`}
        >
          {row.status}
        </span>
      ),
    },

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
        title="Manufacturers Management"
        description="Manage automotive parts manufacturers."
        actionLabel="Add Manufacturer"
        onAction={() => setOpen(true)}
      />

      {manufacturers.length === 0 ? (
        <EmptyState message="No manufacturers found" />
      ) : (
        <DataTable
          columns={columns}
          data={manufacturers}
        />
      )}

      {/* FORM MODAL */}

      <FormModal
        open={open}
        onClose={() => setOpen(false)}
        title="Add Manufacturer"
        schema={manufacturerSchema}
        fields={manufacturerFields}
        submitLabel="Save Manufacturer"
        onSubmit={(data) => {

          setManufacturers((prev) => [
            ...prev,
            { id: Date.now(), ...data },
          ]);

          setOpen(false);

        }}
      />

    </div>
  );
}