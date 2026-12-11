import { Calendar, ChevronRight } from 'lucide-react';
import { formatBlogDate, type YeraBlogPost } from './yeraBlogShared';

type Props = {
  post: YeraBlogPost;
  onSelect: () => void;
};

export function YeraBlogCard({ post, onSelect }: Props) {
  return (
    <button type="button" className="yera-blog-card" onClick={onSelect}>
      <div className="yera-blog-card-copy">
        <p className="yera-blog-card-date">
          <Calendar size={14} aria-hidden="true" />
          <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
        </p>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
      </div>
      <div className="yera-blog-card-media">
        <img src={post.image} alt="" loading="lazy" decoding="async" />
        <span className="yera-blog-card-read">
          Read more <ChevronRight size={16} aria-hidden="true" />
        </span>
      </div>
    </button>
  );
}
