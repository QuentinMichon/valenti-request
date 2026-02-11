import nodemailer from "nodemailer";

export const runtime = "nodejs";

export async function POST(req: Request) {
    try {
        const { message } = await req.json();

        const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 465,
            secure: true,
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });

        const info = await transporter.sendMail({
            from: process.env.SMTP_USER,
            to: process.env.SMTP_USER,
            subject: "Invitation St-Valentin",
            text: message,
        });

        // info contient l'ID du message
        return Response.json(
            {
                success: true,
                messageId: info.messageId,
            },{
                status: 200
            }
        );
    } catch (error) {
        console.error("MAIL ERROR:", error);

        return Response.json(
            {
                success: false,
                error: "Email non envoyé",
            },
            { status: 500 }
        );
    }
}
