import { useEffect, useState } from 'react'

const emptyForm = { title: '', url: '' }

function Form({ onAdd, onUpdate, editingPhoto, onCancel }) {
  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    if (editingPhoto) {
      setForm({ title: editingPhoto.title, url: editingPhoto.url })
    } else {
      setForm(emptyForm)
    }
  }, [editingPhoto])

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const title = form.title.trim()
    const url = form.url.trim()

    if (!title || !url) return

    if (editingPhoto) {
      onUpdate({ ...editingPhoto, title, url, thumbnailUrl: url })
      return
    }

    onAdd({
      albumId: 1,
      id: Date.now(),
      title,
      url,
      thumbnailUrl: url,
    })
    setForm(emptyForm)
  }

  return (
    <form className="photo-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <div>
          <p className="eyebrow">{editingPhoto ? 'Editing photo' : 'New photo'}</p>
          <h2>{editingPhoto ? 'Update details' : 'Add to album'}</h2>
        </div>
      </div>

      <div className="form-grid">
        <label>
          <span>Photo title</span>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Example: Sunset by the lake"
            required
          />
        </label>

        <label>
          <span>Image URL</span>
          <input
            type="url"
            name="url"
            value={form.url}
            onChange={handleChange}
            placeholder="https://images.unsplash.com/..."
            required
          />
        </label>

        <div className="form-actions">
          {editingPhoto && (
            <button type="button" className="cancel-button" onClick={onCancel}>
              Cancel
            </button>
          )}
          <button type="submit" className="primary-button">
            {editingPhoto ? 'Update photo' : 'Add photo'}
          </button>
        </div>
      </div>
    </form>
  )
}

export default Form
