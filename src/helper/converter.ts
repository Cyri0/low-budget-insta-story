export function imageToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Nem sikerült a fájlt Base64 formátumba alakítani."));
      }
    };

    reader.onerror = () => {
      reject(reader.error ?? new Error("Fájlolvasási hiba."));
    };

    reader.readAsDataURL(file);
  });
}