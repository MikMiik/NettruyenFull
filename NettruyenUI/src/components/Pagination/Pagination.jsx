import "./Pagination.scss";

const Pagination = ({ current = 1, total = 10, onChange = () => {} }) => {
  const pages = Array.from({ length: total }, (_, i) => i + 1);
  return (
    <div className="pagination">
      {pages.map((p) => (
        <button
          key={p}
          className={p === current ? "active" : ""}
          onClick={() => onChange(p)}
        >
          {p}
        </button>
      ))}
    </div>
  );
};

export default Pagination;
