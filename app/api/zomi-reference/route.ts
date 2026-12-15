import reference from '../../../examples/zomi-identity-en-001.json'

export const runtime = 'edge'

export async function GET() {
  return new Response(JSON.stringify(reference), {
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
  })
}
