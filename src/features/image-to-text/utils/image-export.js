export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function createDocxBlob(text) {
  const { Document, Paragraph, TextRun, Packer } = await import("docx");
  const paragraphs = text.split(/\r?\n/).map((line) =>
    new Paragraph({ children: [new TextRun(line)] })
  );
  const document = new Document({ sections: [{ children: paragraphs }] });
  return Packer.toBlob(document);
}

export function createSampleImageFile() {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 360;
    const context = canvas.getContext("2d");
    if (!context) {
      reject(new Error("Your browser could not create the OCR sample image."));
      return;
    }

    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#111827";
    context.textBaseline = "middle";
    context.font = "700 76px Arial, sans-serif";
    context.fillText("SNAPFREE OCR TEST", 64, 112);
    context.font = "600 58px Arial, sans-serif";
    context.fillText("ORDER 4821", 64, 244);
    canvas.toBlob((blob) => {
      canvas.width = 0;
      canvas.height = 0;
      if (!blob) {
        reject(new Error("The browser could not generate the OCR sample image."));
        return;
      }
      resolve(new File([blob], "snapfreetools-ocr-sample.png", { type: "image/png" }));
    }, "image/png");
  });
}
