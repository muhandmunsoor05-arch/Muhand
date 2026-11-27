export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ status: "ok", service: "muhand-os-platform", phase: 0 });
}
