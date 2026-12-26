import { Placeholder } from '@/components/common/Placeholder';
import { SectionHeading } from '@/components/common/SectionHeading';
import { CONTAINER_WRAP } from '@/components/layout/Header';
import { CARD_TONES } from '@/data/products.mock';
import { BLOG_POSTS } from '@/data/showcase.mock';

export function BlogSection({
  onSelectArticle,
}: {
  onSelectArticle: (article: { title: string; excerpt: string }) => void;
}) {
  return (
    <section
      id="articles"
      className={`${CONTAINER_WRAP} mt-14 scroll-mt-56 sm:mt-[7vw] lg:scroll-mt-48`}
      aria-label="Tin tức và cẩm nang"
    >
      <SectionHeading title="Tin tức & Cẩm nang" />
      <div className="mt-5 grid gap-4 sm:mt-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {BLOG_POSTS.map((post, index) => (
          <button
            key={post.id}
            type="button"
            onClick={() => onSelectArticle(post)}
            className="blog-accent-card group flex min-h-24 min-w-0 items-center gap-3 rounded-xl bg-white p-2 text-left shadow-[0_2px_18px_#24201818]"
          >
            <Placeholder
              compact
              className={`aspect-square w-[35%] shrink-0 rounded-md ${CARD_TONES[index % CARD_TONES.length]}`}
            />
            <span className="min-w-0 py-2">
              <span className="block text-sm font-medium group-hover:underline sm:text-base">
                {post.title}
              </span>
              <span className="mt-1 block text-sm leading-snug text-muted">{post.excerpt}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}