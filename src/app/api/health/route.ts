import { SITE } from "@/config/site";

export const dynamic = "force-dynamic";

export function GET() {
  return Response.json(
    {
      ok: true,
      status: "ok",
      service: SITE.service,
      env: process.env.DEPLOY_ENV ?? "local",
      commit: process.env.GIT_COMMIT ?? "dev",
    },
    { status: 200 },
  );
}
