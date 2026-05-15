

const SearchBar = ({ value, onChange, onSearch, suggestions, onSelect, showSuggestions }) => {
  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: '400px', margin: '0 auto 2rem' }}>
      <div style={{ display: 'flex', gap: '10px' }}>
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

      {showSuggestions && suggestions.length > 0 && (
        <div className="suggestions-list">
          {suggestions.map((user) => (
            <div 
              key={user.id} 
              className="suggestion-item"
              onClick={() => onSelect(user.login)}
            >
              <img src={user.avatar_url} alt={user.login} className="suggestion-avatar" />
              <span>{user.login}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
