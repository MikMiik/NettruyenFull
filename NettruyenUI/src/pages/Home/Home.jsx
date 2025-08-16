import ComicCard from "../../components/ComicCard/ComicCard";
import "./Home.scss";

// Mock data with more realistic content
const featuredComics = [
  {
    id: 1,
    title: "One Piece",
    cover: "https://img.nettruyenco.com/story/2019/10/11/5706/cover.jpg",
    author: "Oda Eiichiro",
    genres: ["Action", "Adventure", "Comedy"],
    status: "Đang tiến hành",
    views: "2.5M",
    rating: 4.8,
    lastChapter: "Chapter 1095",
    updatedAt: "2 giờ trước",
  },
  {
    id: 2,
    title: "Naruto",
    cover: "https://img.nettruyenco.com/story/2014/10/23/5/cover.jpg",
    author: "Kishimoto Masashi",
    genres: ["Action", "Fantasy", "Martial Arts"],
    status: "Hoàn thành",
    views: "3.2M",
    rating: 4.9,
    lastChapter: "Chapter 700",
    updatedAt: "Hoàn thành",
  },
  {
    id: 3,
    title: "Attack on Titan",
    cover: "https://img.nettruyenco.com/story/2013/09/10/1645/cover.jpg",
    author: "Hajime Isayama",
    genres: ["Action", "Drama", "Fantasy"],
    status: "Hoàn thành",
    views: "1.8M",
    rating: 4.7,
    lastChapter: "Chapter 139",
    updatedAt: "Hoàn thành",
  },
  {
    id: 4,
    title: "Demon Slayer",
    cover: "https://img.nettruyenco.com/story/2016/05/15/6582/cover.jpg",
    author: "Koyoharu Gotouge",
    genres: ["Action", "Supernatural", "Historical"],
    status: "Hoàn thành",
    views: "2.1M",
    rating: 4.6,
    lastChapter: "Chapter 205",
    updatedAt: "Hoàn thành",
  },
];

const recentlyUpdated = [
  {
    id: 5,
    title: "My Hero Academia",
    cover: "https://img.nettruyenco.com/story/2014/07/17/2467/cover.jpg",
    author: "Kohei Horikoshi",
    genres: ["Action", "School", "Superhero"],
    status: "Đang tiến hành",
    views: "1.9M",
    rating: 4.5,
    lastChapter: "Chapter 405",
    updatedAt: "3 giờ trước",
  },
  {
    id: 6,
    title: "Jujutsu Kaisen",
    cover: "https://img.nettruyenco.com/story/2018/03/16/13518/cover.jpg",
    author: "Gege Akutami",
    genres: ["Action", "Supernatural", "School"],
    status: "Đang tiến hành",
    views: "1.6M",
    rating: 4.4,
    lastChapter: "Chapter 245",
    updatedAt: "1 ngày trước",
  },
  {
    id: 7,
    title: "Tokyo Revengers",
    cover: "https://img.nettruyenco.com/story/2017/03/01/10691/cover.jpg",
    author: "Ken Wakui",
    genres: ["Action", "Drama", "Delinquents"],
    status: "Hoàn thành",
    views: "1.3M",
    rating: 4.3,
    lastChapter: "Chapter 278",
    updatedAt: "Hoàn thành",
  },
  {
    id: 8,
    title: "Chainsaw Man",
    cover: "https://img.nettruyenco.com/story/2018/12/03/15517/cover.jpg",
    author: "Tatsuki Fujimoto",
    genres: ["Action", "Supernatural", "Gore"],
    status: "Đang tiến hành",
    views: "1.7M",
    rating: 4.6,
    lastChapter: "Chapter 148",
    updatedAt: "5 giờ trước",
  },
];

const topRatedComics = [
  { id: 1, title: "One Piece", rating: 4.8, views: "2.5M" },
  { id: 2, title: "Naruto", rating: 4.9, views: "3.2M" },
  { id: 9, title: "Dragon Ball", rating: 4.7, views: "2.8M" },
  { id: 10, title: "Death Note", rating: 4.6, views: "2.2M" },
  { id: 11, title: "Fullmetal Alchemist", rating: 4.8, views: "1.9M" },
];

const navItems = [
  { icon: "📚", label: "Tất cả truyện", href: "/" },
  { icon: "🔥", label: "Truyện hot", href: "/hot" },
  { icon: "🆕", label: "Mới cập nhật", href: "/recent" },
  { icon: "🏆", label: "Top tháng", href: "/top" },
  { icon: "🎨", label: "Thể loại", href: "/genres" },
  { icon: "👤", label: "Tác giả", href: "/authors" },
];

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Banner */}
      <header className="hero-banner">
        <div className="hero-gradient-bg" />
        <div className="container">
          <div className="hero-content">
            <h1>Đọc truyện tranh online miễn phí</h1>
            <p className="hero-slogan">
              Nền tảng đọc truyện hiện đại, giao diện sinh động, trải nghiệm
              tuyệt vời!
            </p>
          </div>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <span className="number">10,000+</span>
            <span className="label">Truyện tranh</span>
          </div>
          <div className="stat">
            <span className="number">500K+</span>
            <span className="label">Người đọc</span>
          </div>
          <div className="stat">
            <span className="number">1M+</span>
            <span className="label">Lượt xem/ngày</span>
          </div>
        </div>
      </header>

      {/* Navigation Section */}
      <nav className="quick-nav">
        <div className="nav-grid">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} className="nav-item">
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </a>
          ))}
        </div>
      </nav>

      <main className="container main-grid">
        <section className="featured-section">
          <div className="section-header">
            <h2>Truyện nổi bật</h2>
            <a href="/featured" className="view-all">
              Xem tất cả
            </a>
          </div>
          <div className="featured-grid">
            {featuredComics.map((comic) => (
              <ComicCard key={comic.id} comic={comic} variant="featured" />
            ))}
          </div>
        </section>

        <div className="content-grid">
          <section className="main-content">
            <div className="section-header">
              <h2>Truyện mới cập nhật</h2>
              <a href="/recent" className="view-all">
                Xem tất cả
              </a>
            </div>
            <div className="comic-grid">
              {recentlyUpdated.map((comic) => (
                <ComicCard key={comic.id} comic={comic} variant="featured" />
              ))}
            </div>
          </section>
          <aside className="sidebar">
            <div className="sidebar-section">
              <h3>Truyện được đánh giá cao</h3>
              <div className="top-list">
                {topRatedComics.map((comic, index) => (
                  <div key={comic.id} className="top-item">
                    <span className="rank">{index + 1}</span>
                    <div className="info">
                      <h4>{comic.title}</h4>
                      <div className="meta">
                        <span className="rating">⭐ {comic.rating}</span>
                        <span className="views">{comic.views} lượt xem</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="sidebar-section">
              <h3>Thống kê</h3>
              <div className="quick-stats">
                <div className="stat-item">
                  <span className="icon">📖</span>
                  <div>
                    <span className="number">2,847</span>
                    <span className="label">Truyện đang theo dõi</span>
                  </div>
                </div>
                <div className="stat-item">
                  <span className="icon">🔥</span>
                  <div>
                    <span className="number">156</span>
                    <span className="label">Truyện hot hôm nay</span>
                  </div>
                </div>
                <div className="stat-item">
                  <span className="icon">✨</span>
                  <div>
                    <span className="number">89</span>
                    <span className="label">Truyện mới phát hành</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default Home;
