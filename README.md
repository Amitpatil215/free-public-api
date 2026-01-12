# Articles API

A public REST API for fetching articles with a Swagger-like interactive documentation interface. Built with Next.js 16 and TypeScript.

## Features

- 🚀 **RESTful API** - Clean GET endpoints for articles
- 📚 **Interactive Documentation** - Swagger-like UI for testing endpoints
- 🔄 **Pagination Support** - Efficient list endpoint with page and limit parameters
- 🎨 **Modern UI** - Beautiful, responsive interface with dark mode support
- 📝 **TypeScript** - Fully typed for better developer experience
- 🎲 **Dynamic Data** - Uses Faker.js for generating realistic article data

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd public-api-endpoint
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

The interactive API documentation will be available at the home page.

## API Endpoints

### Base URL

The base URL depends on your deployment:
- **Development**: `http://localhost:3000`
- **Production**: Your deployed domain

### Get Single Article

Retrieve a single article by its slug.

**Endpoint:** `GET /api/article/{slug}`

**Parameters:**
- `slug` (path parameter, required) - Any string value representing the article slug

**Example Request:**
```bash
curl http://localhost:3000/api/article/foo
```

**Example Response:**
```json
{
  "slug": "foo",
  "title": "Sonitus bardus catena dedico sollers sponte stultus deripio cum.",
  "subtitle": "Ventus uterque fugit absens crapula aperio verto utrum atqui.",
  "image": "https://picsum.photos/seed/foo/1920/1080",
  "author": {
    "name": "Jasmine Heathcote",
    "avatar": "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/female/512/13.jpg",
    "email": "Carol_Adams@gmail.com"
  },
  "content": "Curriculum ventosus amet repudiandae conservo...",
  "dateCreated": "2025-10-14T04:10:17.764Z"
}
```

### Get Article List

Retrieve a paginated list of articles.

**Endpoint:** `GET /api/article`

**Query Parameters:**
- `page` (optional) - Page number, default: 1
- `limit` (optional) - Items per page, default: 10, max: 100

**Example Request:**
```bash
curl "http://localhost:3000/api/article?page=1&limit=20"
```

**Example Response:**
```json
[
  {
    "slug": "article-1",
    "title": "...",
    "subtitle": "...",
    "image": "...",
    "author": {
      "name": "...",
      "avatar": "...",
      "email": "..."
    },
    "content": "...",
    "dateCreated": "..."
  }
]
```

## Response Format

All endpoints return JSON with the following article structure:

```typescript
interface Article {
  slug: string;
  title: string;
  subtitle: string;
  image: string; // URL
  author: {
    name: string;
    avatar: string; // URL
    email: string;
  };
  content: string;
  dateCreated: string; // ISO 8601 format
}
```

## Interactive Documentation

The application includes an interactive Swagger-like documentation interface where you can:

- View all available endpoints
- See request/response schemas
- Test endpoints directly in the browser
- View the complete request URL
- See real-time responses

Access it at the home page: `http://localhost:3000`

## Project Structure

```
public-api-endpoint/
├── app/
│   ├── api/
│   │   └── article/
│   │       ├── [slug]/
│   │       │   └── route.ts      # Single article endpoint
│   │       └── route.ts          # Article list endpoint
│   ├── components/
│   │   └── ApiTester.tsx         # Interactive API tester component
│   ├── lib/
│   │   └── articleData.ts       # Data generation utilities
│   ├── page.tsx                  # Home page with documentation
│   └── layout.tsx                # Root layout
├── package.json
└── README.md
```

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **@faker-js/faker** - Data generation library

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Style

- All source files are kept under 200 lines
- TypeScript with ES6+ syntax
- ESLint configured for Next.js

## Deployment

### Vercel (Recommended)

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import your repository in Vercel
3. Vercel will automatically detect Next.js and configure the build

### Other Platforms

This Next.js application can be deployed on any platform that supports Node.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
