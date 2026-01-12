import { NextRequest, NextResponse } from 'next/server';
import { generateArticles } from '@/app/lib/articleData';

// GET /api/article - Return list of articles with pagination
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    
    // Parse pagination parameters
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '10', 10);
    
    // Validate pagination parameters
    const validPage = Math.max(1, page);
    const validLimit = Math.min(Math.max(1, limit), 100); // Max 100 items per page
    
    // Calculate offset
    const offset = (validPage - 1) * validLimit;
    
    // Generate articles for the requested page
    const articles = generateArticles(validLimit, offset);
    
    // Return articles with pagination metadata
    return NextResponse.json(articles, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch articles' },
      { status: 500 }
    );
  }
}
