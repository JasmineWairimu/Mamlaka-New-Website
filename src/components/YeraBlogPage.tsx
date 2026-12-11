import { Reveal } from './Reveal';
import { YeraBlogCard } from './YeraBlogCard';
import type { YeraBlogPost } from './yeraBlogShared';

type Props = {
  posts: YeraBlogPost[];
  onPost: (slug: string) => void;
};

const galleryHeights = ['sm', 'md', 'lg', 'md', 'sm'] as const;

export function YeraBlogPage({ posts, onPost }: Props) {
  const galleryImages = posts.slice(0, 5).map((p) => p.image);
  while (galleryImages.length < 5) {
    galleryImages.push(galleryImages[galleryImages.length - 1] ?? posts[0]?.image ?? '');
  }

  return (
    <div className="yera-blog-page">
      <section className="yera-blog-hero" aria-labelledby="yera-blog-hero-title">
        <div className="yera-blog-hero-bg" aria-hidden="true" />
        <div className="container yera-blog-hero-inner">
          <h1 id="yera-blog-hero-title" className="yera-blog-hero-title">
            Insights, ideas &amp;{' '}
            <span className="yera-blog-hero-accent">innovation.</span>
          </h1>
          <p className="yera-blog-hero-lede">
            Expert articles on payments, African commerce, and practical ways to grow with hub-and-spoke
            infrastructure, without the patchwork.
          </p>

          <div className="yera-blog-gallery" aria-hidden="true">
            {galleryImages.map((src, index) => (
              <div
                key={`${src}-${index}`}
                className={`yera-blog-gallery-item yera-blog-gallery-item--${galleryHeights[index]}`}
                style={{ backgroundImage: `url(${src})` }}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="yera-blog-posts" aria-labelledby="yera-blog-posts-heading">
        <div className="container">
          <header className="yera-blog-posts-head">
            <div className="yera-blog-posts-head-main">
              <h2 id="yera-blog-posts-heading">View all knowledge posts</h2>
            </div>
            <p className="yera-blog-posts-intro">
              Browse articles on fintech, operations, and product, written for teams building payments across
              Kenya and East Africa.
            </p>
          </header>

          <div className="yera-blog-grid">
            {posts.map((post, index) => (
              <Reveal key={post.slug} delay={index * 60}>
                <YeraBlogCard post={post} onSelect={() => onPost(post.slug)} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export type { YeraBlogPost } from './yeraBlogShared';
