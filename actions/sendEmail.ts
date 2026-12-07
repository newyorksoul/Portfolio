"use server";

import { Resend } from "resend";
import { validateString, getErrorMessage } from "@/lib/utils";

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export const sendEmail = async (formData: FormData) => {
  const senderEmail = formData.get("senderEmail");
  const message = formData.get("message");

  // simple server-side validation
  if (!validateString(senderEmail, 500)) {
    return { error: "Invalid sender email" };
  }
  if (!validateString(message, 5000)) {
    return { error: "Invalid message" };
  }
  if (!process.env.RESEND_API_KEY) {
    return { error: "The contact form isn't configured yet. Please email hello@kristoff.nyc." };
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const html = `<div style="font-family:system-ui,sans-serif;max-width:480px;margin:0 auto;padding:40px 0;color:#1d0f0b">
  <h2 style="margin:0 0 16px">New message from kristoff.nyc</h2>
  <p style="margin:0 0 16px"><strong>${escapeHtml(senderEmail)}</strong> wrote:</p>
  <p style="margin:0 0 32px;white-space:pre-wrap">${escapeHtml(message)}</p>
  <p style="margin:0;color:#6b4b3c;font-size:12px">Isle Byte, LLC ・ New York City</p>
</div>`;

  try {
    const { data, error } = await resend.emails.send({
      from: "Portfolio Contact Form <onboarding@resend.dev>",
      to: "kristoffxiii@outlook.com",
      subject: "Contact form message from kristoff.nyc",
      replyTo: senderEmail,
      html,
      text: `${senderEmail} wrote:\n\n${message}`,
    });
    if (error) return { error: error.message };
    return { data };
  } catch (error: unknown) {
    return { error: getErrorMessage(error) };
  }
};
