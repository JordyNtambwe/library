const myLibrary = [];
// constructor for Book
function Book(title, author, pages, read, id) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  };
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = Boolean(read);
  this.info = function () {
    const readStatus = this.read ? 'read' : 'not read yet';
    return `${this.title} by ${this.author}, ${this.pages} pages, ${readStatus}`;
  };
  this.id = id ?? crypto.randomUUID();
};
// create a book from the arguments and then store the new Book object into an array
function addBookToLibrary(title, author, pages, read, id) {
  const storeBooks = new Book (title, author, pages, read, id);
    myLibrary.push(storeBooks);
      return storeBooks;
};

const newBookBtn = document.getElementById('new-book-btn');
const container = document.getElementById('container');
const bookDialog = document.getElementById('book-dialog');
const bookForm = document.getElementById('book-form');
const cancelBtn = document.getElementById('cancel');
// display each book on the page
  function displayBooks() {
    if(!container) return;
    container.replaceChildren();

    for (const book of myLibrary) {
      console.log(book.id, book.info());

    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.id = book.id;

    const title = document.createElement('div');
    title.classList.add('title');
    title.textContent = `Title: ${book.title}`;

    const author = document.createElement('div');
    author.classList.add('author');
    author.textContent = `Author: ${book.author}`;

    const pages = document.createElement('div');
    pages.classList.add('pages');
    pages.textContent = `Pages Read: ${book.pages}`;

    const readLabel = document.createElement('label');
    readLabel.classList.add('read');

    const readInput = document.createElement('input');
    readInput.type = 'checkbox';
    readInput.checked = book.read;
    readInput.addEventListener('click', () => {
      book.read = readInput.checked;
    });

    readLabel.append('Read?: ', readInput);

    const bookId = document.createElement('div');
    bookId.classList.add('book-id');
    bookId.textContent = `Book Id: ${book.id}`;

    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.addEventListener('click', () => {
      myLibrary.forEach((b, index) => {
        if (b.id === book.id) {
          myLibrary.splice(index, 1);
        }
      });
      displayBooks();
    });    

    card.append(title, author, pages, readLabel, bookId), removeBtn;
    container.append(card);
  };
};
//  dialog pops up when 'add new book' button is clicked
newBookBtn.addEventListener('click', () => {
  bookDialog.showModal();
});
// dialog closes and the form resets for the next entry
cancelBtn.addEventListener('click', () => {
  bookForm.reset();
  bookDialog.close();
});

bookForm.addEventListener('submit', (event) => {
  event.preventDefault(); // prevents page from refreshing

  const title = document.getElementById('title').value;
  const author = document.getElementById('author').value;
  const pages = document.getElementById('pages').value;
  const read = document.getElementById('read').checked;

  addBookToLibrary(title, author, pages, read);

  bookForm.reset();
  bookDialog.close(); 
  displayBooks();
});
