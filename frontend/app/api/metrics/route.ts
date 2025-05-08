import { fetchMetrics } from '../../../api/mock-data';
import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const range = searchParams.get('range') as 'hour' | 'day' | 'week' || 'day';
    
    const data = await fetchMetrics(range);
    
    return new Response(JSON.stringify(data), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Failed to fetch metrics data' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}