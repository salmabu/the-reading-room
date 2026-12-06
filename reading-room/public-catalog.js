export async function fetchCatalog(fetcher = globalThis.fetch) {
  const response = await fetcher('/api/catalog', { cache: 'no-store' });
  if (response.status === 204) return { status: 'demo', books: [] };
  if (!response.ok) return { status: 'unavailable', books: [] };
  const { books } = await response.json();
  return { status: 'live', books };
}

export function filterCatalog(books, query) {
  const search = query.trim().toLowerCase();
  return books.filter(book => [
    book.title, book.isbn, ...book.authors, ...book.categories,
  ].join(' ').toLowerCase().includes(search));
}
