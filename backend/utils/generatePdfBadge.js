const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

const generatePdfBadge = async (pass) => {
  const doc = new PDFDocument({ size: "a7", margin: 20 });
  const filePath = path.join("passes", `${pass.passCode}.pdf`);

  // Ensure directory exists
  if (!fs.existsSync("passes")) {
    fs.mkdirSync("passes");
  }

  doc.pipe(fs.createWriteStream(filePath));

  // Header
  doc.fontSize(16).text("Visitor Badge", { align: "center" });
  doc.moveDown();

  try {
    const qrUrl =
      "https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=" +
      pass.passCode;
    const res = await fetch(qrUrl);
    const buf = Buffer.from(await res.arrayBuffer());
    doc.image(buf, { fit: [60, 60], align: "center" });
    doc.moveDown();
  } catch (e) {
    console.log("QR code error:", e.message);
  }

  // Agency
  doc.fontSize(12).text(`Agency: ${pass.agencyId.name}`);
  doc.moveDown();

  // Visitor
  doc.text(`Visitor: ${pass.visitorName}`);
  doc.text(`Email: ${pass.visitorEmail}`);
  doc.moveDown();

  // Host
  doc.text(`Host: ${pass.hostId.name}`);
  doc.text(`Host Email: ${pass.hostId.email}`);
  doc.moveDown();

  // Schedule
  doc.text(`Check-in: ${new Date(pass.scheduledCheckin).toLocaleString()}`);
  doc.moveDown();

  // Pass Code
  doc.fontSize(14).text(`#${pass.passCode}`, { align: "center" });

  doc.end();
  return filePath;
};

module.exports = generatePdfBadge;
