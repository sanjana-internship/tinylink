import db from "../../../../lib/db";

export async function DELETE(request, { params }) {
  const { code } = params;

  await db.query("DELETE FROM links WHERE code = $1", [code]);

  return Response.json({ ok: true });
}
