import { useState, useEffect } from 'react'
import SearchBar from './components/SearchBar'
import ProfileCard from './components/ProfileCard'
import './App.css'

function App() {

  const [username, setUsername] = useState('')
  const [userData, setUserData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')


  const [suggestions, setSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)


  useEffect(() => {
    const fetchSuggestions = async () => {
      if (username.length < 2) {
        setSuggestions([])
        return
      }

      try {
        const res = await fetch(`https://api.github.com/search/users?q=${username}&per_page=5`)
        const data = await res.json()
        setSuggestions(data.items || [])
      } catch (err) {
        console.error('Öneri getirme hatası:', err)
      }
    }

    const timeoutId = setTimeout(() => {
      if (showSuggestions) fetchSuggestions()
    }, 400) // 400ms debounce

    return () => clearTimeout(timeoutId)
  }, [username, showSuggestions])

  // 2. Ana Arama Fonksiyonu (Profil Detaylarını Getirir)
  const handleSearch = async (nameToSearch = username) => {
    if (!nameToSearch.trim()) return

    setLoading(true)
    setError('')
    setUserData(null)
    setShowSuggestions(false)

    try {
      const response = await fetch(`https://api.github.com/users/${nameToSearch}`)
      if (!response.ok) throw new Error('Kullanıcı bulunamadı!')
      const data = await response.json()
      setUserData(data)
      setUsername(nameToSearch) // Input alanını güncelle
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // Önerilen bir kullanıcıya tıklandığında
  const handleSelectSuggestion = (login) => {
    handleSearch(login)
  }

  return (
    <div className="App">
      <h1 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>
        GitHub USer Explorer
      </h1>
      <p style={{ opacity: 0.6, marginBottom: '3rem' }}>
        Önerilen kullanıcıları görmek için yazmaya başlayın
      </p>

      <SearchBar
        value={username}
        onChange={(val) => {
          setUsername(val)
          setShowSuggestions(true)
        }}
        onSearch={() => handleSearch()}
        suggestions={suggestions}
        showSuggestions={showSuggestions}
        onSelect={handleSelectSuggestion}
      />

      {/* Yükleme ve Hata Durumları (Ana bileşene entegre edildi) */}
      {loading && <div className="loading-spinner"></div>}
      {error && (
        <div style={{ color: '#ef4444', padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '12px', marginTop: '1rem', maxWidth: '400px' }}>
          {error}
        </div>
      )}

      {!loading && !error && <ProfileCard user={userData} />}
    </div>
  )
}

export default App
