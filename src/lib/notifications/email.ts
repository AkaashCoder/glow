export async function sendEmail({ to, subject, html }: { to: string; subject: string; html: string }) {
    // Placeholder for Email Service (SendGrid/Nodemailer)
    console.log(`[EMAIL SENT] to: ${to}, subject: ${subject}`);
    return { success: true };
}

export const emailTemplates = {
    orderConfirmation: (order: any, userName: string) => `
    <h1>Order Confirmed!</h1>
    <p>Hi ${userName},</p>
    <p>Your order #${order.orderNumber} for ₹${order.totalAmount} has been placed successfully.</p>
    <p>We are preparing your items for shipment.</p>
  `,
    orderShipped: (order: any, userName: string) => `
    <h1>Order Shipped!</h1>
    <p>Hi ${userName},</p>
    <p>Your order #${order.orderNumber} is on its way.</p>
    <p>Tracking ID: ${order.trackingNumber || 'Awaiting'}</p>
  `,
};
