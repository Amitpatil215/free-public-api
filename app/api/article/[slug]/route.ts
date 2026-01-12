import { NextRequest, NextResponse } from 'next/server';
import { generateArticle } from '@/app/lib/articleData';

// GET /api/article/[slug] - Return a single article by slug
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    
    // Generate article with the provided slug (works for any arbitrary value)
    const article = generateArticle(slug);
    
    return NextResponse.json(article, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch article' },
      { status: 500 }
    );
  }
}
