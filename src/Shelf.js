import React from 'react'
import Book from './Book'

export default function Shelf({books, section, t, ...actions}) {
  return <section className="bookshelf"><h2 className="bookshelf-title">{section}</h2>
    {books.length ? <ol className="books-grid">{books.map(book =>
      <Book key={book.id} book={book} t={t} {...actions} />)}</ol> : <p>{t.empty}</p>}
  </section>
}
