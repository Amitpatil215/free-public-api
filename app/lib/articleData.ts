import { faker } from '@faker-js/faker';

// Article interface matching the expected response format
export interface Article {
  slug: string;
  title: string;
  subtitle: string;
  image: string;
  author: {
    name: string;
    avatar: string;
    email: string;
  };
  content: string;
  dateCreated: string;
}

// Generate a single article with a specific slug
export function generateArticle(slug: string): Article {
  // Use slug as seed for consistent generation
  const seed = slug.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  faker.seed(seed);

  return {
    slug,
    title: faker.lorem.sentence({ min: 8, max: 15 }),
    subtitle: faker.lorem.sentence({ min: 8, max: 15 }),
    image: `https://picsum.photos/seed/${slug}/1920/1080`,
    author: {
      name: faker.person.fullName(),
      avatar: faker.image.avatar(),
      email: faker.internet.email(),
    },
    content: faker.lorem.paragraphs({ min: 10, max: 15 }),
    dateCreated: faker.date.past().toISOString(),
  };
}

// Generate multiple articles for pagination
export function generateArticles(count: number, offset: number = 0): Article[] {
  const articles: Article[] = [];
  
  for (let i = 0; i < count; i++) {
    const slug = `article-${offset + i + 1}`;
    articles.push(generateArticle(slug));
  }
  
  return articles;
}
