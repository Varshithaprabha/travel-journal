import Navbar from "./components/Navbar";
import Card from "./components/Card";
import data from "./data";
import "./index.css";

export default function App() {
  const cards = data.map((item) => <Card key={item.id} item={item} />);
  return (
    <div>
      <Navbar />
      <section className="cards-list">{cards}</section>
    </div>
  );
}
