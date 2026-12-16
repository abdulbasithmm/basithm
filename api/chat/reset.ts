export async function OPTIONS(): Promise<Response> {
  return new Response(null, { status: 204 });
}

export async function POST(): Promise<Response> {
  return Response.json({ ok: true }, { status: 200 });
}
