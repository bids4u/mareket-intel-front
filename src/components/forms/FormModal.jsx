import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import Modal from "../ui/Modal";
import Input from "../ui/Input";

export default function FormModal({
  open,
  onClose,
  title,
  schema,
  fields = [],
  onSubmit,
  defaultValues = {},
  submitLabel = "Save",
  loading = false,
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: schema ? yupResolver(schema) : undefined,
    mode: "onSubmit",
  });

  useEffect(() => {
    if (open) {
      reset(defaultValues || {});
    }
  }, [open]);

 

  const handleFormSubmit = async (data) => {
    await onSubmit(data);
    reset();
    onClose();
  };

  const renderField = (field) => {
    const error = errors[field.name];

    switch (field.type) {
      case "select":
        return (
          <div key={field.name} className="flex flex-col gap-1">
            <label className="text-sm font-medium">{field.label}</label>

            <select
              {...register(field.name)}
              className="border rounded-md px-3 py-2 focus:ring-2 focus:ring-orange-500"
            >
              <option value="">Select...</option>

              {field.options?.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            {error && <p className="text-red-500 text-xs">{error.message}</p>}
          </div>
        );

      case "textarea":
        return (
          <div key={field.name} className="flex flex-col gap-1">
            <label className="text-sm font-medium">{field.label}</label>

            <textarea
              {...register(field.name)}
              placeholder={field.placeholder}
              rows={3}
              className="border rounded-md px-3 py-2 focus:ring-2 focus:ring-orange-500"
            />

            {error && <p className="text-red-500 text-xs">{error.message}</p>}
          </div>
        );

      case "checkbox":
        return (
          <div key={field.name} className="flex items-center gap-2">
            <input type="checkbox" {...register(field.name)} />

            <label className="text-sm">{field.label}</label>
          </div>
        );

      case "file":
        return (
          <div key={field.name} className="flex flex-col gap-1">
            <label className="text-sm font-medium">{field.label}</label>

            <input type="file" {...register(field.name)} />

            {error && <p className="text-red-500 text-xs">{error.message}</p>}
          </div>
        );

      default:
        return (
          <Input
            key={field.name}
            label={field.label}
            type={field.type || "text"}
            placeholder={field.placeholder}
            {...register(field.name)}
            error={error}
          />
        );
    }
  };

  return (
    <Modal
      open={open}
      onClose={() => {
        reset();
        onClose();
      }}
      title={title}
    >
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        {fields.map(renderField)}

        <div className="flex justify-end gap-2 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="border px-4 py-2 rounded"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 disabled:opacity-50"
          >
            {loading ? "Saving..." : submitLabel}
          </button>
        </div>
      </form>
    </Modal>
  );
}
