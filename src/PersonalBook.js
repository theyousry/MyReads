import React, { Component } from 'react'
import { shelves } from './languages'

const prefix = 'myreads.personal.'
export function readPersonalBooks() {
  try {
    return Object.keys(localStorage).filter(k => k.startsWith(prefix)).map(k => JSON.parse(localStorage.getItem(k)))
  } catch (_) { return [] }
}
export function persistBook(book) {
  if (book.shelf === 'none') localStorage.removeItem(prefix + book.id)
  else localStorage.setItem(prefix + book.id, JSON.stringify(book))
}

async function thumbnail(file) {
  const url = URL.createObjectURL(file)
  try {
    const image = new Image()
    image.src = url
    await image.decode()
    const scale = Math.min(1, 400 / Math.max(image.width, image.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(image.width * scale))
    canvas.height = Math.max(1, Math.round(image.height * scale))
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
    return canvas.toDataURL('image/jpeg', 0.82)
  } finally { URL.revokeObjectURL(url) }
}

export default class PersonalBook extends Component {
  state = { draft: {title:'', description:'', note:'', rating:'', shelf:'wantToRead', ...this.props.book}, busy:false, error:null }
  uploadId = 0
  componentWillUnmount() { this.uploadId++ }
  field = (key, value) => this.setState(s => ({draft:{...s.draft, [key]:value}}))
  cover = async event => {
    const file = event.target.files[0]
    if (!file) return
    const id = ++this.uploadId
    this.setState({busy:true,error:null})
    try {
      const cover = await thumbnail(file)
      if (id === this.uploadId) this.field('imageLinks', {thumbnail:cover})
    } catch (_) { if (id === this.uploadId) this.setState({error:'imageError'}) }
    finally { if (id === this.uploadId) this.setState({busy:false}) }
  }
  submit = e => {
    e.preventDefault()
    const { draft } = this.state
    if (!draft.title.trim()) { this.setState({error:'titleError'}); return }
    const book = {...draft, id:draft.id || 'personal-' + crypto.randomUUID(), personal:true, title:draft.title.trim()}
    try { this.props.save(book) }
    catch (_) { this.setState({error:'storageError'}) }
  }
  render() {
    const {t, cancel, book} = this.props
    const {draft, busy, error} = this.state
    return <form className="personal-form" onSubmit={this.submit}>
      <h2>{book.id ? t.editBook : t.addBook}</h2>
      <label>{t.bookName}<input required autoFocus dir="auto" value={draft.title} onChange={e => this.field('title',e.target.value)} /></label>
      <label>{t.cover}<input type="file" accept="image/*" onChange={this.cover} /></label>
      {draft.imageLinks && <img className="cover-preview" alt={t.cover} src={draft.imageLinks.thumbnail} />}
      {['description','note'].map(key => <label key={key}>{t[key]}<textarea dir="auto" rows="3" value={draft[key]} onChange={e => this.field(key,e.target.value)} /></label>)}
      <label>{t.rating}<select value={draft.rating} onChange={e => this.field('rating',e.target.value)}>
        <option value="">{t.unrated}</option>{[1,2,3,4,5].map(n => <option key={n} value={n}>{n} / 5</option>)}</select></label>
      <label>{t.shelf}<select value={draft.shelf} onChange={e => this.field('shelf',e.target.value)}>
        {shelves.map(k => <option key={k} value={k}>{t[k]}</option>)}</select></label>
      <small>{t.localOnly}</small>
      {error && <p role="alert">{t[error]}</p>}
      <div><button disabled={busy}>{t.save}</button> <button type="button" onClick={cancel}>{t.cancel}</button></div>
    </form>
  }
}
