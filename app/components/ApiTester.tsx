'use client';

import { useState } from 'react';

interface ApiResponse {
  data: unknown;
  status: number;
  error?: string;
}

interface ApiTesterProps {
  endpoint: 'single' | 'list';
  baseUrl: string;
  slug?: string;
  onSlugChange?: (slug: string) => void;
  page?: string;
  onPageChange?: (page: string) => void;
  limit?: string;
  onLimitChange?: (limit: string) => void;
}

export default function ApiTester({
  endpoint,
  baseUrl,
  slug = 'foo',
  onSlugChange,
  page = '1',
  onPageChange,
  limit = '10',
  onLimitChange,
}: ApiTesterProps) {
  const [response, setResponse] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const testSingleArticle = async () => {
    setLoading(true);
    setResponse(null);
    try {
      const url = `${baseUrl}/api/article/${slug}`;
      const res = await fetch(url);
      const data = await res.json();
      setResponse({
        data,
        status: res.status,
      });
    } catch (error) {
      setResponse({
        data: null,
        status: 500,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    } finally {
      setLoading(false);
    }
  };

  const testArticleList = async () => {
    setLoading(true);
    setResponse(null);
    try {
      const params = new URLSearchParams();
      if (page) params.append('page', page);
      if (limit) params.append('limit', limit);
      const url = `${baseUrl}/api/article${params.toString() ? `?${params.toString()}` : ''}`;
      const res = await fetch(url);
      const data = await res.json();
      setResponse({
        data,
        status: res.status,
      });
    } catch (error) {
      setResponse({
        data: null,
        status: 500,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleTest = endpoint === 'single' ? testSingleArticle : testArticleList;

  // Generate the complete URL
  const getFullUrl = () => {
    if (!baseUrl) return '';
    if (endpoint === 'single') {
      return `${baseUrl}/api/article/${slug || '{slug}'}`;
    } else {
      const params = new URLSearchParams();
      if (page) params.append('page', page);
      if (limit) params.append('limit', limit);
      const queryString = params.toString();
      return `${baseUrl}/api/article${queryString ? `?${queryString}` : ''}`;
    }
  };

  return (
    <div className="border-t border-gray-300 mt-4 pt-4">
      <button
        onClick={() => setExpanded(!expanded)}
        className="px-4 py-2 bg-white border border-gray-300 rounded text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
      >
        {expanded ? 'Cancel' : 'Try it out'}
      </button>

      {expanded && (
        <div className="mt-4 space-y-4">
          {/* URL Box */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Request URL
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={getFullUrl()}
                readOnly
                className="flex-1 px-3 py-2 border border-gray-300 rounded text-sm bg-gray-50 font-mono text-gray-700"
              />
            </div>
          </div>

          {endpoint === 'single' ? (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                slug *
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => onSlugChange?.(e.target.value)}
                placeholder="string"
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          ) : (
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  page
                </label>
                <input
                  type="number"
                  value={page}
                  onChange={(e) => onPageChange?.(e.target.value)}
                  placeholder="1"
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  limit
                </label>
                <input
                  type="number"
                  value={limit}
                  onChange={(e) => onLimitChange?.(e.target.value)}
                  placeholder="10"
                  min="1"
                  max="100"
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          )}

          <div>
            <button
              onClick={handleTest}
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Executing...' : 'Execute'}
            </button>
          </div>

          {response && (
            <div className="mt-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Response
                </span>
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    response.status === 200
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  Code: {response.status}
                </span>
              </div>
              <div className="bg-gray-50 border border-gray-300 rounded p-4">
                <pre className="text-xs text-gray-800 overflow-auto">
                  {response.error
                    ? response.error
                    : JSON.stringify(response.data, null, 2)}
                </pre>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
