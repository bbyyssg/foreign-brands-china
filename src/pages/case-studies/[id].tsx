import { GetStaticPaths, GetStaticProps } from 'next';
import { getContentData, getAllContentIds } from '../../lib/content';
import { marked } from 'marked';

export default function CaseStudyPost({ postData }: { postData: any }) {
  const contentHtml = marked.parse(postData.content);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <article>
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{postData.title}</h1>
          <div className="flex items-center text-gray-500">
            <span>By {postData.author}</span>
            <span className="mx-2">•</span>
            <span>{postData.date}</span>
          </div>
        </header>
        <div 
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: contentHtml }} 
        />
        <div className="mt-8 pt-8 border-t border-gray-200">
          <a href="/case-studies" className="text-blue-600 hover:underline">
            ← Back to all case studies
          </a>
        </div>
      </article>
      
      {/* AdSense placeholder - will be replaced during deployment */}
      <div className="mt-8 p-4 bg-gray-100 rounded">
        <p className="text-center text-gray-500">Advertisement</p>
      </div>
    </div>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = getAllContentIds('case-studies');
  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const postData = getContentData('case-studies', params!.id as string);
  return {
    props: {
      postData,
    },
  };
};