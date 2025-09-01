import React, { useState } from "react";

export default function DynamicForm() {
  const [fields, setFields] = useState([{ name: "", email: "" }]);
  const [errors, setErrors] = useState([]);

  // Tambah field baru
  const addField = () => {
    setFields([...fields, { name: "", email: "" }]);
  };

  // Hapus field berdasarkan index
  const removeField = (index) => {
    const newFields = [...fields];
    newFields.splice(index, 1);
    setFields(newFields);
  };

  // Handle input change
  const handleChange = (index, e) => {
    const { name, value } = e.target;
    const newFields = [...fields];
    newFields[index][name] = value;
    setFields(newFields);
  };

  // Validasi sederhana
  const validate = () => {
    const newErrors = [];
    fields.forEach((field, i) => {
      let fieldErrors = {};
      if (!field.name) fieldErrors.name = "Name is required";
      if (!field.email) {
        fieldErrors.email = "Email is required";
      } else if (!/\S+@\S+\.\S+/.test(field.email)) {
        fieldErrors.email = "Invalid email format";
      }
      newErrors[i] = fieldErrors;
    });
    setErrors(newErrors);
    return newErrors.every((err) => Object.keys(err).length === 0);
  };

  // Submit handler
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Form submitted successfully ✅");
      console.log(fields);
    }
  };

  return (
    <div className="w-full mx-80 p-6 bg-white shadow-xl rounded-2xl">
      <h2 className="text-2xl font-bold mb-4">Dynamic Form</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {fields.map((field, index) => (
          <div
            key={index}
            className="p-4 border rounded-lg flex flex-col gap-3 bg-gray-50 relative"
          >
            <div>
              <label className="block text-sm font-medium">Name</label>
              <input
                type="text"
                name="name"
                value={field.name}
                onChange={(e) => handleChange(index, e)}
                className="mt-1 block w-full border p-2 rounded-lg focus:ring focus:ring-blue-300"
              />
              {errors[index]?.name && (
                <p className="text-red-500 text-sm">{errors[index].name}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium">Email</label>
              <input
                type="email"
                name="email"
                value={field.email}
                onChange={(e) => handleChange(index, e)}
                className="mt-1 block w-full border p-2 rounded-lg focus:ring focus:ring-blue-300"
              />
              {errors[index]?.email && (
                <p className="text-red-500 text-sm">{errors[index].email}</p>
              )}
            </div>

            {fields.length > 1 && (
              <button
                type="button"
                onClick={() => removeField(index)}
                className="absolute top-2 right-2 text-red-500"
              >
                ✕
              </button>
            )}
          </div>
        ))}

        <div className="flex gap-3">
          <button
            type="button"
            onClick={addField}
            className="px-4 py-2 bg-green-500 text-white rounded-lg"
          >
            + Add Field
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}

