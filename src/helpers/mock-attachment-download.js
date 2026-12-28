function createMockPdf() {
  const content =
    "BT /F1 16 Tf 72 720 Td (Mock attachment for download testing.) Tj ET";
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = [0];

  objects.forEach((object, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });

  const crossReferenceOffset = pdf.length;
  pdf += `xref\n0 ${offsets.length}\n0000000000 65535 f \n`;
  pdf += offsets
    .slice(1)
    .map((offset) => `${String(offset).padStart(10, "0")} 00000 n \n`)
    .join("");
  pdf += `trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${crossReferenceOffset}\n%%EOF`;

  return new Blob([pdf], { type: "application/pdf" });
}

function createMockJpeg() {
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 400;

  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Unable to create the mock image canvas.");
  }

  context.fillStyle = "#f4f1e8";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#29251e";
  context.font = "28px sans-serif";
  context.fillText("Mock attachment for download testing", 30, 70);

  const [, base64] = canvas.toDataURL("image/jpeg", 0.9).split(",");
  const bytes = Uint8Array.from(atob(base64), (character) =>
    character.charCodeAt(0),
  );

  return new Blob([bytes], { type: "image/jpeg" });
}

function createMockAttachment(file) {
  switch (file.type.toUpperCase()) {
    case "PDF":
      return createMockPdf();
    case "JPG":
    case "JPEG":
      return createMockJpeg();
    default:
      throw new Error(`Unsupported mock attachment type: ${file.type}`);
  }
}

export function downloadMockAttachment(file) {
  const blob = createMockAttachment(file);
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = objectUrl;
  link.download = file.name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}
