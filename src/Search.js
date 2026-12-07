import React, { Component } from 'react'
import { Link } from 'react-router-dom'
import * as BooksAPI from './BooksAPI'
import { catalogQuery } from './languages'
import Book from './Book'

export default class Search extends Component {
  state = {query:'', results:[], status:'hint'}
  request = 0
  componentWillUnmount() { this.request++; clearTimeout(this.timer) }
  search = query => {
    clearTimeout(this.timer)
    const id = ++this.request
    this.setState({query, results:[], status:query.trim() ? 'loading' : 'hint'})
    if (!query.trim()) return
    this.timer = setTimeout(async () => {
      try {
        const results = await BooksAPI.search(catalogQuery(query))
        if (id === this.request) this.setState(Array.isArray(results) && results.length
          ? {results, status:'ready'} : {results:[], status:'noResults'})
      } catch (_) { if (id === this.request) this.setState({status:'searchError'}) }
    }, 200)
  }
  render() {
    const {books, t, ...actions} = this.props
    const {results, query, status} = this.state
    const assignments = new Map(books.map(book => [book.id, book.shelf]))
    return <main className="search-books"><div className="search-books-bar">
      <Link className="close-search" to="/" title={t.back}>{t.back}</Link>
      <div className="search-books-input-wrapper"><input type="search" dir="auto" aria-label={t.search}
        placeholder={t.search} value={query} onChange={e => this.search(e.target.value)} /></div>
    </div><div className="search-books-results">
      {status !== 'ready' && <p role="status">{t[status]} {status === 'searchError' && <button onClick={() => this.search(query)}>{t.retry}</button>}</p>}
      <ol className="books-grid">{results.map(book => <Book key={book.id} book={{...book,shelf:assignments.get(book.id)}} t={t} {...actions} />)}</ol>
    </div></main>
  }
}
