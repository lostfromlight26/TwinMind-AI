"use client";

import { useState } from "react";

export default function PdfUploader() {
  const [fileName, setFileName] = useState("");

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (file) {
      setFileName(file.name);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow">
      <h2 className="text-2xl font-bold mb-4 text-black">
        Upload PDF
      </h2>

      <input
        type="file"
        accept=".pdf"
        onChange={handleFileChange}
      />

      {fileName && (
        <p className="mt-4 text-green-600 font-semibold">
          Uploaded: {fileName}
        </p>
      )}
    </div>
  );
}