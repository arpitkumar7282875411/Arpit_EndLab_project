import { useEffect, useState } from 'react'
import Form from './Form.jsx'
import ListPhotos from './ListPhotos.jsx'

const STORAGE_KEY = 'photo-album-items'

function App() {
  const [photos, setPhotos] = useState([])
  const [editingPhoto, setEditingPhoto] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const savedPhotos = localStorage.getItem(STORAGE_KEY)

    if (savedPhotos) {
      try {
        setPhotos(JSON.parse(savedPhotos))
        setLoading(false)
        return
      } catch {
        localStorage.removeItem(STORAGE_KEY)
      }
    }

    fetch('https://jsonplaceholder.typicode.com/photos?_limit=12')
      .then((response) => {
        if (!response.ok) throw new Error('Photos could not be loaded')
        return response.json()
      })
      .then((data) => {
        setPhotos(data)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
      })
      .catch(() => setPhotos([]))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    if (!loading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(photos))
    }
  }, [photos, loading])

  function addPhoto(photo) {
    setPhotos((current) => [photo, ...current])
  }

  function updatePhoto(updatedPhoto) {
    setPhotos((current) =>
      current.map((photo) => (photo.id === updatedPhoto.id ? updatedPhoto : photo)),
    )
    setEditingPhoto(null)
  }

  function deletePhoto(id) {
    if (!window.confirm('Is photo ko delete karna hai?')) return
    setPhotos((current) => current.filter((photo) => photo.id !== id))
    if (editingPhoto?.id === id) setEditingPhoto(null)
  }

  function resetAlbum() {
    if (!window.confirm('Album ko original JSONPlaceholder photos par reset karein?')) return
    setLoading(true)
    fetch('https://jsonplaceholder.typicode.com/photos?_limit=12')
      .then((response) => response.json())
      .then((data) => {
        setPhotos(data)
        setEditingPhoto(null)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
      })
      .finally(() => setLoading(false))
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Photo Library</p>
          <h1>My Albums</h1>
        </div>
        <button type="button" className="reset-button" onClick={resetAlbum}>
          Reset album
        </button>
      </header>

      <Form
        onAdd={addPhoto}
        onUpdate={updatePhoto}
        editingPhoto={editingPhoto}
        onCancel={() => setEditingPhoto(null)}
      />

      <section className="gallery-section">
        <div className="section-heading">
          <h2>All photos</h2>
          <span>{photos.length} photos</span>
        </div>
        <ListPhotos
          photos={photos}
          loading={loading}
          onEdit={setEditingPhoto}
          onDelete={deletePhoto}
        />
      </section>
    </main>
  )
}

export default App
