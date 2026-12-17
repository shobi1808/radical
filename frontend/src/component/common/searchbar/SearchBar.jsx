
const SearchBar = ({ search, setSearch, placeholder }) => {
  return (
    <div className="row">
      <div className="col-12 col-sm-8 col-md-6 col-lg-4">
        <input
          type="search"
          className="form-control"
          placeholder={placeholder}
          aria-label={placeholder}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
    </div>
  );
};

export default SearchBar;
