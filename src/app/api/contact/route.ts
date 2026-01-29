import { NextResponse } from "next/server";
import sendgrid from "@sendgrid/mail";
import { contactSchema } from "@/lib/schemas";

sendgrid.setApiKey(process.env.SENDGRID_API_KEY as string);

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Validate request body with Zod
    const result = contactSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: "Invalid data", details: result.error.format() },
        { status: 400 }
      );
    }

    const { fullname, email, phone, message } = result.data;

    const res = await sendgrid.send({
      to: "support@9xtream4k.com",
      from: "support@9xtream4k.com",
      replyTo: email,
      subject: `New Contact Form Submission from ${fullname}`,
      text: `Name: ${fullname}\nEmail: ${email}\nPhone: ${
        phone || "N/A"
      }\n\nMessage:\n${message}`,
      html: `
        <p><strong>Name:</strong> ${fullname}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || "N/A"}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });
    return NextResponse.json(
      { success: true, message: "Email sent successfully!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("SendGrid Error:", error);
    return NextResponse.json(
      { error: "Failed to send email." },
      { status: 500 }
    );
  }
}
