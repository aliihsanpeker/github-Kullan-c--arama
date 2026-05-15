

const ProfileCard = ({ user }) => {
  if (!user) return null;

  return (
    <div className="glass-card" style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
      <img src={user.avatar_url} alt={user.name} className="profile-avatar" />
      <h2 style={{ marginTop: '1rem', marginBottom: '0.5rem' }}>{user.name || user.login}</h2>
      <p style={{ opacity: 0.7, marginBottom: '1.5rem' }}>{user.bio || 'Bu kullanıcı henüz biyografi eklememiş.'}</p>
      
      <div className="stats-grid">
        <div className="stat-item">
          <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#38bdf8' }}>{user.public_repos}</div>
          <div style={{ fontSize: '0.8rem', opacity: 0.6 }}>Depo</div>
        </div>
        <div className="stat-item">
          <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#38bdf8' }}>{user.followers}</div>
          <div style={{ fontSize: '0.8rem', opacity: 0.6 }}>Takipçi</div>
        </div>
        <div className="stat-item">
          <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#38bdf8' }}>{user.following}</div>
          <div style={{ fontSize: '0.8rem', opacity: 0.6 }}>Takip Edilen</div>
        </div>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <a 
          href={user.html_url} 
          target="_blank" 
          rel="noopener noreferrer"
          style={{ color: '#38bdf8', textDecoration: 'none', fontWeight: '500' }}
        >
          Profiline Git →
        </a>
      </div>
    </div>
  );
};

export default ProfileCard;
