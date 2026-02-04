// src/app/research/page.tsx
import { getPostBySlug } from '@/lib/mdx';
import { Button } from "@/components/ui/button";

// Add other components you want to use in MDX here
const components = { Button };

export default async function ResearchPage() {
  const { frontmatter, content } = await getPostBySlug('paper-on-ai');

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-5xl font-extrabold mb-4">{frontmatter.title}</h1>
      <p className="text-gray-500 mb-6">Published on: {String(frontmatter.date)} | Status: {frontmatter.status}</p>
      
      <div className="prose lg:prose-lg">
        {content}
      </div>
      
      {frontmatter.paper_link && (
          <a href={String(frontmatter.paper_link)} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block">
              <Button>Download Full Paper</Button>
          </a>
      )}
    </div>
  );
}
