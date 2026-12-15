
const cl = console.log;

// READ SELECTORS

const eventContainer = document.getElementById("eventContainer");
const eventForm = document.getElementById("eventForm");

const eventNameControl = document.getElementById("eventName");
const categoryControl = document.getElementById("category");
const eventDateControl = document.getElementById("eventDate");
const eventTimeControl = document.getElementById("eventTime");
const venueControl = document.getElementById("venue");
const organizerControl = document.getElementById("organizer");
const ticketPriceControl = document.getElementById("ticketPrice");
const totalSeatInput = document.getElementById("totalSeatInput");
const eventImageControl = document.getElementById("eventImage");
const descriptionControl = document.getElementById("description");

const cancelBookingEdit = document.getElementById("cancelBookingEdit");
const submitBtn = document.getElementById("submitBtn");
const cancelEdit = document.getElementById("cancelEdit");
const formHeading = document.getElementById("formHeading");


// read functionality
let eventArr = [

    {
        eventId: "E101",
        eventName: "Music Festival",
        category: "Music",
        eventDate: "2027-01-15",
        eventTime: "18:00",
        venue: "Pune",
        organizer: "ABC Events",
        ticketPrice: 500,
        totalSeats: 100,
        availableSeats: 80,
        eventImage: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea",
        description: "Enjoy live music and entertainment."
    },

    {
        eventId: "E102",
        eventName: "Tech Conference",
        category: "Technology",
        eventDate: "2027-02-20",
        eventTime: "10:00",
        venue: "Mumbai",
        organizer: "Tech Solutions",
        ticketPrice: 1000,
        totalSeats: 150,
        availableSeats: 100,
        eventImage: "https://images.unsplash.com/photo-1540575467063-178a50c2df87",
        description: "Explore new technology and innovation."
    }

];

if (localStorage.getItem("eventArr")) {
    eventArr = JSON.parse(localStorage.getItem("eventArr"));
}


// SAVE TO LOCAL STORAGE

function saveToLocalStorage() {
    localStorage.setItem("eventArr", JSON.stringify(eventArr));
}


// DISPLAY FUNCTIONALITY

function templating(arr) {

    let result = "";

    arr.forEach(event => {

        result += `
        
        <div class="col-md-4 mb-4">

            <div class="card event-card" id="${event.eventId}">

                <img src="${event.eventImage}"
                class="card-img-top"
                alt="${event.eventName}">

                <div class="card-body">

                    <h5>${event.eventName}</h5>

                    <p><b>Event ID:</b> ${event.eventId}</p>

                    <p><b>Category:</b> ${event.category}</p>

                    <p><b>Date:</b> ${event.eventDate}</p>

                    <p><b>Time:</b> ${event.eventTime}</p>

                    <p><b>Venue:</b> ${event.venue}</p>

                    <p><b>Organizer:</b> ${event.organizer}</p>

                    <p><b>Ticket Price:</b> ₹${event.ticketPrice}</p>

                    <p><b>Total Seats:</b> ${event.totalSeats}</p>

                    <p><b>Available Seats:</b> ${event.availableSeats}</p>

                    <p><b>Description:</b> ${event.description}</p>

                    <button class="btn btn-sm btn-outline-info"
                    onclick="onEdit(this)">Edit</button>

                    <button class="btn btn-sm btn-outline-danger"
                    onclick="onDelete(this)">Delete</button>

                </div>

            </div>

        </div>`;

    });

    eventContainer.innerHTML = result;
}

templating(eventArr);


// CREATE FUNCTIONALITY

const onEventAdd = (eve) => {

    eve.preventDefault();

    // Check edit ID

    let editId = eventForm.getAttribute("edit-id");

    if (editId) {
        onUpdate();
        return;
    }

    let eventObj = {

        eventId: "E" + Date.now(),

        eventName: eventNameControl.value.trim(),
        category: categoryControl.value,
        eventDate: eventDateControl.value,
        eventTime: eventTimeControl.value,
        venue: venueControl.value.trim(),
        organizer: organizerControl.value.trim(),

        ticketPrice: Number(ticketPriceControl.value),
        totalSeats: Number(totalSeatInput.value),
        availableSeats: Number(totalSeatInput.value),

        eventImage: eventImageControl.value.trim(),
        description: descriptionControl.value.trim()

    };

    eventArr.push(eventObj);

    saveToLocalStorage();

    templating(eventArr);

    resetForm();

    Swal.fire(
        "Success!",
        "Event Added Successfully!",
        "success"
    );

};

eventForm.addEventListener("submit", onEventAdd);




const onEdit = (ele) => {

    

    let getCard = ele.closest(".event-card");

    

    let editId = getCard.getAttribute("id");

    

    let editObj = eventArr.find(
        event => event.eventId === editId
    );

    if (!editObj) return;



    eventNameControl.value = editObj.eventName;
    categoryControl.value = editObj.category;
    eventDateControl.value = editObj.eventDate;
    eventTimeControl.value = editObj.eventTime;
    venueControl.value = editObj.venue;
    organizerControl.value = editObj.organizer;
    ticketPriceControl.value = editObj.ticketPrice;
    totalSeatInput.value = editObj.totalSeats;
    eventImageControl.value = editObj.eventImage;
    descriptionControl.value = editObj.description;



    eventForm.setAttribute("edit-id", editId);

    submitBtn.innerText = "Update Event";

    cancelEdit.classList.remove("d-none");

    formHeading.innerText = "Update Event";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

};





function onUpdate() {

    let update_ID = eventForm.getAttribute("edit-id");

    let update_OBJ = eventArr.find(
        event => event.eventId === update_ID
    );

    if (!update_OBJ) return;

    let bookedSeats =
        update_OBJ.totalSeats - update_OBJ.availableSeats;

    let newTotalSeats = Number(totalSeatInput.value);

    update_OBJ.eventName = eventNameControl.value.trim();
    update_OBJ.category = categoryControl.value;
    update_OBJ.eventDate = eventDateControl.value;
    update_OBJ.eventTime = eventTimeControl.value;
    update_OBJ.venue = venueControl.value.trim();
    update_OBJ.organizer = organizerControl.value.trim();

    update_OBJ.ticketPrice = Number(ticketPriceControl.value);


    
    update_OBJ.totalSeats = newTotalSeats;

    update_OBJ.availableSeats = newTotalSeats - bookedSeats;

    update_OBJ.eventImage = eventImageControl.value.trim();
    update_OBJ.description = descriptionControl.value.trim();

    saveToLocalStorage();

    templating(eventArr);

    resetForm();

    Swal.fire(
        "Updated!",
        "Event updated successfully.",
        "success"
    );

}




function resetForm() {

    eventForm.reset();

    eventForm.removeAttribute("edit-id");

    submitBtn.innerText = "Add Event";

    cancelEdit.classList.add("d-none");

    formHeading.innerText = "Add Event";

}


cancelEdit.addEventListener("click", () => {

    resetForm();

});




function onDelete(ele) {

    let removeId = ele.closest(".event-card").id;

    Swal.fire({
        title: "Are you sure?",
        text: "You want to delete this event?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {

        if (result.isConfirmed) {

            let removeIndex = eventArr.findIndex(event => {
                return event.eventId === removeId;
            });

            if (removeIndex !== -1) {
                eventArr.splice(removeIndex, 1);
            }

            saveToLocalStorage();

            templating(eventArr);

            Swal.fire(
                "Deleted!",
                "Event has been deleted.",
                "success"
            );

        }

    });

}




eventForm.addEventListener('submit', onEventAdd);
cancelBookingEdit.addEventListener('click',onUpdate);
