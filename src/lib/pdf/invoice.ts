import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { Order } from '@/types';

// Extend jsPDF with autotable types for TypeScript
declare module 'jspdf' {
    interface jsPDF {
        autoTable: any;
    }
}

export const generateInvoice = (order: Order) => {
    const doc = new jsPDF();

    // Header - Company Info
    doc.setFontSize(22);
    doc.setTextColor(21, 128, 61); // green-700
    doc.text('Gramathu Glow', 14, 20);

    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text('Authentic Village Beauty Essentials', 14, 26);
    doc.text('123 Green Valley, Tamil Nadu, India', 14, 30);
    doc.text('Contact: +91 98765 43210', 14, 34);

    // Invoice Title & Info
    doc.setFontSize(18);
    doc.setTextColor(0);
    doc.text('INVOICE', 140, 20);

    doc.setFontSize(10);
    doc.text(`Invoice #: ${order.orderNumber}`, 140, 26);
    doc.text(`Date: ${new Date(order.createdAt).toLocaleDateString()}`, 140, 30);
    doc.text(`Status: ${order.orderStatus.toUpperCase()}`, 140, 34);

    // Billing & Shipping
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Bill To:', 14, 50);
    doc.text('Ship To:', 105, 50);

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(order.shippingAddress.fullAddress, 14, 56, { maxWidth: 80 });
    doc.text(`${order.shippingAddress.city}, ${order.shippingAddress.state}, ${order.shippingAddress.pincode}`, 14, 66);

    doc.text(order.shippingAddress.fullAddress, 105, 56, { maxWidth: 80 });
    doc.text(`${order.shippingAddress.city}, ${order.shippingAddress.state}, ${order.shippingAddress.pincode}`, 105, 66);

    // Line Items Table
    const tableData = order.items.map(item => [
        item.name,
        item.variant,
        `Rs. ${item.price}`,
        item.quantity.toString(),
        `Rs. ${item.price * item.quantity}`
    ]);

    doc.autoTable({
        startY: 80,
        head: [['Product', 'Variant', 'Rate', 'Qty', 'Amount']],
        body: tableData,
        headStyles: { fillColor: [21, 128, 61] }, // green-700
        footStyles: { fillColor: [248, 250, 252], textColor: [0, 0, 0] },
        theme: 'grid'
    });

    // Totals
    const finalY = (doc as any).lastAutoTable.finalY + 10;

    doc.setFontSize(10);
    doc.text('Subtotal:', 140, finalY);
    doc.text(`Rs. ${order.subtotal}`, 175, finalY, { align: 'right' });

    doc.text('Shipping:', 140, finalY + 5);
    doc.text(`Rs. ${order.shippingCharge}`, 175, finalY + 5, { align: 'right' });

    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Grand Total:', 140, finalY + 15);
    doc.text(`Rs. ${order.totalAmount}`, 175, finalY + 15, { align: 'right' });

    // Footer
    doc.setFontSize(8);
    doc.setFont('helvetica', 'italic');
    doc.setTextColor(150);
    doc.text('Thank you for supporting village artisans and natural beauty!', 105, 270, { align: 'center' });
    doc.text('This is a computer generated invoice and does not require a signature.', 105, 275, { align: 'center' });

    // Save/Download
    doc.save(`Invoice_${order.orderNumber}.pdf`);
};
