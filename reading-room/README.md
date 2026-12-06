# The Reading Room
CSCI 326 public library demonstration. Run `npm run dev` and open port 5173. Run `npm test` for the demo data service tests.
The visitor dashboard and librarian workspace share a browser demo dataset of 38 relations. The demo member selector is for demonstration. Covers are decorative CSS jackets.

## Aiven MySQL catalog on Vercel

Set the GitHub repository's Vercel Root Directory to `reading-room`. Vercel builds the static website and serves `GET /api/catalog` as a Node.js function.

Set these server environment variables in Vercel for the deployment you plan to test:

| Name | Value |
| --- | --- |
| `MYSQL_HOST` | Host from Aiven Connection information |
| `MYSQL_PORT` | Port from Aiven Connection information |
| `MYSQL_DATABASE` | `csci326_project_db` |
| `MYSQL_USER` | `user1` |
| `MYSQL_PASSWORD` | The database user's password |
| `MYSQL_CA_CERT` | Contents of Aiven's project CA PEM file |

Deploy after saving the variables. Open `/api/catalog` on the deployment and verify that the `books` array has the expected 100 titles. Check a title, its authors and its available-copy count in **Explore the collection**.

The public query uses the table and column names from `schema.js`. Its tables are BOOK, AUTHOR, BOOK_AUTHOR, CATEGORY, BOOK_CATEGORY and PHYSICAL_BOOK. If the manually created MySQL tables use different names or letter casing, compare their definitions with `backend/catalog.js`.

The homepage and **Explore the collection** use the live public catalog. The visitor dashboard and librarian workspace still use their labeled browser demos. The API runs only SELECT queries and needs no schema changes.

For local use, run `npm install` and `npm run dev`. Running the development server without database variables uses the browser demo.
