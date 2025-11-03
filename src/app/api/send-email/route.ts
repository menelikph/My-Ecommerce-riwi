/* eslint-disable @typescript-eslint/no-explicit-any */
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { email, subject, message } = await req.json();

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    const to = email;

    await transporter.sendMail({
      from: `"MyShop" <${process.env.MAIL_USER}>`,
      to,
      subject: subject || "Confirmación de compra",
      html: message &&  `
  <div style="font-family: Arial, sans-serif; background-color: #f8fafc; padding: 30px;">
    <div style="max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
      <div style="background-color: #4f46e5; padding: 20px; text-align: center;">
        <h1 style="color: white; margin: 0;">🛍️ MyShop</h1>
      </div>
      <div style="padding: 30px;">
        <h2 style="color: #111827;">¡Tu compra está confirmada!</h2>
        <p style="color: #374151; font-size: 16px;">
          Gracias por comprar con <strong>MyShop</strong>.  
          Tu pedido se encuentra en proceso y pronto recibirás los detalles de envío.
        </p>
        <div style="margin: 20px 0; text-align: center;">
          <a href="https://myshop.com" style="background-color: #4f46e5; color: white; padding: 10px 20px; border-radius: 8px; text-decoration: none;">Ver mi pedido</a>
        </div>
        <p style="color: #6b7280; font-size: 14px; text-align: center;">
          Si tienes alguna duda, contáctanos a <a href="mailto:soporte@myshop.com" style="color:#4f46e5;">soporte@myshop.com</a>
        </p>
      </div>
      <div style="background-color: #f3f4f6; text-align:center; padding:15px; font-size:12px; color:#9ca3af;">
        © ${new Date().getFullYear()} MyShop. Todos los derechos reservados.
      </div>
    </div>
  </div>
`,
    });

    return new Response(JSON.stringify({ ok: true, message: "Correo enviado" }), { status: 200 });
  } catch (error: any) {
    console.error(error);
    return new Response(JSON.stringify({ ok: false, error: "Error al enviar correo " }), { status: 500 });
  }
}
