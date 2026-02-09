let editingBookld = null;
let booksData =[];
let url="";
let method ="";

async function fetchBooks() {
    try{
        const res=await fetch("http://127.0.0.1:8000/books");
        booksData= await res.json();

        const container = document.getElementById("books-container");
        container.innerHTML="";

        booksData.forEach(book=>{
            const card =document.createElement("div");
            card.classList.add("book-card")

            card.innerHTML=`
            <h3>${book.title}</h3>
            <p><strong>Author:</strong>${book.author}</p>
            <p><strong>Status: </strong>${book.status}</p>
            <p><strong>Year: </strong>${book.year_published}</p>

            <div class="edit-card">
                <button class="edit-btn" onclick="editBook(${book.id})">✏️</button>
                <button class="delete-btn" onclick="deleteBook(${book.id})">🗑️</button>
            </div>
            `;

            container.appendChild(card);
        });
    }catch(error){
        console.error("Error fetching books: ", error);
        const container=document.getElementById("books-container");
        container.innerHTML="<p>Error loading books</p>"
    }
}

document.addEventListener("DOMContentLoaded", fetchBooks);

function editBook(id){
    editingBookld=id;
    const book =booksData.find(b=>b.id===id);

    if (!book){
        alert("book not found");
        return;
    }

    document.getElementById("title").value=book.title;
    document.getElementById("author").value=book.author;
    document.getElementById("year_published").value=book.year_published;
    document.getElementById("status").value=book.status;

    document.getElementById("submit-btn").textContent="Update book";

    if (editingBookld){
        url=`http://127.0.0.1:8000/books/${editingBookld}`;
        method="PUT";
    }else{
        url=`http://127.0.0.1:8000/books/`;
        method="POST";
    }

   
}

document.getElementById("book-form").reset();
editingBookld="";

document.addEventListener("submit", async(e) =>{
    e.preventDefault();

    const message = document.getElementById("message")
    const form = document.getElementById("book-form")
    const title =document.getElementById("title").value
    const author =document.getElementById("author").value
    const year =document.getElementById("year_published").value
    const status =document.getElementById("status").value

    if (!title||!author||!year||!status){
        alert("All fields are required")
        return;
    }else if(year>2026){
            alert("Ivalid year")
    }
    try{
        const res = await fetch(`http://127.0.0.1:8000/books/`,{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                title:title,
                author:author,
                year_published:year,
                status:status
            })
        });
        if (res.ok){
            const data = await res.json();
            console.group("book created: ", data);
            message.textContent="Book created correctly!";
            setTimeout(()=>{
                message.textContent="";
            }, 3000);
            form.reset();
            fetchBooks();
        }else{
            const errorData = await res.json();
            console.log("Error creating the book", errorData)
            alert("The book could not be created")
        }

    }catch(error){
        message.textContent="An error occurred while creating the book.";
    }
})

async function deleteBook(id){
    const confirmeDelete =confirm("Do you want to delete this book?");
    if (!confirmeDelete) return;

    try{
        const res = await fetch(`http://127.0.0.1:8000/books/${id}`,{
            method:"DELETE"
        });

        if (res.ok){
            location.reload();
        }
    }catch(error){
        console.error("An error has occurred");
    }

}


