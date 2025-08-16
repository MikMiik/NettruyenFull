import "./Header.scss";

const Header = () => (
  <header className="header">
    <div className="container">
      <a href="/" className="logo">
        NettruyenUI
      </a>
      <nav className="nav">
        <a href="/register" className="nav-item">
          <span className="nav-icon">📝</span>
          <span className="nav-label">Đăng ký</span>
        </a>
        <a href="/login" className="nav-item">
          <span className="nav-icon">�</span>
          <span className="nav-label">Đăng nhập</span>
        </a>
      </nav>
    </div>
  </header>
);

export default Header;
