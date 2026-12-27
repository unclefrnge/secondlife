import { chamberBuild } from '@/lib/config';

export function GET() {
  return Response.json({ version: chamberBuild }, { headers: { 'Cache-Control': 'no-store' } });
}
