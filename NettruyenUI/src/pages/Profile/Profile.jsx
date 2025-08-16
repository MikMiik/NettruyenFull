import "./Profile.scss";

// Mock user
const user = {
  username: "nettruyenuser",
  email: "user@email.com",
  favoriteComics: [
    { id: 1, title: "One Piece", cover: "https://i.imgur.com/1.jpg" },
    { id: 2, title: "Naruto", cover: "https://i.imgur.com/2.jpg" },
  ],
};

const Profile = () => (
  <div className="profile-page container">
    <h1>Thông tin cá nhân</h1>
    <div className="profile-info">
      <div>
        <b>Tên đăng nhập:</b> {user.username}
      </div>
      <div>
        <b>Email:</b> {user.email}
      </div>
    </div>
    <h2>Truyện yêu thích</h2>
    <div className="favorite-list">
      {user.favoriteComics.map((comic) => (
        <div key={comic.id} className="favorite-item">
          <img src={comic.cover} alt={comic.title} />
          <span>{comic.title}</span>
        </div>
      ))}
    </div>
  </div>
);

export default Profile;
