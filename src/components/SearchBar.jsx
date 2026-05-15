

const SearchBar = ({ value, onChange, onSearch }) => {
  return (
    <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '2rem' }}>
      <input
        type="text"
        className="search-input"
        placeholder="GitHub kullanıcı adı..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && onSearch()}
      />
      <button className="btn-primary" onClick={onSearch}>
        Ara
      </button>
    </div>
  );
};

export default SearchBar;
