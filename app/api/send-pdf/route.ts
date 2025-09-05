import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  // ✅ Correct typing here
  try {
    const data = await req.formData(); // ✅ Now TypeScript recognizes formData()
    const file = data.get("file") as File;
    const email = data.get("email") || "Unknown User";

    if (!file) {
      return NextResponse.json({ error: "Missing PDF file" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const info = await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: "obianorue123@gmail.com",
      subject: "Form Submission Confirmation",
      html: `
        <h2>Form Submission Received</h2>
        <p><strong>From:</strong> ${email}</p>
        <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
        <p>Thank you for your submission. Your form data is attached.</p>
      `,
      attachments: [
        {
          filename: `form-submission-${Date.now()}.pdf`,
          content: buffer,
          contentType: "application/pdf",
        },
      ],
    });

    return NextResponse.json({
      success: true,
      messageId: info.messageId,
    });
  } catch (error) {
    console.error("❌ Error sending PDF:", error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}

// import { NextRequest, NextResponse } from "next/server";
// import nodemailer from "nodemailer";

// export async function POST(req: NextRequest) {
//   try {
//     const data = await req.formData();
//     const file = data.get("file") as File;
//     const email = data.get("email") as string;

//     if (!file) {
//       return NextResponse.json(
//         { error: "Missing required data" },
//         { status: 400 }
//       );
//     }

//     const buffer = Buffer.from(await file.arrayBuffer());

//     // ✅ Gmail SMTP transporter
//     const transporter = nodemailer.createTransport({
//       host: "smtp.gmail.com",
//       port: 587,
//       secure: false,
//       auth: {
//         user: process.env.SMTP_USER, // your Gmail address
//         pass: process.env.SMTP_PASS, // your Gmail App Password
//       },
//     });

//     const mailOptions = {
//       from: process.env.SMTP_USER, // ✅ must be your Gmail
//       to: "iheme.ifeanyi@yahoo.com", // recipient (can be your own email or form submitter)
//       subject: "Form Submission Confirmation",
//       html: `
//         <h2>Form Submission Received</h2>
//         <p><strong>From:</strong> ${email}</p>
//         <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
//         <p>Thank you for your submission. Your form data is attached.</p>
//       `,
//       attachments: [
//         {
//           filename: `form-submission-${Date.now()}.pdf`,
//           content: buffer,
//           contentType: "application/pdf",
//         },
//       ],
//     };

//     const info = await transporter.sendMail(mailOptions);
//     console.log("✅ Email sent successfully:", info.messageId);

//     return NextResponse.json({
//       success: true,
//       messageId: info.messageId,
//     });
//   } catch (error) {
//     console.error("❌ Error sending PDF:", error);
//     return NextResponse.json(
//       { error: "Failed to send email" },
//       { status: 500 }
//     );
//   }
// }

// import { NextRequest, NextResponse } from "next/server";
// import nodemailer from "nodemailer";

// export async function POST(req: NextRequest) {
//   try {
//     const data = await req.formData();
//     const file = data.get("file") as File;
//     const email = data.get("email") as string;

//     if (!file || !email) {
//       return NextResponse.json(
//         { error: "Missing required data" },
//         { status: 400 }
//       );
//     }

//     const buffer = Buffer.from(await file.arrayBuffer());

//     // Option 1: For testing - Ethereal Email (creates a test account automatically)
//     // const testAccount = await nodemailer.createTestAccount();

//     // const transporter = nodemailer.createTransport({
//     //   host: "smtp.ethereal.email",
//     //   port: 587,
//     //   secure: false,
//     //   auth: {
//     //     user: testAccount.user,
//     //     pass: testAccount.pass,
//     //   },
//     // });

//     // Option 2: For production - Use your hosting provider's SMTP or a service like:
//     // - Mailtrap (for testing): smtp.mailtrap.io
//     // - SendGrid: smtp.sendgrid.net
//     // - Mailgun: smtp.mailgun.org

//     // Production example with generic SMTP
//     const transporter = nodemailer.createTransport({
//       host: "smtp.gmail.com",
//       port: parseInt(process.env.SMTP_PORT || '465'),
//       secure: false,
//       auth: {
//         user: process.env.SMTP_USER,
//         pass: process.env.SMTP_PASS,
//       },
//     });

//     const mailOptions = {
//       from: testAccount.user, // Use testAccount.user for Ethereal
//       to: email, // Send to the form submitter for testing
//       subject: `Form Submission Confirmation`,
//       html: `
//         <h2>Form Submission Received</h2>
//         <p><strong>From:</strong> ${email}</p>
//         <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
//         <p>Thank you for your submission. Your form data is attached.</p>
//       `,
//       attachments: [
//         {
//           filename: `form-submission-${Date.now()}.pdf`,
//           content: buffer,
//           contentType: "application/pdf",
//         },
//       ],
//     };

//     const info = await transporter.sendMail(mailOptions);
//     console.log("Email sent successfully!");
//     console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info)); // Only works with Ethereal

//     return NextResponse.json({
//       success: true,
//       messageId: info.messageId,
//       previewUrl: nodemailer.getTestMessageUrl(info), // For testing with Ethereal
//     });
//   } catch (error) {
//     console.error("Error sending PDF:", error);
//     return NextResponse.json(
//       { error: "Failed to send email" },
//       { status: 500 }
//     );
//   }
// }

// import { NextRequest, NextResponse } from "next/server";
// import nodemailer from "nodemailer";

// export async function POST(req: NextRequest) {
//   try {
//     const data = await req.formData();
//     const file = data.get("file") as File;
//     const email = data.get("email") as string;

//     if (!file || !email) {
//       return NextResponse.json(
//         { error: "Missing required data" },
//         { status: 400 }
//       );
//     }

//     const buffer = Buffer.from(await file.arrayBuffer());

//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS,
//       },
//     });

//     await transporter.sendMail({
//       from: process.env.EMAIL_USER,
//       to: process.env.RECEIVER_EMAIL,
//       subject: "New Form Submission",
//       text: "A user submitted a form. PDF attached.",
//       attachments: [
//         {
//           filename: "form-data.pdf",
//           content: buffer,
//           contentType: "application/pdf",
//         },
//       ],
//     });

//     return NextResponse.json({ success: true });
//   } catch (error) {
//     console.error("Error sending PDF:", error);
//     return NextResponse.json({ error: "Failed to send PDF" }, { status: 500 });
//   }
// }

// import { NextRequest, NextResponse } from "next/server";
// import nodemailer from "nodemailer";

// export async function POST(req: NextRequest) {
//   try {
//     const data = await req.formData();
//     const file = data.get("file") as File;
//     const email = data.get("email") as string;

//     if (!file || !email) {
//       return NextResponse.json(
//         { error: "Missing required data" },
//         { status: 400 }
//       );
//     }

//     const buffer = Buffer.from(await file.arrayBuffer());

//     // Configure Nodemailer
//     const transporter = nodemailer.createTransport({
//       service: "gmail", // You can replace with SendGrid, Outlook, etc.
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS,
//       },
//     });

//     // Send email with PDF attached
//     await transporter.sendMail({
//       from: process.env.EMAIL_USER,
//       to: process.env.RECEIVER_EMAIL,
//       subject: "New Form Submission",
//       text: "A user submitted a form. PDF attached.",
//       attachments: [
//         {
//           filename: "form-data.pdf",
//           content: buffer,
//         },
//       ],
//     });

//     return NextResponse.json({ success: true });
//   } catch (error) {
//     console.error("Error sending PDF:", error);
//     return NextResponse.json({ error: "Failed to send PDF" }, { status: 500 });
//   }
// }

// import { NextRequest, NextResponse } from "next/server";
// import nodemailer from "nodemailer";

// export async function POST(req: NextRequest) {
//   try {
//     const data = await req.formData();
//     const file = data.get("file") as File;
//     const email = data.get("email") as string;

//     if (!file || !email) {
//       return NextResponse.json({ error: "Invalid data" }, { status: 400 });
//     }

//     // Convert file to buffer
//     const buffer = Buffer.from(await file.arrayBuffer());

//     // Setup nodemailer
//     const transporter = nodemailer.createTransport({
//       service: "gmail", // You can use SendGrid, Outlook, etc.
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS,
//       },
//     });

//     // Send email
//     await transporter.sendMail({
//       from: process.env.EMAIL_USER,
//       to: process.env.RECEIVER_EMAIL, // The email where you want to receive the PDF
//       subject: "New Form Submission",
//       text: "A user has submitted a form.",
//       attachments: [
//         {
//           filename: "form-data.pdf",
//           content: buffer,
//         },
//       ],
//     });

//     return NextResponse.json({ success: true }, { status: 200 });
//   } catch (error) {
//     console.error(error);
//     return NextResponse.json(
//       { error: "Failed to send email" },
//       { status: 500 }
//     );
//   }
// }
