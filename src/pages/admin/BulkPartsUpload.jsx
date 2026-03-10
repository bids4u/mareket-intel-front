import { useState } from "react";

import Stepper from "../../components/ui/Stepper";
import DropzoneUpload from "../../components/upload/DropzoneUpload";
import DataTable from "../../components/tables/DataTable";
import TableToolbar from "../../components/tables/TableToolbar";

export default function BulkPartsUpload() {

  const [step, setStep] = useState(1);

  const [fileName, setFileName] = useState("");
  const [headers, setHeaders] = useState([]);
  const [rows, setRows] = useState([]);
  const [mapping, setMapping] = useState({});

  const fields = [
    "vehicle",
    "category",
    "ktype",
    "manufacturer",
    "oem",
    "competitor",
  ];

  const columns = fields.map((f) => ({
    key: f,
    label: f.toUpperCase(),
  }));

  /* DOWNLOAD TEMPLATE */

  const downloadTemplate = () => {

    const csv =
`vehicle,category,ktype,manufacturer,oem,competitor
Toyota Corolla 2018,Brake Pads,KT20341,Bosch,0986424799,BP123
Ford Ranger 2020,Oil Filter,KT99822,Denso,OF8832,OFX33`;

    const blob = new Blob([csv], { type: "text/csv" });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "parts_template.csv";
    link.click();

  };

  /* UPLOAD */

  const handleUploadFile = (file) => {

    setFileName(file.name);

    const reader = new FileReader();

    reader.onload = (event) => {

      const text = event.target.result;

      const lines = text.split("\n").map((l) => l.trim());

      const csvHeaders = lines[0].split(",");

      const csvRows = lines.slice(1).map((line, index) => {

        const values = line.split(",");

        const row = {};

        csvHeaders.forEach((h, i) => {
          row[h] = values[i];
        });

        return { id: index, ...row };

      });

      setHeaders(csvHeaders);
      setRows(csvRows);

      autoMap(csvHeaders);

      setStep(2);

    };

    reader.readAsText(file);

  };

  /* AUTO COLUMN MAPPING */

  const autoMap = (headers) => {

    const map = {};

    fields.forEach((field) => {

      const found = headers.find((h) =>
        h.toLowerCase().includes(field)
      );

      if (found) map[field] = found;

    });

    setMapping(map);

  };

  /* APPLY MAPPING */

  const applyMapping = () => {

    const mapped = rows.map((row, index) => {

      const newRow = { id: index };

      fields.forEach((f) => {

        const header = mapping[f];
        newRow[f] = row[header];

      });

      return newRow;

    });

    setRows(mapped);

    setStep(3);

  };

  /* IMPORT */

  const handleImport = () => {

    alert(`Imported ${rows.length} parts`);

    setStep(1);
    setRows([]);
    setHeaders([]);
    setMapping({});

  };

  return (
    <div className="space-y-8">

      <TableToolbar
        title="Bulk Parts Import"
        description="Upload large datasets of automotive parts."
      />

      <Stepper
        steps={[
          "Upload CSV",
          "Column Mapping",
          "Preview",
          "Import",
        ]}
        currentStep={step}
      />

      {/* STEP 1 */}

      {step === 1 && (

        <div className="bg-white rounded-xl shadow p-10 space-y-6">

          <DropzoneUpload onFile={handleUploadFile} />

          <div className="flex justify-center">
            <button
              onClick={downloadTemplate}
              className="border px-4 py-2 rounded hover:bg-gray-50"
            >
              Download CSV Template
            </button>
          </div>

        </div>

      )}

      {/* STEP 2 COLUMN MAPPING */}

      {step === 2 && (

        <div className="bg-white rounded-xl shadow p-8 space-y-6">

          <h3 className="font-semibold">
            Map CSV Columns
          </h3>

          <p className="text-sm text-gray-500">
            File: {fileName} • {rows.length} rows detected
          </p>

          {fields.map((field) => (

            <div key={field} className="flex items-center gap-4">

              <div className="w-40 font-medium">
                {field}
              </div>

              <select
                className="border px-3 py-2 rounded"
                value={mapping[field] || ""}
                onChange={(e) =>
                  setMapping({
                    ...mapping,
                    [field]: e.target.value,
                  })
                }
              >

                <option value="">
                  Select Column
                </option>

                {headers.map((h) => (
                  <option key={h} value={h}>
                    {h}
                  </option>
                ))}

              </select>

            </div>

          ))}

          <button
            onClick={applyMapping}
            className="bg-orange-500 text-white px-6 py-2 rounded"
          >
            Continue
          </button>

        </div>

      )}

      {/* STEP 3 PREVIEW */}

      {step === 3 && (

        <div className="space-y-4">

          <DataTable
            columns={columns}
            data={rows}
          />

          <div className="flex justify-end">

            <button
              onClick={() => setStep(4)}
              className="bg-orange-500 text-white px-6 py-2 rounded"
            >
              Import {rows.length} Parts
            </button>

          </div>

        </div>

      )}

      {/* STEP 4 */}

      {step === 4 && (

        <div className="bg-white rounded-xl shadow p-10 text-center space-y-6">

          <h2 className="text-xl font-semibold">
            Ready to Import
          </h2>

          <p className="text-gray-500">
            {rows.length} parts will be imported.
          </p>

          <button
            onClick={handleImport}
            className="bg-orange-500 text-white px-8 py-2 rounded"
          >
            Confirm Import
          </button>

        </div>

      )}

    </div>
  );
}