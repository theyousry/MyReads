import React from 'react'
import ReactDOM from 'react-dom'
import App from './App'
import { MemoryRouter } from 'react-router-dom'
jest.mock('./BooksAPI', () => ({ getAll: () => Promise.resolve([]) }))

it('renders without crashing', () => {
  const div = document.createElement('div')
  ReactDOM.render(<MemoryRouter><App /></MemoryRouter>, div)
})
