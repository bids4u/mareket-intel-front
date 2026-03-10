import { useState } from "react";

import DataTable from "../../components/tables/DataTable";
import EmptyState from "../../components/tables/EmptyState";
import TableToolbar from "../../components/tables/TableToolbar";
import FormModal from "../../components/forms/FormModal";

import { supplierFields } from "../../forms/supplier.fields";
import { supplierSchema } from "../../schemas/supplier.schema";
import { useNavigate } from "react-router-dom";

export default function Suppliers() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const [suppliers, setSuppliers] = useState([
    {
      id: 1,
      name: "Repco",
      country: "Australia",
      contact: "contact@repco.com",
      status: "active",
    },
    {
      id: 2,
      name: "Burson Auto",
      country: "Australia",
      contact: "info@burson.com",
      status: "active",
    },
  ]);

  /* DELETE */

  const handleDelete = (id) => {
    setSuppliers((prev) => prev.filter((s) => s.id !== id));
  };

  /* TABLE */

  const columns = [
    { key: "name", label: "Supplier", sortable: true },

    { key: "country", label: "Country", sortable: true },

    { key: "contact", label: "Contact Email", sortable: true },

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

          <button
            className="text-orange-500 text-sm hover:underline"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/admin/bulk-upload`);
            }}
          >
            Bulk Parts
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <TableToolbar
        title="Suppliers Management"
        description="Manage automotive parts suppliers."
        actionLabel="Add Supplier"
        onAction={() => setOpen(true)}
      />

      {suppliers.length === 0 ? (
        <EmptyState message="No suppliers found" />
      ) : (
        <DataTable columns={columns} data={suppliers} />
      )}

      {/* FORM MODAL */}

      <FormModal
        open={open}
        onClose={() => setOpen(false)}
        title="Add Supplier"
        schema={supplierSchema}
        fields={supplierFields}
        submitLabel="Save Supplier"
        onSubmit={(data) => {
          setSuppliers((prev) => [...prev, { id: Date.now(), ...data }]);

          setOpen(false);
        }}
      />
    </div>
  );
}
