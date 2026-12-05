import { z } from "zod";

const serverEnvSchema = z.object({
  SMTP_HOST: z.string().trim().min(1, "SMTP_HOST è obbligatoria"),
  SMTP_PORT: z.coerce.number().int().min(1).max(65535),
  SMTP_SECURE: z
    .enum(["true", "false", "1", "0"])
    .transform(value => value === "true" || value === "1"),
  SMTP_USER: z.string().trim().min(1, "SMTP_USER è obbligatoria"),
  SMTP_PASS: z.string().trim().min(1, "SMTP_PASS è obbligatoria"),
  FORMS_FROM_EMAIL: z
    .string()
    .trim()
    .email()
    .optional()
    .default("info@lottasvizzera.ch"),
  FORMS_RECIPIENT_EMAIL: z
    .string()
    .trim()
    .email()
    .optional()
    .default("info@lottasvizzera.ch"),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

let cachedEnv: ServerEnv | null = null;

export function getServerEnv(): ServerEnv {
  if (cachedEnv) {
    return cachedEnv;
  }

  // eslint-disable-next-line node/prefer-global/process
  const rawEnv = process.env;
  const parsed = serverEnvSchema.safeParse({
    SMTP_HOST: rawEnv.SMTP_HOST,
    SMTP_PORT: rawEnv.SMTP_PORT,
    SMTP_SECURE: rawEnv.SMTP_SECURE,
    SMTP_USER: rawEnv.SMTP_USER,
    SMTP_PASS: rawEnv.SMTP_PASS,
    FORMS_FROM_EMAIL: rawEnv.FORMS_FROM_EMAIL || undefined,
    FORMS_RECIPIENT_EMAIL: rawEnv.FORMS_RECIPIENT_EMAIL || undefined,
  });

  if (!parsed.success) {
    const details = parsed.error.issues
      .map(issue => `- ${issue.path.join(".")}: ${issue.message}`)
      .join("\n");
    throw new Error(
      `Configurazione SMTP mancante o non valida. Impostare le variabili d'ambiente richieste (vedi .env.example):\n${details}`,
    );
  }

  cachedEnv = parsed.data;
  return cachedEnv;
}
