import ChapterList from "../../components/ChapterList/ChapterList";
import AuthorInfo from "../../components/AuthorInfo/AuthorInfo";
import GenreBadge from "../../components/GenreBadge/GenreBadge";
import FallbackImage from "../../components/FallbackImage/FallbackImage";
import CommentSection from "../../components/CommentSection/CommentSection";
import "./ComicDetail.scss";

// Mock data
const comic = {
  id: 1,
  title: "One Piece",
  cover:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwtrAw4jzUD8iLL0N2aAnvqfYrEMMlMo0kBQ&s",
  author: "Oda",
  genres: ["Action", "Adventure"],
  status: "Đang tiến hành",
  views: 2500000,
  likes: 123456,
  description:
    "Một cậu bé muốn trở thành vua hải tặc... Nội dung truyện này rất dài, có thể lên tới nhiều dòng để kiểm tra khả năng hiển thị và bố cục của phần mô tả truyện. Hãy đọc tiếp để biết thêm chi tiết về hành trình của Luffy và đồng đội.",
  chapters: [
    { id: 1, name: "Chapter 1: Khởi đầu", updatedAt: "2025-08-01" },
    { id: 2, name: "Chapter 2: Ra khơi", updatedAt: "2025-08-02" },
  ],
};

const relatedComics = [
  {
    id: 2,
    title: "Naruto",
    cover: "https://i.imgur.com/2.jpg",
    views: 3200000,
  },
  {
    id: 3,
    title: "Attack on Titan",
    cover: "https://i.imgur.com/3.jpg",
    views: 1800000,
  },
  {
    id: 4,
    title: "Demon Slayer",
    cover: "https://i.imgur.com/4.jpg",
    views: 2100000,
  },
];

// Mock comments data
const comments = [
  {
    id: 1,
    user: { name: "MikMiik", avatar: "https://i.imgur.com/5.jpg" },
    content: "Truyện rất hay, mong ra chap mới!",
    createdAt: "1 giờ trước",
  },
  {
    id: 2,
    user: { name: "Ẩn danh" },
    content: "Cốt truyện hấp dẫn quá.",
    createdAt: "2 giờ trước",
  },
];

const ComicDetail = () => (
  <div className="comic-detail container">
    <div className="main-detail-layout">
      <div className="main-content">
        <div className="detail-header">
          <FallbackImage
            src={comic.cover}
            alt={comic.title}
            className="cover"
          />
          <div className="info">
            <h1>{comic.title}</h1>
            <div className="meta-row">
              <span className="meta-label">Tác giả :</span>
              <span className="meta-value">
                {comic.author || "Đang Cập Nhật"}
              </span>
            </div>
            <div className="meta-row">
              <span className="meta-label">Tình trạng :</span>
              <span className="meta-value status">{comic.status}</span>
            </div>
            <div className="meta-row">
              <span className="meta-label">Thể loại :</span>
              <span className="meta-value genres">
                {comic.genres.map((g, i) => (
                  <GenreBadge key={i} genre={g} />
                ))}
              </span>
            </div>
            <div className="meta-row">
              <span className="meta-label">Lượt xem :</span>
              <span className="meta-value views">
                <span role="img" aria-label="views">
                  👁️
                </span>{" "}
                {comic.views.toLocaleString()}
              </span>
            </div>
            <div className="meta-row">
              <span className="meta-label">Lượt thích :</span>
              <span className="meta-value likes">
                <span role="img" aria-label="likes">
                  ❤︎
                </span>{" "}
                {comic.likes.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
        <div className="description-block">
          <div className="desc-label">Nội dung truyện</div>
          <p className="description">{comic.description}</p>
        </div>
        <ChapterList chapters={comic.chapters} />
        {/* Bình luận */}
        <CommentSection
          comments={comments}
          count={comments.length}
          comicId={comic.id}
          isAuthenticated={true}
        />
      </div>
      <aside className="related-sidebar">
        <h3>Các truyện liên quan</h3>
        <div className="related-list">
          {relatedComics.map((rel) => (
            <div className="comic-card related-card" key={rel.id}>
              <div className="comic-cover-container">
                <FallbackImage
                  src={rel.cover}
                  alt={rel.title}
                  className="comic-cover"
                />
              </div>
              <div className="comic-info">
                <div className="comic-title">{rel.title}</div>
                <div className="comic-meta">
                  <span className="views">
                    {rel.views.toLocaleString()} lượt xem
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  </div>
);

export default ComicDetail;
