import "./ChapterList.scss";

const ChapterList = ({ chapters }) => (
  <div className="chapter-list">
    <h2>Danh sách chương</h2>
    <ul>
      {chapters.map((chap) => (
        <li key={chap.id}>
          <a href={`/comic/1/chapter/${chap.id}`}>{chap.name}</a>
          <span className="date">{chap.updatedAt}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default ChapterList;
