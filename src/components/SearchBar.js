const SearchBar = ({ value, onChange }) => {
  return (
    <input
      placeholder="Search..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
};

export default SearchBar;