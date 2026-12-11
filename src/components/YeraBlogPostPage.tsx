import { Fragment, useEffect } from 'react';
import { ArrowUpRight, Calendar, ChevronLeft, ChevronRight, Clock3, MessageCircle, Send } from 'lucide-react';
import { Reveal } from './Reveal';
import { formatBlogDate, type YeraBlogPost } from './yeraBlogShared';

type Props = {
  post: YeraBlogPost & { content: string[] };
  related: YeraBlogPost[];
  onBack: () => void;
  onPost: (slug: string) => void;
};

export function YeraBlogPostPage({ post, related, onBack, onPost }: Props) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [post.slug]);

  return (
    <article className="yera-article">
      <header className="yera-article-cover">
        <img className="yera-article-cover-img" src={post.image} alt="" decoding="async" />
        <div className="yera-article-cover-shade" aria-hidden="true" />

        <div className="container yera-article-cover-top">
          <button type="button" className="yera-article-back" onClick={onBack}>
            <ChevronLeft size={18} aria-hidden="true" />
            All posts
          </button>
        </div>

        <div className="container yera-article-cover-foot">
          <p className="yera-article-cover-tag">{post.category}</p>
          <h1 className="yera-article-cover-title">{post.title}</h1>
          <ul className="yera-article-cover-meta">
            <li>
              <Calendar size={14} aria-hidden="true" />
              <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
            </li>
            <li>
              <Clock3 size={14} aria-hidden="true" />
              {post.readTime}
            </li>
            <li>{post.author}</li>
          </ul>
        </div>
      </header>

      <div className="yera-article-sheet">
        <div className="container">
          <div className="yera-article-prose-wrap">
            <p className="yera-article-lede">{post.excerpt}</p>

            {post.content.map((paragraph, index) => (
              <Fragment key={index}>
                <p className="yera-article-paragraph">{paragraph}</p>
                {index === 1 && (
                  <blockquote className="yera-article-pull">
                    <span className="yera-article-pull-glow" aria-hidden="true" />
                    <p>{post.excerpt}</p>
                  </blockquote>
                )}
              </Fragment>
            ))}

            <footer className="yera-article-end">
              <p className="yera-article-end-credit">
                Written by <strong>{post.author}</strong>
                <span className="yera-article-end-dot" aria-hidden="true">
                  ·
                </span>
                Mamlaka Hub &amp; Spoke
              </p>
              <div className="yera-article-end-share">
                <span>Share</span>
                <button type="button" aria-label="Share on WhatsApp">
                  <MessageCircle size={16} />
                </button>
                <button type="button" aria-label="Share via email">
                  <Send size={16} />
                </button>
                <button type="button" aria-label="Copy link">
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </footer>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="yera-article-more" aria-labelledby="yera-article-more-heading">
          <div className="container">
            <header className="yera-article-more-head">
              <h2 id="yera-article-more-heading">More from the hub</h2>
            </header>

            <div className="yera-article-more-track">
              {related.map((item, index) => (
                <Reveal key={item.slug} delay={index * 70}>
                  <button type="button" className="yera-article-more-card" onClick={() => onPost(item.slug)}>
                    <div
                      className="yera-article-more-thumb"
                      style={{ backgroundImage: `url(${item.image})` }}
                      aria-hidden="true"
                    />
                    <div className="yera-article-more-body">
                      <time dateTime={item.date}>{formatBlogDate(item.date)}</time>
                      <h3>{item.title}</h3>
                      <span className="yera-article-more-link">
                        Read <ChevronRight size={15} aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
