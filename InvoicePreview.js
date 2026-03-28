import React, { useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const InvoicePreview = ({ invoice, subtotal, taxAmount, total }) => {
  const pdfRef = useRef();

  const downloadPDF = () => {
    html2canvas(pdfRef.current, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });
      const imgWidth = 210;
      const pageHeight = 297;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      const scaledHeight = pageHeight - 10;
      const scaledWidth = (scaledHeight * imgWidth) / imgHeight;

      pdf.addImage(imgData, "PNG", (imgWidth - scaledWidth) / 2, 5, scaledWidth, scaledHeight);
      pdf.save("invoice.pdf");
    });
  };

  const printInvoice = () => {
    window.print();
  };

  return (
    <div>
      <div ref={pdfRef} className="invoice-preview">
        <h2>Invoice</h2>
        <p><b>Name:</b> {invoice.clientName}</p>
        <p><b>Address:</b> {invoice.address}</p>
        <p><b>Invoice No:</b> {invoice.invoiceNumber}</p>
        <p><b>Date:</b> {invoice.date}</p>

        <table>
          <thead>
            <tr>
              <th>Description</th>
              <th>Qty</th>
              <th>Rate</th>
              <th>Total</th>
            </tr>
          </thead>

          <tbody>
            {invoice.items.map((item, i) => (
              <tr key={i}>
                <td>{item.desc}</td>
                <td>{item.qty}</td>
                <td>{item.rate}</td>
                <td>{item.qty * item.rate}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h3>Subtotal: ₹ {subtotal}</h3>
        <h3>Tax: ₹ {taxAmount}</h3>
        <h2>Total: ₹ {total}</h2>
      </div>

      <button onClick={downloadPDF}>Download PDF</button>
      <button onClick={printInvoice}>Print</button>
    </div>
  );
};

export default InvoicePreview;