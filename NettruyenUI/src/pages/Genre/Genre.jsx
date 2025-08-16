import ComicCard from "../../components/ComicCard/ComicCard";
import "./Genre.scss";

// Mock data
const comics = [
  {
    id: 1,
    title: "One Piece",
    cover: "https://i.imgur.com/1.jpg",
    author: "Oda",
    genres: ["Action", "Adventure"],
  },
  {
    id: 2,
    title: "Naruto",
    cover: "https://i.imgur.com/2.jpg",
    author: "Kishimoto",
    genres: ["Action", "Fantasy"],
  },
];

const Genre = () => (
  <div className="genre-page container">
    <h1>Thể loại: Action</h1>
    <div className="comic-list">
      {comics.map((comic) => (
        <ComicCard key={comic.id} comic={comic} />
      ))}
    </div>
  </div>
);

export default Genre;
