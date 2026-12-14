
const cl = console.log;

const eventContainer = document.getElementById("eventContainer");

const eventForm = document.getElementById("eventForm");

const eventNameControl = document.getElementById("eventName");
const categoryControl = document.getElementById("category");
const eventDateControl = document.getElementById("eventDate");
const eventTimeControl = document.getElementById("eventTime");
const venueControl = document.getElementById("venue");
const organizerControl = document.getElementById("organizer");
const ticketPriceControl = document.getElementById("ticketPrice");
const totalSeatInputControl = document.getElementById("totalSeatInput");
const eventImageControl = document.getElementById("eventImage");
const descriptionControl = document.getElementById("description");

const submitBtn = document.getElementById("submitBtn");
const cancelEdit = document.getElementById("cancelEdit");
const formHeading = document.getElementById("formHeading");

let eventArr = [

    {
        eventId: "101",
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
    }
];


function templating(arr) {

    let result = "";

    arr.forEach(event => {

        result += `

        <div class="col-md-4 mb-4">

        <div class="card event-card">

            <img src="${event.eventImage}"  class="card-img-top" alt="${event.eventName}">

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

            <p>${event.description}</p>

             <button class="btn btn-warning btn-sm"
                    onclick="onEdit(this)"
                    data-id="${event.eventId}">
                        Edit
                    </button>

            </div>

        </div>

    </div>`;

    });

    eventContainer.innerHTML = result;

}

templating(eventArr);

eventForm.addEventListener("submit", function (e) {

    e.preventDefault();

    let edit_ID = eventForm.getAttribute("edit-id");

    if (edit_ID) {
        onUpdate();
    } else {

    }

});

function onUpdate() {

    let update_ID = eventForm.getAttribute("edit-id");

    if (!update_ID) return;

    let update_OBJ = eventArr.find(
        event => event.eventId == update_ID
    );

    if (!update_OBJ) return;

    let bookedSeats = update_OBJ.totalSeats - update_OBJ.availableSeats;

    let newTotalSeats = Number(totalSeatInputControl.value);

    if (newTotalSeats < bookedSeats) {

        Swal.fire(
            "Error!",
            "Total seats cannot be less than booked tickets.",
            "warning"
        );

        return;
    }

    update_OBJ.eventName = eventNameControl.value;
    update_OBJ.category = categoryControl.value;
    update_OBJ.eventDate = eventDateControl.value;
    update_OBJ.eventTime = eventTimeControl.value;
    update_OBJ.venue = venueControl.value;
    update_OBJ.organizer = organizerControl.value;
    update_OBJ.ticketPrice = Number(ticketPriceControl.value);

    update_OBJ.totalSeats = newTotalSeats;

    update_OBJ.availableSeats = newTotalSeats - bookedSeats;

    update_OBJ.eventImage = eventImageControl.value;
    update_OBJ.description = descriptionControl.value;

    localStorage.setItem("eventArr", JSON.stringify(eventArr));

    eventForm.reset();

    eventForm.removeAttribute("edit-id");

    submitBtn.innerText = "Add Event";

    cancelEdit.classList.add("d-none");

    formHeading.innerText = "Add New Event";

    templating(eventArr);

    Swal.fire(
        "Updated!",
        "Event updated successfully.",
        "success"
    );

}

function onEdit(ele) {

    let edit_ID = ele.getAttribute("data-id");

    let edit_OBJ = eventArr.find(
        event => event.eventId == edit_ID
    );

    if (!edit_OBJ) return;

    eventNameControl.value = edit_OBJ.eventName;
    categoryControl.value = edit_OBJ.category;
    eventDateControl.value = edit_OBJ.eventDate;
    eventTimeControl.value = edit_OBJ.eventTime;
    venueControl.value = edit_OBJ.venue;
    organizerControl.value = edit_OBJ.organizer;
    ticketPriceControl.value = edit_OBJ.ticketPrice;
    totalSeatInputControl.value = edit_OBJ.totalSeats;
    eventImageControl.value = edit_OBJ.eventImage;
    descriptionControl.value = edit_OBJ.description;

    eventForm.setAttribute("edit-id", edit_ID);

    submitBtn.innerText = "Update Event";

    cancelEdit.classList.remove("d-none");

    formHeading.innerText = "Update Event";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}








