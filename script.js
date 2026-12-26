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
// display each book on the page
  function displayBooks() {
    const container = document.getElementById('container');
    if (!container) return;

    container.replaceChildren();
// create a function that loops through the array
    for (const book of myLibrary) {
      console.log(book.id, book.info());

    const cards = document.createElement('div');
    cards.classList.add('card');
    cards.dataset.id = book.id;

    const title = document.createElement('div');
    title.classList.add('title');
    title.textContent = `Title: ${book.title}`;

    const author = document.createElement('div');
    author.classList.add('author');
    author.textContent = `Author: ${book.author}`;

    const pages = document.createElement('div');
    pages.classList.add('pages');
    pages.textContent = `How many pages did you read?: ${book.pages}`;

    const readLabel = document.createElement('label');
    readLabel.classList.add('read');

    const readInput = document.createElement('input');
    readInput.type = 'checkbox';
    readInput.checked = book.read;
    readInput.addEventListener('click', () => {
      book.read = readInput.checked;
    });

    readLabel.append('Read: ', readInput);

    const bookId = document.createElement('div');
    bookId.classList.add('book-id');
    bookId.textContent = `Book Id: ${book.id}`;

    cards.append(title, author, pages, readLabel, bookId);
    container.append(cards);
  };
};
