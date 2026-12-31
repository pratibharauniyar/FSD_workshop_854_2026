const API_URL = '/api/books';

const bookForm = document.getElementById('book-form');
const bookIdInput = document.getElementById('book-id');
const titleInput = document.getElementById('title');
const authorInput = document.getElementById('author');
const yearInput = document.getElementById('year');
const statusInput = document.getElementById('status');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const refreshBtn = document.getElementById('refresh-btn');
const bookList = document.getElementById('book-list');

// GET: Fetch and display all books
async function loadBooks() {
  const res = await fetch(API_URL);
  const books = await res.json();

  bookList.innerHTML = '';
  if (books.length === 0) {
    bookList.innerHTML = '<tr><td colspan="6" style="text-align:center;color:#64748b;">No books found. Add one above!</td></tr>';
    return;
  }

  books.forEach((book) => {
    const tr = document.createElement('tr');
    const badgeClass = book.status === 'Available' ? 'badge-available' : 'badge-issued';
    tr.innerHTML = `
      <td>${book.id}</td>
      <td>${escapeHtml(book.title)}</td>
      <td>${escapeHtml(book.author)}</td>
      <td>${book.year}</td>
      <td><span class="badge ${badgeClass}">${book.status}</span></td>
      <td>
        <button class="btn-edit" onclick='startEdit(${JSON.stringify(book)})'>Edit</button>
        <button class="btn-delete" onclick="deleteBook(${book.id})">Delete</button>
      </td>
    `;
    bookList.appendChild(tr);
  });
}

// POST / PUT: Add or update a book
bookForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const id = bookIdInput.value;
  const payload = {
    title: titleInput.value.trim(),
    author: authorInput.value.trim(),
    year: Number(yearInput.value),
    status: statusInput.value
  };

  if (id) {
    // PUT: Update existing book
    await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  } else {
    // POST: Add new book
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  }

  resetForm();
  loadBooks();
});

// Populate form for editing
function startEdit(book) {
  bookIdInput.value = book.id;
  titleInput.value = book.title;
  authorInput.value = book.author;
  yearInput.value = book.year;
  statusInput.value = book.status;

  formTitle.textContent = `Edit Book #${book.id}`;
  submitBtn.textContent = 'Update Book';
  cancelBtn.classList.remove('hidden');
}

function resetForm() {
  bookForm.reset();
  bookIdInput.value = '';
  formTitle.textContent = 'Add a New Book';
  submitBtn.textContent = 'Add Book';
  cancelBtn.classList.add('hidden');
}

cancelBtn.addEventListener('click', resetForm);
refreshBtn.addEventListener('click', loadBooks);

// DELETE: Remove a book
async function deleteBook(id) {
  if (!confirm('Are you sure you want to delete this book?')) return;
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  loadBooks();
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Initial load
loadBooks();