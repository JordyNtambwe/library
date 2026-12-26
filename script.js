const myLibrary = [];
// constructor for Book
function Book(title, author, pages, read, id) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  };
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.info = function () {
    const readStatus = this.read ? 'read' : 'not read yet';
    return `${this.title} by ${this.author}, ${this.pages} pages, ${readStatus}`;
  };
  this.id = id ?? crypto.randomUUID();
};
// create a book from the arguments and then store the new Book object into an array
function addBookToLibrary(title, author, pages, read, id) {
  const storeBooks = new Book (title, author, pages, read, id);
    myLibrary.push(storeBooks)
      return storeBooks
};
