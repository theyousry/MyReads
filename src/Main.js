import React from 'react'
import { Link } from 'react-router-dom'
import { shelves } from './languages'
import Shelf from './Shelf'

export default function Main({books, status, t, ...actions}) {
  return <main className="list-books-content">
    {status === 'loading' && <p role="status">{t.loading}</p>}
    {status === 'ready' && shelves.map(key =>
      <Shelf key={key} section={t[key]} books={books.filter(book => book.shelf === key)} t={t} {...actions} />)}
    <div className="open-search"><Link to="/search" title={t.add}>{t.add}</Link></div>
  </main>
}
