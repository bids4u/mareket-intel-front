import { useState } from "react";

import DataTable from "../../components/tables/DataTable";
import EmptyState from "../../components/tables/EmptyState";
import TableToolbar from "../../components/tables/TableToolbar";
import FormModal from "../../components/forms/FormModal";
import Button from "../../components/ui/Button";

import { partFields } from "../../forms/part.fields";
import { partSchema } from "../../schemas/part.schema";
import { useNavigate } from "react-router-dom";

export default function PartCreation() {
  const [open, setOpen] = useState(false);

  const [parts, setParts] = useState([]);
  const navigate = useNavigate();
  const columns = [
    { key: "vehicle", label: "Vehicle", sortable: true },
    { key: "category", label: "Category", sortable: true },
    { key: "ktype", label: "KType", sortable: true },
    { key: "manufacturer", label: "Manufacturer", sortable: true },

    {
      key: "oem",
      label: "OEM",
      sortable: true,
    },

    {
      key: "competitor",
      label: "Competitor",
      sortable: true,
    },

    {
      key: "actions",
      label: "Actions",
      sortable: false,
      render: (row) => (
        <button
          className="text-red-500 text-sm hover:underline"
          onClick={() =>
            setParts((prev) => prev.filter((p) => p.id !== row.id))
          }
        >
          Delete
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <TableToolbar
        title="Parts Management"
        description="Create and manage vehicle parts."
        actionLabel="Create Part"
        onAction={() => setOpen(true)}
      >
        <Button
          onClick={() => navigate("/admin/parts/bulk")}
          className="border px-4 py-2 rounded-md hover:bg-gray-50"
        >
          Bulk Upload
        </Button>
      </TableToolbar>

      {parts.length === 0 ? (
        <EmptyState message="No parts created yet" />
      ) : (
        <DataTable columns={columns} data={parts} />
      )}

      <FormModal
        open={open}
        onClose={() => setOpen(false)}
        title="Create New Part"
        schema={partSchema}
        fields={partFields}
        submitLabel="Save Part"
        onSubmit={(data) => {
          setParts((prev) => [...prev, { id: Date.now(), ...data }]);

          setOpen(false);
        }}
      />
    </div>
  );
}
