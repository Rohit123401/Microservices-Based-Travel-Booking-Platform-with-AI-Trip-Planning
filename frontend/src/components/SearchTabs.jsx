import "./SearchTabs.css";

export default function SearchTabs() {
  return (
    <div className="search-box">
      <input placeholder="From" />
      <input placeholder="To" />
      <input type="date" />
      <button>Search</button>
    </div>
  );
}