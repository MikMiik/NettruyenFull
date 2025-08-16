import GenreBadge from "../GenreBadge/GenreBadge";
import FallbackImage from "../FallbackImage/FallbackImage";
import "./ComicCard.scss";

const ComicCard = ({ comic, variant = "standard" }) => (
  <div className={`comic-card ${variant}`}>
    <div className="comic-cover-container">
      <FallbackImage
        src={comic.cover}
        alt={comic.title}
        className="comic-cover"
      />
      <div className="comic-overlay">
        {comic.status && (
          <span
            className={`status-badge ${
              comic.status === "Hoàn thành" ? "completed" : "ongoing"
            }`}
          >
            {comic.status}
          </span>
        )}
        {comic.rating && (
          <div className="rating">
            <span className="star">⭐</span>
            <span>{comic.rating}</span>
          </div>
        )}
      </div>
    </div>
    <div className="comic-info">
      <h3 className="comic-title">{comic.title}</h3>
      <div className="comic-author">Tác giả: {comic.author}</div>
      {comic.genres && (
        <div className="comic-genres">
          {comic.genres.slice(0, 3).map((g, i) => (
            <GenreBadge key={i} genre={g} />
          ))}
        </div>
      )}
      {variant === "featured" && (
        <div className="comic-meta">
          {comic.views && <span className="views">{comic.views} lượt xem</span>}
          {comic.lastChapter && (
            <span className="last-chapter">{comic.lastChapter}</span>
          )}
          {comic.updatedAt && (
            <span className="updated-at">{comic.updatedAt}</span>
          )}
        </div>
      )}
    </div>
  </div>
);

export default ComicCard;
