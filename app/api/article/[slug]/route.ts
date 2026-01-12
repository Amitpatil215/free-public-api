import { NextRequest, NextResponse } from 'next/server';
import { generateArticle } from '@/app/lib/articleData';

// CORS headers for allowing all origins
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

// Handle OPTIONS request for CORS preflight
export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders });
}

// GET /api/article/[slug] - Return a single article by slug
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    
    // Generate article with the provided slug (works for any arbitrary value)
    const article = generateArticle(slug);
    
    return NextResponse.json(article, {
      status: 200,
      headers: corsHeaders,
    });
  } catch {
    return NextResponse.json(
      { error: 'Failed to fetch article' },
      {
        status: 500,
        headers: corsHeaders,
      }
    );
  }
}
