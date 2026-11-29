import nodemailer from "nodemailer";

const sendEmail = async (options) => {
    const { EMAIL_USER, EMAIL_PASS } = process.env;
    if (!EMAIL_USER || !EMAIL_PASS) {
        throw new Error("Missing EMAIL_USER or EMAIL_PASS. Configure Gmail credentials in server/.env to send email.");
    }

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: EMAIL_USER,
            pass: EMAIL_PASS,
        },
    });

    await transporter.sendMail({
        from: `CareerMinds <${EMAIL_USER}>`,
        to: options.email,
        subject: options.subject,
        html: options.html,
    });

    console.log("Email sent successfully via Gmail");
};

export default sendEmail;
