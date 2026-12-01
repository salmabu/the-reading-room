import schema from './schema.js';
export { schema };
export const keys = (t) => Object.keys(schema[t]).filter(k => schema[t][k].includes('PK'));
export const fk = (t, k) => Object.keys(schema).find(n => n !== t && keys(n).length === 1 && keys(n)[0] === k);
export const date = (n = 0) => { let d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
export const status = (r) => r.ReturnDate ? 'Returned' : r.DueDate < date() ? 'Overdue' : 'Active';
export const money = (n) => `AED ${Number(n).toFixed(2)}`;
const counts = { MEMBER: 40, MEMBER_PHONE: 40, MEMBER_EMAIL: 40, MEMBERSHIP_TYPE: 4, BORROWING_POLICY: 4, LIBRARY_CARD: 40, BOOK: 60, AUTHOR: 35, CATEGORY: 10, PUBLISHER: 15, PHYSICAL_BOOK: 120, E_BOOK: 20, AUDIOBOOK: 15, BOOK_AUTHOR: 60, BOOK_CATEGORY: 60, LOAN: 80, BOOK_RESERVATION: 20, FINE: 15, BOOK_REVIEW: 20, LOST_ITEM_REPORT: 5, LIBRARY_BRANCH: 4, LIBRARY_BRANCH_PHONE: 4, LIBRARY_SECTION: 12, ROOM: 12, ROOM_BOOKING: 25, COMPUTER: 30, LIBRARY_PRINTER: 8, LIBRARIAN: 12, LIBRARY_STAFF_SHIFT: 30, DAMAGE_REPORT: 6, BOOK_MAINTENANCE: 6, BOOK_DONATION: 10, PURCHASE_ORDER: 15, ORDER_ITEM: 30, SUPPLIER: 10, SUPPLIER_PHONE: 10, SUPPLIER_EMAIL: 10, ZIP_CODE_REGION: 4 };
const titles = ['The Hobbit', '1984', 'Pride and Prejudice', 'The Great Gatsby', 'Jane Eyre', 'Frankenstein', 'The Little Prince', 'Things Fall Apart', 'The Odyssey', 'Hamlet', 'The Alchemist', 'Little Women', 'The Secret Garden', 'The Time Machine', 'A Brief History of Time', 'The Art of War', 'The Republic', 'The Trial', 'The Prophet', 'The Jungle Book'];
const first = ['Layla', 'Omar', 'Noor', 'Adam', 'Sara', 'Yusuf', 'Maya', 'Hana', 'Daniel', 'Amira'];
const last = ['Haddad', 'Khan', 'Martin', 'Saleh', 'Lee', 'Nasser', 'Reed', 'Ali'];
export function seed() { const db = {}; for (const t of Object.keys(schema)) {
    db[t] = Array.from({ length: counts[t] }, (_, i) => { const r = {}; for (const [k, v] of Object.entries(schema[t])) {
        let target = fk(t, k);
        r[k] = v.includes('FK') && target ? (k === 'ZipCode' ? String(10000 + i % 4) : 1 + i % counts[target]) : v.includes('PK') ? k === 'ZipCode' ? String(10000 + i) : k.includes('Phone') ? `050000${String(i).padStart(4, '0')}` : k.includes('Email') ? `demo${i}@example.invalid` : i + 1 : k.includes('Date') ? date(i % 20 - 10) : k.includes('Time') ? '09:00' : k.includes('Status') ? 'Active' : k.includes('Email') ? `staff${i}@example.invalid` : k.includes('Number') ? `${i + 1}` : k.includes('URL') || k === 'Website' ? 'https://example.invalid' : k.includes('Cost') || k.includes('Amount') || k === 'UnitPrice' ? 20 + i : k === 'FirstName' || k === 'AuthorFirstName' ? first[i % 10] : k === 'LastName' || k === 'AuthorLastName' ? last[i % 8] : `${k.replace(/([a-z])([A-Z])/g, '$1 $2')} ${i + 1}`;
    } return r; });
} const set = (t, f) => db[t] = db[t].map((r, i) => ({ ...r, ...f(r, i) })); set('BOOK', (r, i) => ({ Title: titles[i % 20] + (i >= 20 ? ` — edition ${1 + Math.floor(i / 20)}` : ''), ISBN: `978000000${String(i).padStart(4, '0')}`, PublicationYear: 1990 + i % 35, Language: i % 5 ? 'English' : 'Arabic', Edition: 1 + Math.floor(i / 20) })); set('CATEGORY', (r, i) => ({ CategoryName: ['Fiction', 'Science', 'History', 'Technology', 'Art', 'Poetry', 'Biography', 'Philosophy', 'Children', 'Travel'][i] })); set('LIBRARY_BRANCH', (r, i) => ({ BranchName: ['Central Library', 'Al Nakheel Library', 'Harbour Library', 'Garden Library'][i] })); set('ZIP_CODE_REGION', (r, i) => ({ City: ['Demo Central', 'Demo North', 'Demo East', 'Demo West'][i], State: 'Demo region' })); set('MEMBERSHIP_TYPE', (r, i) => ({ TypeName: ['Standard', 'Student', 'Family', 'Senior'][i], ValidityPeriod: 365 })); set('BORROWING_POLICY', (r, i) => ({ MaxItems: 5 + i, LoanDuration: 14 + i * 7, MaxRenewals: 2, DailyFineRate: 1 })); set('MEMBER', (r, i) => ({ MembershipStatus: i < 37 ? 'Active' : 'Inactive', DateOfBirth: '2000-01-01' })); set('PHYSICAL_BOOK', (r, i) => ({ Barcode: `BC-${1000 + i}`, Condition: 'Good', AvailabilityStatus: i >= 45 && i < 80 ? 'Borrowed' : 'Available' })); set('LOAN', (r, i) => ({ BorrowDate: date(-35 + i % 25), DueDate: date(i % 20 - 8), ReturnDate: i < 45 ? date(-2) : '', RenewalCount: 0, LastRenewalDate: '', PhysicalBookID: i + 1, MemberID: i < 45 ? 1 + i % 40 : 1 + (i - 45) % 35 })); set('FINE', (r, i) => ({ Amount: 10 + i * 2, AmountPaid: i % 3 === 0 ? 10 + i * 2 : 0, PaymentStatus: i % 3 === 0 ? 'Paid' : 'Unpaid', PaymentDate: i % 3 === 0 ? date(-1) : '', PaymentMethod: i % 3 === 0 ? 'Cash' : '', Reason: 'Late return' })); set('BOOK_RESERVATION', (r, i) => ({ ReservationStatus: i % 3 ? 'Pending' : 'Completed', ExpiryDate: date(7) })); set('ROOM', (r, i) => ({ Capacity: 4 + i % 4 * 2, RoomStatus: 'Available' })); set('ROOM_BOOKING', (r, i) => ({ StartDateTime: date(i + 1) + 'T10:00', EndDateTime: date(i + 1) + 'T11:00', BookingStatus: 'Confirmed' })); set('LIBRARY_STAFF_SHIFT', (r, i) => ({ StartTime: '09:00', EndTime: '17:00' })); set('BOOK_REVIEW', (r, i) => ({ Rating: 3 + i % 3, ReviewText: 'Enjoyable and informative.' })); set('ORDER_ITEM', (r, i) => ({ Quantity: 1 + i % 5, UnitPrice: 25 + i })); set('PURCHASE_ORDER', r => ({ TotalAmount: db.ORDER_ITEM.filter(x => x.OrderID === r.OrderID).reduce((s, x) => s + x.Quantity * x.UnitPrice, 0) })); return db; }
const storage = 'folio-demo-v2';
export function load() { try {
    return JSON.parse(localStorage.getItem(storage) || 'null') || seed();
}
catch {
    return seed();
} }
export function persist(db) { localStorage.setItem(storage, JSON.stringify(db)); }
export function label(db, t, id) { const r = db[t]?.find(x => String(x[keys(t)[0]]) === String(id)); return r ? (r.Title || r.BranchName || r.TypeName || r.CategoryName || r.PublisherName || r.SupplierName || r.SectionName || r.Barcode || r.RoomNumber || [r.FirstName || r.AuthorFirstName, r.LastName || r.AuthorLastName].filter(Boolean).join(' ') || String(id)) : String(id ?? ''); }
export function save(db, t, r, old) { let next = structuredClone(db); for (const k of keys(t)) {
    if (!r[k] && keys(t).length === 1)
        r[k] = Math.max(0, ...db[t].map(x => Number(x[k]) || 0)) + 1;
    if (!r[k])
        throw Error('Primary key is required');
} for (const k of Object.keys(schema[t])) {
    if (schema[t][k].includes('FK')) {
        let target = fk(t, k);
        if (target && !db[target].some(x => String(x[k]) === String(r[k])))
            throw Error(`Invalid ${k}`);
    }
} const same = (x, y) => keys(t).every(k => String(x[k]) === String(y[k])); if (db[t].some(x => same(x, r) && (!old || !same(x, old))))
    throw Error('Duplicate primary key'); if (t === 'ROOM_BOOKING' && (r.EndDateTime <= r.StartDateTime || db[t].some(x => (!old || !same(x, old)) && x.RoomID == r.RoomID && x.BookingStatus === 'Confirmed' && r.BookingStatus === 'Confirmed' && x.StartDateTime < r.EndDateTime && x.EndDateTime > r.StartDateTime)))
    throw Error('Invalid or overlapping booking'); if (t === 'LIBRARY_STAFF_SHIFT' && r.EndTime <= r.StartTime)
    throw Error('Shift end must follow start'); if (t === 'LOAN' && !old) {
    let m = db.MEMBER.find(x => x.MemberID == r.MemberID), p = db.PHYSICAL_BOOK.find(x => x.PhysicalBookID == r.PhysicalBookID);
    let mt = db.MEMBERSHIP_TYPE.find(x => x.MembershipTypeID == m?.MembershipTypeID), policy = db.BORROWING_POLICY.find(x => x.PolicyID == mt?.PolicyID);
    if (m?.MembershipStatus !== 'Active' || p?.AvailabilityStatus !== 'Available' || db.LOAN.some(x => x.PhysicalBookID == r.PhysicalBookID && !x.ReturnDate))
        throw Error('Member or copy unavailable');
    if (db.LOAN.filter(x => x.MemberID == r.MemberID && !x.ReturnDate).length >= policy?.MaxItems)
        throw Error('Borrowing limit reached');
    r.BorrowDate = date();
    r.DueDate = date(policy?.LoanDuration || 14);
    r.ReturnDate = '';
    r.RenewalCount = 0;
    next.PHYSICAL_BOOK.find(x => x.PhysicalBookID == r.PhysicalBookID).AvailabilityStatus = 'Borrowed';
} if (t === 'FINE') {
    if (+r.AmountPaid < 0 || +r.AmountPaid > +r.Amount)
        throw Error('Invalid payment amount');
    r.PaymentStatus = +r.AmountPaid === +r.Amount ? 'Paid' : +r.AmountPaid > 0 ? 'Partial' : 'Unpaid';
} next[t] = old ? next[t].map(x => same(x, old) ? r : x) : [...next[t], r]; if (t === 'LOAN' && r.ReturnDate)
    next.PHYSICAL_BOOK.find(x => x.PhysicalBookID == r.PhysicalBookID).AvailabilityStatus = 'Available'; if (t === 'ORDER_ITEM')
    for (const o of next.PURCHASE_ORDER)
        o.TotalAmount = next.ORDER_ITEM.filter(x => x.OrderID == o.OrderID).reduce((s, x) => s + Number(x.Quantity) * Number(x.UnitPrice), 0); return next; }
export function remove(db, t, r) { for (const n of Object.keys(schema))
    for (const k of Object.keys(schema[n]))
        if (schema[n][k].includes('FK') && fk(n, k) === t && db[n].some(x => String(x[k]) === String(r[k])))
            throw Error('Cannot delete: related records exist.'); return { ...db, [t]: db[t].filter(x => !keys(t).every(k => x[k] === r[k])) }; }
export async function api(path, options) { const res = await fetch(('/api') + path, options); if (!res.ok)
    throw Error('API request failed'); return res.json(); }
export function renew(db,id){const r=db.LOAN.find(x=>x.LoanID==id);if(!r||r.ReturnDate)throw Error('Loan is closed');const m=db.MEMBER.find(x=>x.MemberID==r.MemberID),mt=db.MEMBERSHIP_TYPE.find(x=>x.MembershipTypeID==m.MembershipTypeID),p=db.BORROWING_POLICY.find(x=>x.PolicyID==mt.PolicyID);if(r.RenewalCount>=p.MaxRenewals)throw Error('Renewal limit reached');const d=new Date(r.DueDate+'T12:00:00');d.setDate(d.getDate()+Number(p.LoanDuration));return save(db,'LOAN',{...r,RenewalCount:r.RenewalCount+1,LastRenewalDate:date(),DueDate:d.toISOString().slice(0,10)},r)}
