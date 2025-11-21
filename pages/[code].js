import db from "../lib/db";

export async function getServerSideProps(ctx) {
  const code = ctx.params.code;

  const r = await db.query("SELECT url FROM links WHERE code=$1", [code]);

  if (r.rowCount === 0) {
    return { notFound: true };
  }

  const url = r.rows[0].url;

  await db.query(
    "UPDATE links SET clicks = clicks + 1, last_clicked = NOW() WHERE code=$1",
    [code]
  );

  return {
    redirect: {
      destination: url,
      permanent: false,
    },
  };
}

export default function RedirectPage() {
  return null;
}
