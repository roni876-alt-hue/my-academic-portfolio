// src/app/blog/page.tsx
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import Link from 'next/link';

export default function BlogPage() {
  const files = fs.readdirSync(path.join(process.cwd(), 'content'));

  const posts = files.map(filename => {
    const filePath = path.join(process.cwd(), 'content', filename);
    const markdownWithMeta = fs.readFileSync(filePath, 'utf8');
    const { data: frontmatter } = matter(markdownWithMeta);
    
    return {
      slug: filename.replace('.mdx', ''),
      frontmatter,
    };
  }).filter(post => post.frontmatter.category === 'Blog'); // Only show blog posts

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-4xl font-extrabold mb-8">My Blog Posts</h1>
      
      <div className="space-y-6">
        {posts.map((post) => (
          <div key={post.slug} className="p-6 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition duration-150">
            <Link href={`/blog/${post.slug}`} className="text-2xl font-semibold text-indigo-600 hover:underline">
              {post.frontmatter.title}
            </Link>
            <p className="text-gray-500 mt-1">{post.frontmatter.date}</p>
            <p className="text-gray-700 mt-2">{post.frontmatter.excerpt}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

