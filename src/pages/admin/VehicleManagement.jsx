import { useState } from "react";

import DataTable from "../../components/tables/DataTable";
import TableToolbar from "../../components/tables/TableToolbar";
import FormModal from "../../components/forms/FormModal";

import { vehicleFields } from "../../forms/vehicle.fields";
import { vehicleSchema } from "../../schemas/vehicle.schema";

export default function Vehicles() {

  const [open, setOpen] = useState(false);

  const [vehicles, setVehicles] = useState([
    {
      id: 1,
      make: "Toyota",
      model: "Corolla",
      year: 2018,
      ktype: "KT20341",
    },
  ]);

  const columns = [
    { key: "make", label: "Make", sortable: true },
    { key: "model", label: "Model", sortable: true },
    { key: "year", label: "Year", sortable: true },
    { key: "ktype", label: "KType", sortable: true },
  ];

  return (
    <div className="space-y-6">

      <TableToolbar
        title="Vehicle Management"
        description="Manage all vehicles supported in the platform."
        actionLabel="Add Vehicle"
        onAction={() => setOpen(true)}
      />

      <DataTable columns={columns} data={vehicles} />

      <FormModal
        open={open}
        onClose={() => setOpen(false)}
        title="Add Vehicle"
        schema={vehicleSchema}
        fields={vehicleFields}
        onSubmit={(data) => {
          setVehicles((prev) => [
            ...prev,
            { id: Date.now(), ...data },
          ]);
          setOpen(false);
        }}
      />

    </div>
  );
}