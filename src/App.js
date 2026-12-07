import React, { Component } from 'react'
import { Link, Route, Switch } from 'react-router-dom'
import * as BooksAPI from './BooksAPI'
import { copy } from './languages'
import PersonalBook, { readPersonalBooks, persistBook } from './PersonalBook'
import Search from './Search'
import Main from './Main'
import './App.css'

function initialLanguage() {
  try {
    const saved = localStorage.getItem('myreads.language')
    if (saved === 'ar' || saved === 'en') return saved
  } catch (_) {}
  return navigator.language.startsWith('ar') ? 'ar' : 'en'
}

export default class BooksApp extends Component {
  state = { personal: readPersonalBooks(), editor: null, books: [], language: initialLanguage(), status: 'loading', pending: {}, saveError: false }
  componentDidMount() { this.applyLanguage(); this.load() }
  componentDidUpdate(_, previous) {
    if (previous.language !== this.state.language) this.applyLanguage()
  }
  applyLanguage() {
    const {language} = this.state
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
    document.title = copy[language].name
    try { localStorage.setItem('myreads.language', language) } catch (_) {}
  }
  load = async () => {
    this.setState({status:'loading'})
    try {
      const books = await BooksAPI.getAll()
      if (!Array.isArray(books)) throw new Error('Invalid library')
      this.setState({books, status:'ready'})
    } catch (_) { this.setState({status:'loadError'}) }
  }
  savePersonal = book => {
    persistBook(book)
    this.setState({personal:readPersonalBooks(), editor:null, saveError:false})
  }
  updateShelf = async (book, shelf) => {
    if (book.personal) {
      if (shelf === 'none' && !window.confirm(copy[this.state.language].removeBook)) return
      try { this.savePersonal({...book,shelf}) } catch (_) { this.setState({saveError:true}) }
      return
    }
    this.setState(s => ({pending:{...s.pending, [book.id]:true}, saveError:false}))
    try {
      await BooksAPI.update(book, shelf)
      this.setState(s => ({books: s.books.filter(b => b.id !== book.id).concat(shelf === 'none' ? [] : [{...book, shelf}])}))
    } catch (_) { this.setState({saveError:true}) }
    finally { this.setState(s => ({pending:{...s.pending, [book.id]:false}})) }
  }
  render() {
    const {language, books, status, pending, saveError} = this.state
    const t = copy[language]
    const other = language === 'ar' ? 'en' : 'ar'
    const props = {t, books, pending, updateShelf:this.updateShelf}
    return <div className="app">
      <header className="list-books-title"><h1>{t.name}</h1>
        <button lang={other} onClick={() => this.setState({language:other})}>{other === 'ar' ? 'العربية' : 'English'}</button>
      </header>
      {saveError && <p role="alert">{t.saveError}</p>}
      {status === 'loadError' && <p role="alert">{t.loadError} <button onClick={this.load}>{t.retry}</button></p>}
      <Switch>
        <Route exact path="/" render={() => this.state.editor
          ? <PersonalBook book={this.state.editor} t={t} save={this.savePersonal} cancel={() => this.setState({editor:null})} />
          : <Main {...props} books={books.concat(this.state.personal)} status={status} edit={book => this.setState({editor:book})} />} />
        <Route exact path="/search" render={() => <Search {...props} />} />
        <Route render={() => <main><h2>{t.missing}</h2><Link to="/">{t.back}</Link></main>} />
      </Switch>
    </div>
  }
}
