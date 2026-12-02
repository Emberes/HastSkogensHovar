import React from "react";
import { ArchiveButton, PostEditor } from "../content/PostEditor";
import { Paragraphs } from "../content/RichText";
import { PageImageRow } from "../components/PageImage";
import { NEWS_PAGE_IMAGES } from "../data/pageImages";
import { usePosts, type Post } from "../content/drafts";
import "../styles/newspage.css";

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("sv-SE", { day: "numeric", month: "long", year: "numeric" });

const NewsCard: React.FC<{ post: Post }> = ({ post }) => (
  <article className={post.archived ? "news-card news-card--archived" : "news-card"}>
    <PostEditor post={post} />
    {post.image && <img src={post.image} alt={post.imageAlt} className="news-card__image" />}
    <div className="news-card__body">
      <time className="news-card__date" dateTime={post.createdAt}>
        {formatDate(post.createdAt)}
      </time>
      <h2 className="news-card__title">{post.title}</h2>
      <Paragraphs text={post.text} className="news-card__text" />
      <ArchiveButton post={post} />
    </div>
  </article>
);

export const NewsPage: React.FC = () => {
  const posts = usePosts();
  const visible = posts.filter((p) => !p.archived);
  const archived = posts.filter((p) => p.archived); // always empty for customers

  return (
    <section className="page page--news">
      <h1>Nyheter och uppdateringar</h1>
      <p className="news-page__intro">
        Här berättar jag om vad som händer i verksamheten, med bilder och tankar från
        arbetet med hästar och hovar.
      </p>
      {NEWS_PAGE_IMAGES.length > 0 && <PageImageRow images={NEWS_PAGE_IMAGES} />}
      <PostEditor />

      {visible.length === 0 ? (
        <p>Det finns inga inlägg än. Titta gärna in igen snart!</p>
      ) : (
        <div className="news-list">
          {visible.map((post) => (
            <NewsCard key={post.id} post={post} />
          ))}
        </div>
      )}

      {archived.length > 0 && (
        <section className="news-archive">
          <h2>Arkiverade inlägg</h2>
          <p>De här inläggen är dolda för kunderna.</p>
          <div className="news-list">
            {archived.map((post) => (
              <NewsCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      )}
    </section>
  );
};

export default NewsPage;
