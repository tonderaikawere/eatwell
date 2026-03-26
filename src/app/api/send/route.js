import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req, res) {
  const body = await req.json();
  const { name, email, message } = body;
  console.log("Mock Email Received:", name, email, message);

  if (!process.env.RESEND_API_KEY) {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    return NextResponse.json({ message: "Mock email sent successfully (No API Key found)" });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const fromEmail = process.env.FROM_EMAIL || "test@example.com";

  try {
    const data = await resend.emails.send({
      from: fromEmail,
      to: [fromEmail, email],
      subject: `New message from ${name}`,
      react: (
        <>
          <h1>Message from {name}</h1>
          <p>Thank you for contacting us!</p>
          <p>New message submitted:</p>
          <p>{message}</p>
        </>
      ),
    });
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error });
  }
}
