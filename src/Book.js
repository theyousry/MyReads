import React from 'react'
import { shelves, copy } from './languages'

export default function Book({book, t, updateShelf, pending, edit}) {
  const image = book.imageLinks && book.imageLinks.thumbnail
  return <li><div className="book"><div className="book-top">
    <div className="book-cover">{image && <img src={image.replace(/^http:/,'https:')} alt="" />}</div>
    <div className="book-shelf-changer">
      <select aria-label={t.move + ' — ' + book.title} value={book.shelf || 'none'} disabled={pending[book.id]}
        onChange={event => updateShelf(book, event.target.value)}>
        {shelves.concat('none').map(key => <option key={key} value={key}>{t[key]}</option>)}
      </select>
    </div></div>
    <div className="book-title" dir="auto">{book.title}</div>
    <div className="book-authors" dir="auto">{(book.authors || []).join(t === copy.ar ? '، ' : ', ')}</div>
    {book.personal && <div className="personal-details">
      {book.rating && <span aria-label={t.rating}>★ {book.rating} / 5</span>}
      {book.description && <p dir="auto">{book.description}</p>}
      {book.note && <p><strong>{t.note}</strong><br/><bdi>{book.note}</bdi></p>}
      <button onClick={() => edit(book)}>{t.editBook}</button>
    </div>}
  </div></li>
}
