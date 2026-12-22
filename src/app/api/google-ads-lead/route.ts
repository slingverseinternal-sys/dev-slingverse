import { POST as webLeadsPOST } from '../web-leads/route';

// Alias route: Forward legacy /api/google-ads-lead requests to /api/web-leads
export async function POST(request: Request) {
  return webLeadsPOST(request);
}
