import PageViewer from "../../components/PageViewer/PageViewer";
import "./ChapterReader.scss";

// Mock data
const pages = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwtrAw4jzUD8iLL0N2aAnvqfYrEMMlMo0kBQ&s",
  "https://i.imgur.com/2.jpg",
  "https://i.imgur.com/3.jpg",
];

const ChapterReader = () => (
  <div className="chapter-reader container">
    <h1>Đọc truyện</h1>
    <PageViewer pages={pages} />
  </div>
);

export default ChapterReader;
