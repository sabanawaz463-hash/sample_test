document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const editForm = document.getElementById('editForm');
    const contactsList = document.getElementById('contactsList');
    const searchInput = document.getElementById('search');
    const editModal = new bootstrap.Modal(document.getElementById('editModal'));

    let contacts = JSON.parse(localStorage.getItem('contacts')) || [];
    let editIndex = -1;

    function displayContacts(contactsToDisplay = contacts) {
        contactsList.innerHTML = '';
        contactsToDisplay.forEach((contact, index) => {
            const contactCard = document.createElement('div');
            contactCard.className = 'col-md-4 contact-card';
            contactCard.innerHTML = `
                <div class="card">
                    <div class="card-body">
                        <h5 class="card-title">${contact.name}</h5>
                        <p class="card-text">
                            <strong>Email:</strong> ${contact.email}<br>
                            <strong>Phone:</strong> ${contact.phone}
                        </p>
                        <button class="btn btn-warning btn-sm edit-btn" data-index="${index}">Edit</button>
                        <button class="btn btn-danger btn-sm delete-btn" data-index="${index}">Delete</button>
                    </div>
                </div>
            `;
            contactsList.appendChild(contactCard);
        });
    }

    function saveContacts() {
        localStorage.setItem('contacts', JSON.stringify(contacts));
    }

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        
        contacts.push({ name, email, phone });
        saveContacts();
        displayContacts();
        contactForm.reset();
    });

    contactsList.addEventListener('click', function(e) {
        if (e.target.classList.contains('edit-btn')) {
            editIndex = parseInt(e.target.getAttribute('data-index'));
            const contact = contacts[editIndex];
            document.getElementById('editName').value = contact.name;
            document.getElementById('editEmail').value = contact.email;
            document.getElementById('editPhone').value = contact.phone;
            editModal.show();
        } else if (e.target.classList.contains('delete-btn')) {
            const index = parseInt(e.target.getAttribute('data-index'));
            if (confirm('Are you sure you want to delete this contact?')) {
                contacts.splice(index, 1);
                saveContacts();
                displayContacts();
            }
        }
    });

    editForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('editName').value;
        const email = document.getElementById('editEmail').value;
        const phone = document.getElementById('editPhone').value;
        
        contacts[editIndex] = { name, email, phone };
        saveContacts();
        displayContacts();
        editModal.hide();
    });

    searchInput.addEventListener('input', function() {
        const searchTerm = searchInput.value.toLowerCase();
        const filteredContacts = contacts.filter(contact =>
            contact.name.toLowerCase().includes(searchTerm) ||
            contact.email.toLowerCase().includes(searchTerm) ||
            contact.phone.includes(searchTerm)
        );
        displayContacts(filteredContacts);
    });

    displayContacts();
});