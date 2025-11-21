import db from "../../../lib/db";

export async function GET() {
  const result = await db.query("SELECT * FROM links ORDER BY created_at DESC");
  return Response.json(result.rows);
}

export async function POST(req) {
  const body = await req.json();
  const { url, code } = body;

  if (!url) {
    return Response.json({ error: "url is required" }, { status: 400 });
  }

  let finalCode = code || Math.random().toString(36).substring(2, 8);

  try {
    await db.query(
      "INSERT INTO links(code, url) VALUES($1, $2)",
      [finalCode, url]
    );
  } catch (err) {
    return Response.json({ error: "code already exists" }, { status: 409 });
  }

  return Response.json({ code: finalCode, url }, { status: 201 });
}
