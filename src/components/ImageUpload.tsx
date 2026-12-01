import React, { useState } from "react";
import { imageToBase64 } from "../helper/converter";

interface ImageUploadProps {
  onImageConverted: (base64: string, file: File) => void;
}

const ImageUpload: React.FC<ImageUploadProps> = ({
  onImageConverted,
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;
    console.log(file.type);
    
    if (!file.type.startsWith("image/")) {
      setError("Kérlek, képfájlt válassz!");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const base64 = await imageToBase64(file);
      onImageConverted(base64, file);
    } catch (err) {
      setError("Hiba történt a kép feldolgozása során.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        disabled={loading}
      />

      {loading && <p>Kép feldolgozása...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default ImageUpload;
