import nodemailer from 'nodemailer';

export async function sendContactEmail(contact) {
  const to = process.env.CONTACT_TO_EMAIL || 'teamsmartvings@gmail.com';

  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.warn('SMTP mail configuration is missing; contact email was not sent.');
    return { sent: false, reason: 'smtp_not_configured' };
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: String(process.env.SMTP_SECURE || 'false') === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const subject = `New Website Enquiry from ${contact.name || 'Smartvings contact form'}`;
  const text = [
    `Name: ${contact.name || 'N/A'}`,
    `Email: ${contact.email || 'N/A'}`,
    `Company: ${contact.company || 'N/A'}`,
    `Company Vision: ${contact.companyVision || 'N/A'}`,
    `Service: ${contact.service || 'N/A'}`,
    `Budget: ${contact.budget || 'N/A'}`,
    `Timeline: ${contact.timeline || 'N/A'}`,
    '',
    'Project Details:',
    `${contact.message || 'No message given'}`,
  ].join('\n');

  await transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to,
    replyTo: contact.email,
    subject,
    text,
    html: `<div style="font-family:Arial,sans-serif; line-height:1.6;">
      <h2>New Smartvings Enquiry</h2>
      <p><strong>Name:</strong> ${contact.name || 'N/A'}</p>
      <p><strong>Email:</strong> ${contact.email || 'N/A'}</p>
      <p><strong>Company:</strong> ${contact.company || 'N/A'}</p>
      <p><strong>Company Vision:</strong> ${contact.companyVision || 'N/A'}</p>
      <p><strong>Service:</strong> ${contact.service || 'N/A'}</p>
      <p><strong>Budget:</strong> ${contact.budget || 'N/A'}</p>
      <p><strong>Timeline:</strong> ${contact.timeline || 'N/A'}</p>
      <hr />
      <p><strong>Project Details:</strong></p>
      <p>${(contact.message || 'No message given').replace(/\n/g, '<br />')}</p>
    </div>`,
  });

  return { sent: true };
}
