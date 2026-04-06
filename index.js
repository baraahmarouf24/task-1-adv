"use strict";
class Book {
    #id;
    #title;
    #author;
    #category;
    #availability;
    #price;
    constructor(id, title, author, category, availability = true, price) {
        this.#id = id || Date.now();
        this.#title = title;
        this.#author = author;
        this.#category = category;
        this.#availability = availability;
        this.#price = price;
    }
    getId() {
        return this.#id;
    }
    getTitle() {
        return this.#title;
    }
    setTitle(title) {
        this.#title = title;
    }
    getAuthor() {
        return this.#author;
    }
    setAuthor(author) {
        this.#author = author;
    }
    getCategory() {
        return this.#category;
    }
    setCategory(category) {
        this.#category = category;
    }
    getAvailability() {
        return this.#availability;
    }
    setAvailability(availability) {
        this.#availability = availability;
    }
    getPrice() {
        return this.#price;
    }
    setPrice(price) {
        this.#price = price;
    }
    displayInfo() {
        return `The price Is: ${this.getPrice()}$ `;
    }
}
class Library {
    #books;
    constructor(books) {
        this.#books = books;
    }
    getBooks() {
        return this.#books;
    }
    addBook(book) {
        this.#books.push(book);
    }
    removeBook(id) {
        this.#books = this.#books.filter(book => book.getId() != id);
    }
    searchBooks(i) {
        return this.#books.filter(book => book.getTitle().toLowerCase().includes(i.toLowerCase())
            || book.getAuthor().toLowerCase().includes(i.toLowerCase()));
    }
    filterByCategory(category) {
        if (category == "all") {
            return this.#books;
        }
        else
            return this.#books.filter(book => book.getCategory() == category);
    }
    toggleAvailability(i) {
        const book = this.#books.find(book => book.getId() == i);
        if (book) {
            book.setAvailability(!book.getAvailability());
        }
    }
}
class ReferenceBook extends Book {
    #locationCode;
    constructor(id, title, author, category, availability, price, locationCode) {
        super(id, title, author, category, availability, price);
        this.#locationCode = locationCode;
    }
    getLocationCode() {
        return this.#locationCode;
    }
    displayInfo() {
        return `The price Is: ${this.getPrice()}$ and TheLocationCode Is: ${this.getLocationCode()} `;
    }
}
let savedArray = loadFromLocalStorage();
let myLibrary = new Library(savedArray);
let booksContainer = document.getElementById('books');
let search = document.getElementById('search');
let modalOverlay = document.getElementById("modalOverlay");
let addBtnClicked = document.getElementById('addBtnClicked');
let closeModal = document.getElementById('closeModal');
let newBookBtn = document.getElementById('newBook');
let searchInput = document.getElementById('searchInput');
let searchByCategory = document.getElementById('searchByCategory');
function showBooks(books) {
    booksContainer.innerHTML = "";
    books.forEach((book) => {
        let status = book.getAvailability() ? 'Available' : 'Borrowed';
        const card = ` <div class="card">
                <div class="content">
                <h2>${book.getTitle()}</h2>
                <p style="font-weight: bold;">By
                    <span class="author">${book.getAuthor()}</span>
                </p>
                
                <span class="category">${book.getCategory()}</span>
                <div style="text-align:end ;">
                <i class="fa fa-circle" style="font-size: 8px;"></i>
                <span>${status}</span>
                </div>
                
                </div>
                <div class="card-footer">
                    
                    <div>
                        <button onclick="toggleMore(${book.getId()})"
                         style="cursor: pointer;">show more</button>
                        
                    </div>
                    
                    <div>
                    <button onclick="updateStatus(${book.getId()})" class="btn update">Update Status</button>
                    <button onclick="handleRemove(${book.getId()})" class="btn remove">Remove</button>

                    </div>
                    
                </div>
                <div style="display:none;padding:4px" id="more${book.getId()}">
                     ${book.displayInfo()}
                    </div>
             
             </div>`;
        booksContainer.innerHTML += card;
    });
}
showBooks(myLibrary.getBooks());
addBtnClicked.addEventListener("click", () => {
    modalOverlay.classList.add("active");
});
closeModal.addEventListener("click", () => {
    modalOverlay.classList.remove("active");
});
newBookBtn.addEventListener("click", (e) => {
    e.preventDefault();
    let newTitle = document.getElementById('newTitle');
    let newAuthor = document.getElementById('newAuthor');
    let newCategory = document.getElementById('newCategory');
    let newLocation = document.getElementById("newLocation");
    let newPrice = document.getElementById("newPrice");
    let finalPrice = parseFloat(newPrice.value);
    if (newTitle.value && newAuthor.value && newCategory.value && newPrice.value) {
        let newBook;
        if (newLocation.value != "") {
            newBook = new ReferenceBook(undefined, newTitle.value, newAuthor.value, newCategory.value, true, finalPrice, newLocation.value);
        }
        else
            newBook = new Book(undefined, newTitle.value, newAuthor.value, newCategory.value, true, finalPrice);
        myLibrary.addBook(newBook);
        saveToLocalStorage(myLibrary.getBooks());
        showBooks(myLibrary.getBooks());
        modalOverlay.classList.remove("active");
        newTitle.value = "";
        newAuthor.value = "";
        newPrice.value = "";
        newLocation.value = "";
    }
});
window.updateStatus = (id) => {
    myLibrary.toggleAvailability(id);
    saveToLocalStorage(myLibrary.getBooks());
    showBooks(myLibrary.getBooks());
};
window.handleRemove = (id) => {
    myLibrary.removeBook(id);
    saveToLocalStorage(myLibrary.getBooks());
    showBooks(myLibrary.getBooks());
};
window.toggleMore = (id) => {
    let info = document.getElementById(`more${id}`);
    let isHidden = info.style.display === "none";
    info.style.display = isHidden ? "block" : "none";
};
searchInput.addEventListener("input", (e) => {
    let i = searchInput.value;
    showBooks(myLibrary.searchBooks(i));
});
searchByCategory.addEventListener("change", (e) => {
    let categoryVal = searchByCategory.value;
    showBooks(myLibrary.filterByCategory(categoryVal));
});
function saveToLocalStorage(books) {
    let data = JSON.stringify(books.map(book => ({
        id: book.getId(),
        title: book.getTitle(),
        author: book.getAuthor(),
        category: book.getCategory(),
        availability: book.getAvailability(),
        price: book.getPrice(),
        locationCode: book instanceof ReferenceBook ? book.getLocationCode() : null
    })));
    localStorage.setItem('myData', data);
}
function loadFromLocalStorage() {
    let data = localStorage.getItem('myData');
    if (!data)
        return [];
    let allBooks = JSON.parse(data);
    console.log(allBooks);
    return allBooks.map((b) => {
        if (b.locationCode)
            return new ReferenceBook(b.id, b.title, b.author, b.category, b.availability, b.price, b.locationCode);
        else
            return new Book(b.id, b.title, b.author, b.category, b.availability, b.price);
    });
}
