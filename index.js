

//create your own phonebook API.
//website :https://mockapi.io
//fetch("https://yourapi.mockapi.io/contacts")
//"https://jsonplaceholder.typicode.com/users"


// Inputs
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const emailInput = document.getElementById("email");
const searchInput = document.getElementById("search");

const contactList = document.getElementById("contactList");

let contacts = [];

// API
const API = "https://jsonplaceholder.typicode.com/users";


// Fetch contacts from API
async function fetchContact() {
    try {
        const response = await fetch(API);
        contacts = await response.json();

        displayContacts(contacts);
    } catch (error) {
        contactList.innerHTML = "Failed to load contacts";
    }
}


// Display contacts
function displayContacts(data) {

    contactList.innerHTML = "";

    data.forEach((contact, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
        <strong>${contact.name}</strong> - 
        ${contact.phone} - 
        ${contact.email}
        <br>
        <button onclick="editContact(${index})">Edit</button>
        <button onclick="deleteContact(${index})">Delete</button>
        `;

        contactList.appendChild(li);
    });
}


// Add contact
function addContact(){

    const newContact = {
        name: nameInput.value,
        phone: phoneInput.value,
        email: emailInput.value
    };

    contacts.push(newContact);

    displayContacts(contacts);

    nameInput.value = "";
    phoneInput.value = "";
    emailInput.value = "";
}


// Delete contact
function deleteContact(index){

    contacts.splice(index,1);

    displayContacts(contacts);
}


// Edit contact
function editContact(index){

    const newName = prompt("Enter new name", contacts[index].name);
    const newPhone = prompt("Enter new phone", contacts[index].phone);
    const newEmail = prompt("Enter new email", contacts[index].email);

    contacts[index].name = newName;
    contacts[index].phone = newPhone;
    contacts[index].email = newEmail;

    displayContacts(contacts);
}


// Clear all contacts
function clearContacts(){

    contacts = [];

    displayContacts(contacts);
}


// Search contact
function searchContact(){

    const searchValue = searchInput.value.toLowerCase();

    const filtered = contacts.filter(contact =>
        contact.name.toLowerCase().includes(searchValue) ||
        contact.phone.toLowerCase().includes(searchValue)
    );

    displayContacts(filtered);
}


// Load contacts when page loads

// fetchContact(); this will call all the function users in the  api inside 