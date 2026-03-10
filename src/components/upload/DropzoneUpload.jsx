import { useDropzone } from "react-dropzone";

export default function DropzoneUpload({ onFile }) {

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { "text/csv": [".csv"] },
    multiple: false,
    onDrop: (files) => {
      if (files.length) onFile(files[0]);
    },
  });

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition
      ${
        isDragActive
          ? "border-orange-500 bg-orange-50"
          : "border-gray-300 hover:border-orange-400"
      }`}
    >
      <input {...getInputProps()} />

      <div className="space-y-3">

        <div className="text-4xl">📂</div>

        <p className="text-gray-700 font-medium">
          Drag & drop your CSV file
        </p>

        <p className="text-sm text-gray-400">
          or click to browse
        </p>

      </div>
    </div>
  );
}