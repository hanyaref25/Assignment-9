// HTML Elements

var fullNameInput = document.getElementById("fullName");
var phoneNumberInput = document.getElementById("phoneNumber");
var emailAddressInput = document.getElementById("emailAddress");
var addressInput = document.getElementById("address");
var groupInput = document.getElementById("group");
var notesInput = document.getElementById("notes");
var searchInput = document.getElementById("searchInput");

var totalContacts = document.getElementById("totalContacts");

var favoritesCount = document.getElementById("favoritesCount");
var isFavoriteInput = document.getElementById("isFavorite");
var isEmergencyInput = document.getElementById("isEmergency");

var saveContactBtn = document.getElementById("saveContactBtn");

var updateContactBtn = document.getElementById("updateContactBtn");

var rowDataContainer = document.getElementById("rowData");

// Data storage

var contacts = getLocalStorageContacts();

// Logic functions

function getLocalStorageContacts() {
  if (localStorage.getItem("contacts")) {
    return JSON.parse(localStorage.getItem("contacts"));
  } else {
    return [];
  }
}

function addContact() {
   if (validateForm() == false) {
    return;
  };

  var contact = {
    fullName: fullNameInput.value,
    phoneNumber: phoneNumberInput.value,
    emailAddress: emailAddressInput.value,
    address: addressInput.value,
    group: groupInput.value,
    notes: notesInput.value,

    isFavorite: isFavoriteInput.checked,
    isEmergency: isEmergencyInput.checked,
  };

  contacts.push(contact);
  saveContactBtn.classList.replace("d-none", "d-inline");
  // updateContactBtn.classList.replace('d-none' , 'd-inline');
  localStorage.setItem("contacts", JSON.stringify(contacts));
  Swal.fire({
    title: "Added",
    text: "Contact Addes Successfully",
    icon: "success",
  });

  displayContacts(contacts);
  totalContacts.innerHTML = contacts.length;
  displayFavorites();
  displayEmergency();
  clearForm();
  var modal = bootstrap.Modal.getInstance(document.getElementById('addContactModal'));
  modal.hide();
}

function displayContacts(contactsList) {
  var contentToRender = "";

  for (var i = 0; i < contactsList.length; i++) {
    contentToRender += `
     <div class="col-md-6">
                    <div class="contact-card">
                      <div class="contact-header">
                        <div class="contact-avatar bg-danger">AL</div>
                        <div class="contact-info">
                          <h4>${contactsList[i].fullName}</h4>
                        </div>
                      </div>
                      <div class="contact-details">
                        <div class="contact-detail phone">
                          <i class="fas fa-phone"></i>
                          <span>${contactsList[i].phoneNumber}</span>
                        </div>
                        <div class="contact-detail email">
                          <i class="fas fa-envelope"></i>
                          <span>${contactsList[i].emailAddress}</span>
                        </div>
                        <div class="contact-detail address">
                          <i class="fas fa-map-marker-alt"></i>
                          <span>${contactsList[i].address}</span>
                        </div>
                      </div>
                      <div class="contact-tags">
                        <span class="tag other">Other</span>
                      </div>
                      <div class="contact-actions">
                        <a href="tel:${contactsList[i].phoneNumber}" class="contact-action call text-decoration-none" title="Call">
                          <i class="fas fa-phone"></i>
                        </a>
                        <a href="mailto:${contactsList[i].emailAddress}" class="contact-action email text-decoration-none" title="Email">
                          <i class="fas fa-envelope"></i>
                        </a>
                        <button class="contact-action favorite text-warning" title="Favorite" onclick="toggleFavorite(${i})">
                         <i class="${contactsList[i].isFavorite ? "fas" : "far"} fa-star"></i>
                        </button>
                        <button class="contact-action emergency text-danger" title="Emergency" onclick="toggleEmergency(${i})">
                           <i class="${contactsList[i].isEmergency ? "fas" : "far"} fa-heart"></i>
                        </button>
                        <button class="contact-action" onclick="setupFormToUpdate(${i})" title="Edit" data-bs-toggle="modal" data-bs-target="#addContactModal">
                          <i class="fas fa-edit"></i>
                        </button>
                        <button class="contact-action delete" title="Delete" onclick="deleteContac(${i})">
                          <i class="fas fa-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>`;
  }

  rowDataContainer.innerHTML = contentToRender;
  clearForm();
}

// Event listeners

saveContactBtn.addEventListener("click", addContact);

// Entry point

displayContacts(contacts);

// confirm to delete
function confirmToDelete() {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed)
      Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success",
      });
  });
}

// delete contact
function deleteContac(index) {
  contacts.splice(index, 1);

  console.log("hii");
  displayContacts(contacts);
  localStorage.setItem("contacts", JSON.stringify(contacts));
  totalContacts.innerHTML = contacts.length;
  displayFavorites();
  displayEmergency();
}

// reset form
function clearForm() {
  fullNameInput.value = "";
  phoneNumberInput.value = "";
  emailAddressInput.value = "";
  addressInput.value = "";
  groupInput.value = "";
  notesInput.value = "";

  // console.log("hiiiiiiiii reset");
}

// update contact
function setupFormToUpdate(index) {
  productIndexToUpdate = index;

  fullNameInput.value = contacts[index].fullName;
  phoneNumberInput.value = contacts[index].phoneNumber;
  isEmergencyInput.value = contacts[index].emailAddress;
  addressInput.value = contacts[index].address;
  groupInput.value = contacts[index].group;
  notesInput.value = contacts[index].notes;
  saveContactBtn.classList.replace("d-inline", "d-none");
  updateContactBtn.classList.replace("d-none", "d-inline");

  console.log("hiii update", index);
}

var productIndexToUpdate = 0;
// update
function update() {
  contacts[productIndexToUpdate].fullName = fullNameInput.value;
  contacts[productIndexToUpdate].phoneNumber = phoneNumberInput.value;
  contacts[productIndexToUpdate].emailAddress = emailAddressInput.value;
  contacts[productIndexToUpdate].address = addressInput.value;
  contacts[productIndexToUpdate].group = groupInput.value;
  contacts[productIndexToUpdate].notes = notesInput.value;
  localStorage.setItem("contacts", JSON.stringify(contacts));
  displayContacts(contacts);
  displayFavorites();
  displayEmergency();
  clearForm();
  saveContactBtn.classList.replace("d-none", "d-inline");
  updateContactBtn.classList.replace("d-inline", "d-none");
  console.log("hiiiiiiii");

  // alert update success
  Swal.fire({
    title: "Contact Updated",
    icon: "success",
    draggable: true,
  });
}

// var favoriteList = [];
// function addFavoriteItem(){
//   var favorites = {
//     fullName: fullNameInput.value,
//     phoneNumber: phoneNumberInput.value,
//   };
//   if(isFavoriteInput.checked){
//     favoriteList.push(favorites);
//   }

// }
// favorit
function displayFavorites() {
  var favoritesToRender = "";
  for (var i = 0; i < contacts.length; i++) {
    if (contacts[i].isFavorite) {
      favoritesToRender += `
        <div class="sidebar-contact-card">
          <div class="sidebar-contact-avatar" style="background: #3b82f6">SG</div>
          <div class="sidebar-contact-info">
            <h5>${contacts[i].fullName}</h5>
            <p>${contacts[i].phoneNumber}</p>
          </div>
          <button class="sidebar-call-btn favorites-call">
            <i class="fas fa-phone"></i>
          </button>
        </div>`;
    }
  }
  document.getElementById("favoritesList").innerHTML = favoritesToRender;

  // count
  var favoriteCount = 0;
  for (var i = 0; i < contacts.length; i++) {
    if (contacts[i].isFavorite) {
      favoriteCount++;
    }
  }
  document.getElementById("favoritesCount").innerHTML = favoriteCount;
}

// emergency
function displayEmergency() {
  var emergencyToRender = "";
  for (var i = 0; i < contacts.length; i++) {
    if (contacts[i].isEmergency) {
      emergencyToRender += `
        <div class="sidebar-contact-card">
          <div class="sidebar-contact-avatar" style="background: #3b82f6">SG</div>
          <div class="sidebar-contact-info">
            <h5>${contacts[i].fullName}</h5>
            <p>${contacts[i].phoneNumber}</p>
          </div>
          <button class="sidebar-call-btn favorites-call">
            <i class="fas fa-phone"></i>
          </button>
        </div>`;
    }
  }
  document.getElementById("emergencyList").innerHTML = emergencyToRender;

  // count
  var emergencyCount = 0;
  for (var i = 0; i < contacts.length; i++) {
    if (contacts[i].isEmergency) {
      emergencyCount++;
    }
  }
  document.getElementById("emergencyCount").innerHTML = emergencyCount;
}

// test
function init() {
  displayContacts(contacts);
  totalContacts.innerHTML = contacts.length;
  displayFavorites();
  displayEmergency();
}

init();

// change color
function toggleFavorite(index) {
  if (contacts[index].isFavorite == true) {
    contacts[index].isFavorite = false;
  } else {
    contacts[index].isFavorite = true;
  }
  localStorage.setItem("contacts", JSON.stringify(contacts));
  displayContacts(contacts);
  displayFavorites();
}

// change coloer emer
function toggleEmergency(index) {
  if (contacts[index].isEmergency == true) {
    contacts[index].isEmergency = false;
  } else {
    contacts[index].isEmergency = true;
  }
  localStorage.setItem("contacts", JSON.stringify(contacts));
  displayContacts(contacts);
  displayEmergency();
}

// search
function searchByName(term) {
  var result = [];
  for (var i = 0; i < contacts.length; i++) {
    var contactName = contacts[i].fullName;
    var contactNumber = contacts[i].phoneNumber;
    var contactEmail = contacts[i].emailAddress;
    var isIncluded =
      contactName.toUpperCase().includes(term.toUpperCase()) ||
      contactNumber.includes(term) ||
      contactEmail.toUpperCase().includes(term.toUpperCase());
    if (isIncluded == true) {
      result.push(contacts[i]);
    }
  }
  displayContacts(result);
};

function search() {
  searchByName(searchInput.value);
}


// validation

function validateForm() {
  var isValid = true;

  var nameRegex = /^[a-zA-Z\u0600-\u06FF\s]{3,}$/;
  if (!nameRegex.test(fullNameInput.value)) {
    fullNameInput.classList.add("is-invalid");
    isValid = false;
  } else {
    fullNameInput.classList.remove("is-invalid");
    fullNameInput.classList.add("is-valid");
  }

  var phoneRegex = /^(010|011|012|015)[0-9]{8}$/;
  if (!phoneRegex.test(phoneNumberInput.value)) {
    phoneNumberInput.classList.add("is-invalid");
    isValid = false;
  } else {
    phoneNumberInput.classList.remove("is-invalid");
    phoneNumberInput.classList.add("is-valid");
  }

  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailAddressInput.value)) {
    emailAddressInput.classList.add("is-invalid");
    isValid = false;
  } else {
    emailAddressInput.classList.remove("is-invalid");
    emailAddressInput.classList.add("is-valid");
  }

  return isValid;
}
