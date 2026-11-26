import { createClient } from 'contentful';

export default function contentfulClient() {
  const space = process.env.CONTENTFUL_SPACE_ID || '';
  const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN || '';

  return createClient({
    space,
    accessToken
  });
}
