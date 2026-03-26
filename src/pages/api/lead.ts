import type { APIRoute } from "astro";
import nodemailer from "nodemailer";

const requiredEnv = ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASS", "MAIL_TO"] as const;

function getMissingEnv() {
  return requiredEnv.filter((key) => !process.env[key]);
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const missingEnv = getMissingEnv();

  if (missingEnv.length > 0) {
    return new Response(
      JSON.stringify({
        error: `Не настроены переменные окружения: ${missingEnv.join(", ")}`,
      }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }

  const body = await request.json().catch(() => null);

  if (!body || typeof body !== "object") {
    return new Response(JSON.stringify({ error: "Некорректные данные формы." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const course = typeof body.course === "string" ? body.course.trim() : "";
  const comment = typeof body.comment === "string" ? body.comment.trim() : "";

  if (!phone) {
    return new Response(JSON.stringify({ error: "Укажите телефон для связи." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const lines = [
    "Новая заявка с лендинга +1 Робот",
    "",
    `Имя: ${name || "-"}`,
    `Телефон: ${phone}`,
    `Курс: ${course || "-"}`,
    `Комментарий: ${comment || "-"}`,
    `IP: ${clientAddress || "-"}`,
    `Дата: ${new Date().toISOString()}`,
  ];

  await transporter.sendMail({
    from: process.env.MAIL_FROM || process.env.SMTP_USER,
    to: process.env.MAIL_TO,
    subject: "Новая заявка с сайта +1 Робот",
    text: lines.join("\n"),
  });

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
};
