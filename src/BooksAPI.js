
const api = "https://reactnd-books-api.udacity.com"


// Generate a unique token for storing your bookshelf data on the backend server.
let token = localStorage.token
if (!token)
  token = localStorage.token = Math.random().toString(36).substr(-8)

const headers = {
  'Accept': 'application/json',
  'Authorization': token
}

function readResponse(response) {
  if (!response.ok) throw new Error('Catalog request failed')
  return response.json()
}

export const get = (bookId) =>
  fetch(`${api}/books/${bookId}`, { headers })
    .then(readResponse)
    .then(data => data.book)

export const getAll = () =>
  fetch(`${api}/books`, { headers })
    .then(readResponse)
    .then(data => data.books)

export const update = (book, shelf) =>
  fetch(`${api}/books/${book.id}`, {
    method: 'PUT',
    headers: {
      ...headers,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ shelf })
  }).then(readResponse)

export const search = (query) =>
  fetch(`${api}/search`, {
    method: 'POST',
    headers: {
      ...headers,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ query })
  }).then(readResponse)
    .then(data => data.books)
