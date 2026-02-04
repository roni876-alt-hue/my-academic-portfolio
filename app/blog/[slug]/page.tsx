// src/app/blog/[slug]/page.tsx
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { Button } from "@/components/ui/button";

const components = { Button };

// We define the type for params as a Promise
interface PostPageProps {
  params: Promise<{ slug: string }>;
}

// Ensure the function is async
export default async function PostPage({ params }: PostPageProps) {
  // Await the params promise to get the actual slug value
  const { slug } = await params;

  if (!slug) {
    return <div className="p-8">Post not found. Please return to the blog index.</div>;
  }

  const filePath = path.join(process.cwd(), 'content', `${slug}.mdx`);

  // Ensure file exists before reading
  if (!fs.existsSync(filePath)) {
    return <div className="p-8 text-red-600">Error: The blog post file could not be found for slug: {slug}.</div>;
  }

  const source = fs.readFileSync(filePath, 'utf8');
  const { content, data } = matter(source);

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-4xl font-extrabold mb-4">{String(data.title)}</h1>
      <p className="text-gray-500 mb-6">Published on: {String(data.date)} | Category: {String(data.category)}</p>
      
      <div className="prose lg:prose-lg">
        {/* Content is passed directly to the layout as a node */}
        <MDXRemote source={content} components={components} />
      </div>
    </div>
  );
}
