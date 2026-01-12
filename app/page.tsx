'use client';

import { useState, useEffect } from 'react';
import ApiTester from './components/ApiTester';

export default function Home() {
  const [singleSlug, setSingleSlug] = useState('foo');
  const [listPage, setListPage] = useState('1');
  const [listLimit, setListLimit] = useState('10');
  const [baseUrl, setBaseUrl] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setBaseUrl(window.location.origin);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">PUBLIC FREE APIS</h1>
          <p className="text-base text-gray-600 mt-2">
            Public API endpoints for your frontend projects, No CORS issue
          </p>
          <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-600 mb-2">
              Created by{' '}
              <a
                href="https://amiit.fyi"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gray-900 hover:text-blue-600 transition-colors"
              >
                Amit Patil
              </a>
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <a
                href="https://amiit.fyi"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                🌐 Website
              </a>
              <a
                href="https://github.com/Amitpatil215/free-public-api"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                💻 GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/amitgpatil215/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                💼 LinkedIn
              </a>
              <a
                href="https://x.com/amiit_fyi"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                🐦 X (Twitter)
              </a>
              <a
                href="https://www.youtube.com/@AmitPatill"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                📺 YouTube
              </a>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Base URL Section */}
        <div className="bg-white border border-gray-300 rounded mb-4">
          <div className="px-4 py-3 border-b border-gray-300 bg-gray-50">
            <h2 className="text-sm font-semibold text-gray-900">Base URL</h2>
          </div>
          <div className="px-4 py-4">
            <div className="flex items-center gap-2">
              <select className="px-3 py-2 border border-gray-300 rounded text-sm bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value={baseUrl}>{baseUrl || 'Loading...'}</option>
              </select>
              <span className="text-sm text-gray-600">
                (Current server)
              </span>
            </div>
          </div>
        </div>
        {/* Single Article Endpoint */}
        <div className="bg-white border border-gray-300 rounded mb-4">
          <div className="px-4 py-3 border-b border-gray-300 bg-gray-50">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded">
                GET
              </span>
              <code className="text-base font-mono text-gray-900">
                /api/article/&#123;slug&#125;
              </code>
            </div>
          </div>

          <div className="px-4 py-4">
            <p className="text-sm text-gray-700 mb-4">
              Retrieve a single article by its slug. The slug can be any
              arbitrary value.
            </p>

            <div className="mb-4">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">
                Parameters
              </h3>
              <div className="border border-gray-300 rounded overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left font-semibold text-gray-700 border-b border-gray-300">
                        Name
                      </th>
                      <th className="px-4 py-2 text-left font-semibold text-gray-700 border-b border-gray-300">
                        Located in
                      </th>
                      <th className="px-4 py-2 text-left font-semibold text-gray-700 border-b border-gray-300">
                        Description
                      </th>
                      <th className="px-4 py-2 text-left font-semibold text-gray-700 border-b border-gray-300">
                        Required
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-200">
                      <td className="px-4 py-2 font-mono text-gray-900">
                        slug
                      </td>
                      <td className="px-4 py-2 text-gray-700">path</td>
                      <td className="px-4 py-2 text-gray-700">
                        Article slug (any string value)
                      </td>
                      <td className="px-4 py-2 text-gray-700">
                        <span className="text-red-600">Yes</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mb-4">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">
                Responses
              </h3>
              <div className="border border-gray-300 rounded overflow-hidden">
                <div className="bg-gray-50 px-4 py-2 border-b border-gray-300">
                  <span className="text-sm font-semibold text-gray-900">
                    200
                  </span>
                  <span className="text-sm text-gray-600 ml-2">
                    Successful response
                  </span>
                </div>
                <div className="p-4 bg-gray-50">
                  <pre className="text-xs text-gray-800 overflow-x-auto">
                    {`{
  "slug": "string",
  "title": "string",
  "subtitle": "string",
  "image": "string",
  "author": {
    "name": "string",
    "avatar": "string",
    "email": "string"
  },
  "content": "string",
  "dateCreated": "string"
}`}
                  </pre>
                </div>
              </div>
            </div>

            <ApiTester
              endpoint="single"
              baseUrl={baseUrl}
              slug={singleSlug}
              onSlugChange={setSingleSlug}
            />
          </div>
        </div>

        {/* Article List Endpoint */}
        <div className="bg-white border border-gray-300 rounded mb-4">
          <div className="px-4 py-3 border-b border-gray-300 bg-gray-50">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded">
                GET
              </span>
              <code className="text-base font-mono text-gray-900">
                /api/article
              </code>
            </div>
          </div>

          <div className="px-4 py-4">
            <p className="text-sm text-gray-700 mb-4">
              Retrieve a paginated list of articles.
            </p>

            <div className="mb-4">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">
                Parameters
              </h3>
              <div className="border border-gray-300 rounded overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left font-semibold text-gray-700 border-b border-gray-300">
                        Name
                      </th>
                      <th className="px-4 py-2 text-left font-semibold text-gray-700 border-b border-gray-300">
                        Located in
                      </th>
                      <th className="px-4 py-2 text-left font-semibold text-gray-700 border-b border-gray-300">
                        Description
                      </th>
                      <th className="px-4 py-2 text-left font-semibold text-gray-700 border-b border-gray-300">
                        Required
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-200">
                      <td className="px-4 py-2 font-mono text-gray-900">
                        page
                      </td>
                      <td className="px-4 py-2 text-gray-700">query</td>
                      <td className="px-4 py-2 text-gray-700">
                        Page number (default: 1)
                      </td>
                      <td className="px-4 py-2 text-gray-700">
                        <span className="text-gray-500">No</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2 font-mono text-gray-900">
                        limit
                      </td>
                      <td className="px-4 py-2 text-gray-700">query</td>
                      <td className="px-4 py-2 text-gray-700">
                        Items per page (default: 10, max: 100)
                      </td>
                      <td className="px-4 py-2 text-gray-700">
                        <span className="text-gray-500">No</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mb-4">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">
                Responses
              </h3>
              <div className="border border-gray-300 rounded overflow-hidden">
                <div className="bg-gray-50 px-4 py-2 border-b border-gray-300">
                  <span className="text-sm font-semibold text-gray-900">
                    200
                  </span>
                  <span className="text-sm text-gray-600 ml-2">
                    Successful response
                  </span>
                </div>
                <div className="p-4 bg-gray-50">
                  <pre className="text-xs text-gray-800 overflow-x-auto">
                    {`[
  {
    "slug": "string",
    "title": "string",
    "subtitle": "string",
    "image": "string",
    "author": {
      "name": "string",
      "avatar": "string",
      "email": "string"
    },
    "content": "string",
    "dateCreated": "string"
  }
]`}
                  </pre>
                </div>
              </div>
            </div>

            <ApiTester
              endpoint="list"
              baseUrl={baseUrl}
              page={listPage}
              onPageChange={setListPage}
              limit={listLimit}
              onLimitChange={setListLimit}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
