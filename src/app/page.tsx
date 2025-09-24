"use client"; // <-- Add this at the very top

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [processedText, setProcessedText] = useState("");

  const handleProcessImage = () => {
    if (imageFile) {
      setProcessedText(`This image is ready for analysis: ${imageFile.name}`);
    } else {
      setProcessedText("Please upload an image first!");
    }
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-8 bg-gray-100">
      <h1 className="text-4xl font-bold mb-6">Computer Vision Demo</h1>

      <div className="mb-6">
        <Image
          src="https://images.unsplash.com/photo-1677442136019-21780ecad995"
          alt="Computer Vision"
          width={500}
          height={300}
          className="rounded-lg shadow-lg"
        />
      </div>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImageFile(e.target.files?.[0] || null)}
        className="mb-4 p-2 border rounded"
      />

      <button
        onClick={handleProcessImage}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Process Image
      </button>

      {processedText && (
        <p className="mt-4 text-gray-700 font-medium">{processedText}</p>
      )}
    </main>
  );
}
