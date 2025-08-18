import "./Profile.scss";
import ComicCard from "../../components/ComicCard/ComicCard";

// Mock user
const user = {
  username: "nettruyenuser",
  email: "user@email.com",
  avatar: "https://i.pravatar.cc/120?img=3",
  favoriteComics: [
    {
      id: 1,
      name: "One Piece",
      slug: "one-piece",
      thumbnail: "https://i.imgur.com/1.jpg",
      author: { name: "Oda" },
      genres: [{ name: "Action" }, { name: "Adventure" }],
      status: "Đang tiến hành",
      ratingCount: 4.8,
      viewCount: 1000000,
      updatedAt: "2024-06-01T12:00:00Z",
    },
    {
      id: 2,
      name: "Naruto",
      slug: "naruto",
      thumbnail: "https://i.imgur.com/2.jpg",
      author: { name: "Kishimoto" },
      genres: [{ name: "Action" }, { name: "Fantasy" }],
      status: "Hoàn thành",
      ratingCount: 4.7,
      viewCount: 900000,
      updatedAt: "2024-05-20T10:00:00Z",
    },
  ],
  postedComics: [
    {
      id: 3,
      name: "My Comic",
      slug: "my-comic",
      thumbnail: "https://i.imgur.com/3.jpg",
      author: { name: "nettruyenuser" },
      genres: [{ name: "Drama" }],
      status: "Đang tiến hành",
      ratingCount: 4.2,
      viewCount: 12000,
      updatedAt: "2024-07-01T12:00:00Z",
    },
  ],
};

const Profile = () => (
  <div className="profile-page container">
    <h1>Thông tin cá nhân</h1>
    <div className="profile-info">
      <div className="profile-avatar">
        <img src={user.avatar} alt={user.username} />
      </div>
      <div className="profile-details">
        <div>
          <b>Tên đăng nhập:</b> {user.username}
        </div>
        <div>
          <b>Email:</b> {user.email}
        </div>
      </div>
    </div>
    <h2>Truyện đã đăng</h2>
    {user.postedComics && user.postedComics.length > 0 ? (
      <div className="posted-list">
        {user.postedComics.map((comic) => (
          <ComicCard key={comic.id} comic={comic} />
        ))}
      </div>
    ) : (
      <div className="empty-posted">Bạn chưa đăng truyện nào.</div>
    )}
    <h2>Truyện yêu thích</h2>
    <div className="favorite-list">
      {user.favoriteComics.map((comic) => (
        <ComicCard key={comic.id} comic={comic} />
      ))}
    </div>
  </div>
);

export default Profile;
