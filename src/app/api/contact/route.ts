import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { name, email, subject, service, message } = body;

    // Validate data types
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof subject !== "string" ||
      typeof service !== "string" ||
      typeof message !== "string"
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid form data." },
        { status: 400 },
      );
    }

    // Clean input
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanService = service.trim();
    const cleanMessage = message.trim();

    // Required fields
    if (
      !cleanName ||
      !cleanEmail ||
      !cleanSubject ||
      !cleanService ||
      !cleanMessage
    ) {
      return NextResponse.json(
        { success: false, message: "Please fill in all fields." },
        { status: 400 },
      );
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(cleanEmail)) {
      return NextResponse.json(
        { success: false, message: "Invalid email address." },
        { status: 400 },
      );
    }

    // Validate field lengths
    if (
      cleanName.length > 100 ||
      cleanEmail.length > 254 ||
      cleanSubject.length > 150 ||
      cleanService.length > 100 ||
      cleanMessage.length < 10 ||
      cleanMessage.length > 5000
    ) {
      return NextResponse.json(
        { success: false, message: "Please check your form information." },
        { status: 400 },
      );
    }

    // Environment variables
    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;

    if (!emailUser || !emailPass) {
      console.error("Missing email environment variables.");

      return NextResponse.json(
        { success: false, message: "Email configuration is missing." },
        { status: 500 },
      );
    }

    // Gmail SMTP
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    // Verify Gmail connection
    await transporter.verify();

    // Send email
    const recipient = process.env.CONTACT_RECEIVER_EMAIL || "joykhanfiverr@gmail.com";

    await transporter.sendMail({
      from: `"DeveloperJoy Portfolio" <${emailUser}>`,
      to: recipient,
      replyTo: cleanEmail,
      subject: `[Portfolio Inquiry] ${cleanSubject} - from ${cleanName}`,
      text: `
New message from your portfolio website.

Name: ${cleanName}
Email: ${cleanEmail}
Subject: ${cleanSubject}
Service: ${cleanService}

Project Details:
${cleanMessage}
      `,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 16px; background-color: #ffffff;">
          <div style="padding-bottom: 16px; border-bottom: 3px solid #c6ff00;">
            <h2 style="margin: 0; font-size: 20px; color: #111827;">New Client Inquiry</h2>
            <p style="margin: 4px 0 0; font-size: 13px; color: #6b7280;">Received via Developer Joy Portfolio Website</p>
          </div>
          
          <div style="margin-top: 20px; font-size: 14px; line-height: 1.6; color: #374151;">
            <p style="margin: 8px 0;"><strong>Name:</strong> ${cleanName}</p>
            <p style="margin: 8px 0;"><strong>Email:</strong> <a href="mailto:${cleanEmail}" style="color: #2563eb; text-decoration: underline;">${cleanEmail}</a></p>
            <p style="margin: 8px 0;"><strong>Service:</strong> <span style="background-color: #f3f4f6; padding: 2px 8px; border-radius: 6px; font-weight: 600;">${cleanService}</span></p>
            <p style="margin: 8px 0;"><strong>Subject:</strong> ${cleanSubject}</p>
          </div>

          <div style="margin-top: 24px; padding: 16px; background-color: #f9fafb; border-radius: 12px; border-left: 4px solid #c6ff00;">
            <h4 style="margin: 0 0 8px; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em; color: #4b5563;">Message Details:</h4>
            <div style="white-space: pre-wrap; font-size: 14px; color: #1f2937; line-height: 1.6;">${cleanMessage}</div>
          </div>

          <div style="margin-top: 24px; pt-4; font-size: 12px; color: #9ca3af; text-align: center; border-top: 1px solid #f3f4f6; padding-top: 16px;">
            Reply directly to this email to reply to <strong>${cleanName}</strong> (${cleanEmail}).
          </div>
        </div>
      `,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Your message has been sent successfully!",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Nodemailer Error:", error);

    const errorMessage =
      error instanceof Error ? error.message : "Unknown email error";

    return NextResponse.json(
      {
        success: false,
        message:
          process.env.NODE_ENV === "development"
            ? errorMessage
            : "Failed to send your message. Please try again later.",
      },
      { status: 500 },
    );
  }
}
