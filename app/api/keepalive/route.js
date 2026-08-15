import { createClient } from '@/lib/utils/supabase/server';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

/**
 * Keepalive endpoint to ping Supabase and prevent free-tier inactivity pausing.
 * GET /api/keepalive
 */
export async function GET() {
  try {
    const supabase = await createClient();

    // Perform a lightweight query to generate active database traffic
    const { data, error } = await supabase
      .from('products')
      .select('id')
      .limit(1);

    if (error) {
      // Fallback check if 'products' table is empty or different
      const { error: healthError } = await supabase
        .from('categories')
        .select('id')
        .limit(1);

      if (healthError) {
        return NextResponse.json(
          {
            status: 'warning',
            message: 'Database contacted but query failed',
            error: error.message,
            timestamp: new Date().toISOString(),
          },
          { status: 200 }
        );
      }
    }

    return NextResponse.json({
      status: 'ok',
      database: 'active',
      timestamp: new Date().toISOString(),
      recordFound: !!(data && data.length > 0),
    });
  } catch (err) {
    return NextResponse.json(
      {
        status: 'error',
        message: err.message || 'Keepalive ping failed',
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
