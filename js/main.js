var siteName= document.getElementById('siteName');
var siteUrl =document.getElementById('siteUrl');
var tableBody = document.getElementById('tableBody');

var regex ={
    siteName:/\w{3,20}$/,
    siteUrl: /[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/i
}
var books_arr=[]

if(localStorage.getItem('books'))
{
    books_arr=JSON.parse(localStorage.getItem('books'))
    displayBook(books_arr)
}
function validateInput(b_input)
{
if(regex[b_input.id].test(b_input.value))
{
    b_input.classList.remove('is-invalid')
 b_input.classList.add('is-valid')
return true
}
 else
 {
    b_input.classList.remove('is-valid')
    b_input.classList.add('is-invalid')
    return false
 }
}

function createWebsite()
{
    if(validateInput(siteName)&&
        validateInput(siteUrl))
        {
            var book={
                w_name:siteName.value,
                w_url:siteUrl.value
            }
            console.log(books_arr)
        books_arr.push(book)
        clearInput()
        localStorage.setItem('books',JSON.stringify(books_arr))
        displayBook(books_arr)
        }
        else {
            showModal(); 
        }

}

function displayBook(books_arr)
{ var cartona ="";
    for(var i=0; i<books_arr.length ;i++)
    { 
        cartona+= `<tr>
        <td scope="row">${[i+1]}</td>
        <td> ${books_arr[i].w_name}</td>
        <td>
        <button type="button" class="btn btn-visit" onclick="window.open('${books_arr[i].w_url}')">
          <i class="fa-solid fa-eye"></i> Visit
        </button>
      </td>
        <td>
            <button type="button" onclick="deleteBook(${i})"  class="btn btn-delete"> <i class="fa-solid fa-trash"></i>  Delete</button>
        </td>
      </tr>`
    }
    tableBody.innerHTML=cartona
}

function deleteBook(elementIndex)
{
books_arr.splice(elementIndex,1)
localStorage.setItem('books',JSON.stringify(books_arr))
displayBook(books_arr)
}
function clearInput()
{
    siteName.value="";
    siteUrl.value="";
}
function showModal() {
    document.getElementById('errorModal').style.display = 'flex';
}


function closeModal() {
    document.getElementById('errorModal').style.display = 'none';
}