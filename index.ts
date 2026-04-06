class Book{
    #id:number;
    #title:string;
    #author:string;
    #category:string;
    #availability:boolean;
    #price:number;
    constructor(id:number|undefined,
        title:string,author:string,category:string,availability:boolean=true,price:number){
        this.#id=id||Date.now();
        this.#title=title;
        this.#author=author;
        this.#category=category;
        this.#availability=availability;
        this.#price=price;

    }
    getId():number{
        return this.#id;
    }
   
    getTitle():string
    {return this.#title;
    }
    setTitle(title:string):void{
        this.#title=title;
    }
    getAuthor():string{
        return this.#author;
    }
    setAuthor(author:string):void{
        this.#author=author;

    }
    getCategory():string{
        return this.#category;
    }
    setCategory(category:string):void{
        this.#category=category;

    }
    getAvailability():boolean{
        return this.#availability;
    }
    setAvailability(availability:boolean):void{
        this.#availability=availability;
    }
    getPrice():number{
        return this.#price;
    }
    setPrice(price:number):void{
        this.#price=price;

    }
    displayInfo():string
    {return `The price Is: ${this.getPrice()}$ `

    }
   
}
class Library
{#books:Book[];
    constructor(books:Book[]){
        this.#books=books;

    }
    getBooks():Book[]
    {return this.#books;

    }
addBook(book:Book):void
{this.#books.push(book);

}
removeBook(id:number){
    this.#books=this.#books.filter(book=>book.getId()!=id);

}
searchBooks(i:string):Book[]{

    return this.#books.filter(book=>book.getTitle().toLowerCase().includes(i.toLowerCase())
    ||book.getAuthor().toLowerCase().includes(i.toLowerCase()));


}

filterByCategory(category:string):Book[]
{if(category=="all"){
return this.#books;
}
 else   

 return this.#books.filter(book=>book.getCategory()==category);

}
toggleAvailability(i:number):void
{
const book=this.#books.find(book=>book.getId()==i);
if(book)
{
    book.setAvailability(!book.getAvailability());
}
}
}
class ReferenceBook extends Book
{#locationCode:string;
    constructor(id:number|undefined,title:string,author:string,category:string,availability:boolean,price:number,locationCode:string)
    {
        super(id,title,author,category,availability,price);
        this.#locationCode=locationCode;
    }
getLocationCode():string
{
    return this.#locationCode;
}
displayInfo(): string {
    return `The price Is: ${this.getPrice()}$ and TheLocationCode Is: ${this.getLocationCode()} `
    
}
}
let savedArray=loadFromLocalStorage();
let myLibrary = new Library(savedArray);
let booksContainer = document.getElementById('books') as HTMLElement ;
let search = document.getElementById('search') as HTMLElement;
let modalOverlay = document.getElementById("modalOverlay") as HTMLElement;
let addBtnClicked= document.getElementById('addBtnClicked') as HTMLElement ;
let closeModal= document.getElementById('closeModal') as HTMLElement ;
let newBookBtn= document.getElementById('newBook') as HTMLElement ;
let searchInput = document.getElementById('searchInput') as HTMLInputElement;
let searchByCategory = document.getElementById('searchByCategory') as HTMLSelectElement;

function showBooks(books:Book[]){
    booksContainer .innerHTML="";

    books.forEach((book) => {

        let status = book.getAvailability() ? 'Available' : 'Borrowed';
        
        
        const card = 
           ` <div class="card">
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
             
             </div>`
             booksContainer.innerHTML+=card;
    }
    )
    }
    showBooks(myLibrary.getBooks());
    addBtnClicked.addEventListener("click",()=>{
        modalOverlay.classList.add("active");

    });
      closeModal.addEventListener("click",()=>{
        modalOverlay.classList.remove("active");

    });
     newBookBtn.addEventListener("click",(e)=>{
        e.preventDefault();
        let newTitle=document.getElementById('newTitle')as HTMLInputElement ;
        let newAuthor=document.getElementById('newAuthor')as HTMLInputElement  ;
        let newCategory=document.getElementById('newCategory')as HTMLSelectElement ;
        let newLocation=document.getElementById("newLocation")as HTMLInputElement;
        let newPrice=document.getElementById("newPrice")as HTMLInputElement;
        let finalPrice=parseFloat(newPrice.value);
      
        if(newTitle.value && newAuthor.value && newCategory.value && newPrice.value){
        let newBook:Book;
        if(newLocation.value!="")
        {newBook=new ReferenceBook(undefined,newTitle.value,
            newAuthor.value,newCategory.value,true,finalPrice,newLocation.value);


        }
        else
       newBook =new Book(undefined,newTitle.value,newAuthor.value,newCategory.value,true,finalPrice);
          
        
        myLibrary.addBook(newBook);
        saveToLocalStorage(myLibrary.getBooks());
        
        showBooks(myLibrary.getBooks());
    
      modalOverlay.classList.remove("active");
        newTitle.value="";
        newAuthor.value="";
        newPrice.value="";
        newLocation.value="";
    }
    });
(window as any).updateStatus=(id:number)=>{
myLibrary.toggleAvailability(id);
saveToLocalStorage(myLibrary.getBooks());
showBooks(myLibrary.getBooks());
}
(window as any).handleRemove=(id:number)=>{
myLibrary.removeBook(id);
saveToLocalStorage(myLibrary.getBooks());
showBooks(myLibrary.getBooks());
}
(window as any).toggleMore=(id:number)=>{
let info=document.getElementById(`more${id}`)as HTMLInputElement
let isHidden=info.style.display==="none";
info.style.display=isHidden?"block":"none";
}
searchInput.addEventListener("input",(e)=>{
    let i=searchInput.value;
   showBooks(myLibrary.searchBooks(i));

})
searchByCategory.addEventListener("change",(e)=>{
    let categoryVal=searchByCategory.value;
   showBooks(myLibrary.filterByCategory(categoryVal));

})


function saveToLocalStorage(books: Book[]):void {
    let data = JSON.stringify(books.map(book => ({
        id:book.getId(),
        title: book.getTitle(),
        author: book.getAuthor(),
        category: book.getCategory(),
        availability: book.getAvailability(),
        price:book.getPrice(),
        locationCode:book instanceof ReferenceBook?book.getLocationCode():null
    })));
    localStorage.setItem('myData', data);
}
function loadFromLocalStorage():Book[]{
   let data = localStorage.getItem('myData');
    if (!data) return []; 
    let allBooks = JSON.parse(data);
 console.log(allBooks);
    return allBooks.map(
        (b: any) => {
            if(b.locationCode)
               return  new ReferenceBook(b.id,b.title, b.author, b.category, b.availability,b.price,b.locationCode)
            else

           return new Book(b.id,b.title, b.author, b.category, b.availability,b.price) });
}
