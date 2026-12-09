function ListPhotos({ photos, loading, onEdit, onDelete }) {
  if (loading) {
    return <div className="status-message">Photos load ho rahe hain...</div>
  }

  if (!photos.length) {
    return <div className="status-message">Abhi album mein koi photo nahi hai.</div>
  }

  return (
    <div className="photo-grid">
      {photos.map((photo) => (
        <article className="photo-card" key={photo.id}>
          <div className="photo-image-wrap">
            <img
              src={photo.thumbnailUrl || photo.url}
              alt={photo.title}
              loading="lazy"
              onError={(event) => {
                event.currentTarget.src = `https://picsum.photos/seed/${photo.id}/600/400`
              }}
            />
          </div>

          <div className="photo-content">
            <p className="photo-album">Album #{photo.albumId}</p>
            <h3>{photo.title}</h3>
            <div className="card-actions">
              <button type="button" className="edit-button" onClick={() => onEdit(photo)}>
                Edit
              </button>
              <button
                type="button"
                className="delete-button"
                onClick={() => onDelete(photo.id)}
              >
                Delete
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}

export default ListPhotos
