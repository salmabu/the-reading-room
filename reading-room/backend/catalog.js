import { getPool } from './database.js';

export const catalogSql = `
  SELECT b.BookID AS id, b.Title AS title, b.ISBN AS isbn, b.Language AS language,
    COALESCE((
      SELECT JSON_ARRAYAGG(CONCAT_WS(' ', a.AuthorFirstName, a.AuthorLastName))
      FROM BOOK_AUTHOR ba JOIN AUTHOR a ON a.AuthorID = ba.AuthorID
      WHERE ba.BookID = b.BookID
    ), JSON_ARRAY()) AS authors,
    COALESCE((
      SELECT JSON_ARRAYAGG(c.CategoryName)
      FROM BOOK_CATEGORY bc JOIN CATEGORY c ON c.CategoryID = bc.CategoryID
      WHERE bc.BookID = b.BookID
    ), JSON_ARRAY()) AS categories,
    (
      SELECT COUNT(*) FROM PHYSICAL_BOOK p
      WHERE p.BookID = b.BookID AND p.AvailabilityStatus = 'Available'
    ) AS availableCopies
  FROM BOOK b
  ORDER BY b.Title, b.BookID
`;

function sortedNames(value) {
  const names = typeof value === 'string' ? JSON.parse(value) : value;
  return names.filter(name => typeof name === 'string' && name).sort((a, b) => a.localeCompare(b));
}

export async function readCatalog(pool) {
  const [rows] = await pool.query({ sql: catalogSql, timeout: 5000 });
  return rows.map(row => ({
    id: String(row.id),
    title: row.title,
    isbn: row.isbn == null ? null : String(row.isbn),
    language: row.language,
    authors: sortedNames(row.authors),
    categories: sortedNames(row.categories),
    availableCopies: Number(row.availableCopies),
  }));
}

export async function catalogResponse(method, connect = getPool) {
  const headers = { 'Cache-Control': 'no-store' };
  if (method !== 'GET') {
    return Response.json({ error: 'Method not allowed' }, {
      status: 405,
      headers: { ...headers, Allow: 'GET' },
    });
  }

  try {
    const books = await readCatalog(await connect());
    return Response.json({ books }, { headers });
  } catch (error) {
    console.error('Catalog query failed', error.code ?? error.name);
    return Response.json({ error: 'The library catalog is temporarily unavailable.' }, { status: 503, headers });
  }
}
