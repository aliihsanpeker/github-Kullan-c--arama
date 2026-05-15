import { useState, useEffect } from 'react'
import SearchBar from './components/SearchBar'
import ProfileCard from './components/ProfileCard'
import StatusMessage from './components/StatusMessage'
import './App.css'

function App() {
  // 4 tane useState
  const [username, setUsername] = useState('')
  const [userData, setUserData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Arama işlemini tetiklemek için bir state daha kullanabiliriz (opsiyonel)
  // Ancak 4 state dendiği için bu 4'ü yeterli.
  
  const handleSearch = async () => {
    if (!username.trim()) return
    
    setLoading(true)
    setError('')
    setUserData(null)

    try {
      const response = await fetch(`https://api.github.com/users/${username}`)
      if (!response.ok) {
        throw new Error('Kullanıcı bulunamadı!')
      }
      const data = await response.json()
      setUserData(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // 1 tane useEffect (Örnek: Başlangıçta bir kullanıcı getir veya sayfa başlığını güncelle)
  useEffect(() => {
    document.title = userData ? `${userData.name || userData.login} - GitHub Arama` : 'GitHub Kullanıcı Arama'
  }, [userData])

  return (
    <div className="App">
      <h1 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>
        GitHub Explorer
      </h1>
      <p style={{ opacity: 0.6, marginBottom: '3rem' }}>
        Herhangi bir GitHub kullanıcısını anında bulun
      </p>

      <SearchBar 
        value={username} 
        onChange={setUsername} 
        onSearch={handleSearch} 
      />

      <StatusMessage loading={loading} error={error} />
      
      {!loading && !error && <ProfileCard user={userData} />}
    </div>
  )
}

export default App
