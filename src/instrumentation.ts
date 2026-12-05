export async function register() {
  // eslint-disable-next-line node/prefer-global/process
  const runtimeEnv = process.env;
  if (!runtimeEnv || runtimeEnv.NEXT_RUNTIME !== "nodejs") {
    return;
  }

  // Consente `next build` statico in CI senza segreti SMTP, ma impedisce
  // l'avvio del server (dev/start/Vercel runtime) senza configurazione valida.
  if (runtimeEnv.NEXT_PHASE === "phase-production-build") {
    return;
  }

  const { getServerEnv } = await import("@/lib/env");
  getServerEnv();
}
