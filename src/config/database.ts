import 'dotenv/config';

const dbUrl = process.env.DATABASE_URL;

if (!dbUrl) {
  throw new Error('DATABASE_URL is required');
}

const url = new URL(dbUrl);
const schema = url.searchParams.get('schema') ?? 'public';
url.searchParams.delete('schema');

module.exports = {
  development: {
    url: url.href,
    dialect: 'postgres',
    schema: schema
  },
  test: {
    url: process.env.TEST_DATABASE_URL?.replace(/\?schema=.*/, '') || url.href,
    dialect: 'postgres',
    schema: 'test'
  },
  production: {
    url: url.href,
    dialect: 'postgres',
    schema: schema
  }
};
