// src/lib/mdx.ts
import { compileMDX } from 'next-mdx-remote/rsc';
import fs from 'fs';
import path from 'path';

const contentDir = path.join(process.cwd(), 'content');

export async function getPostBySlug(slug: string) {
  const realSlug = slug.replace(/\.mdx$/, '');
  const fullPath = path.join(contentDir, `${realSlug}.mdx`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');

  type Frontmatter = {
    title: string;
    date?: string;
    status?: string;
    paper_link?: string;
  };

  const { frontmatter, content } = await compileMDX<Frontmatter>({
    source: fileContents,
    options: {
      parseFrontmatter: true,
    },
  });

  return { frontmatter, content };
}
