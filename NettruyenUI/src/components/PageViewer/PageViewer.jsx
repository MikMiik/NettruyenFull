import "./PageViewer.scss";

const PageViewer = ({ pages }) => (
  <div className="page-viewer">
    {pages.map((url, idx) => (
      <img key={idx} src={url} alt={`Trang ${idx + 1}`} className="page-img" />
    ))}
  </div>
);

export default PageViewer;
