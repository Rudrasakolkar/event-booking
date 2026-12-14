
const cl = console.log;

const eventForm = document.getElementById('eventForm');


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


const eventContainer = document.getElementById("eventContainer");

// let eventArr = [

//     {
//         eventId: "E101",
//         eventName: "Music Festival",
//         category: "Music",
//         eventDate: "2027-01-15",
//         eventTime: "18:00",
//         venue: "Pune",
//         organizer: "ABC Events",
//         ticketPrice: 500,
//         totalSeats: 100,
//         availableSeats: 80,
//         eventImage: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea",
//         description: "Enjoy live music and entertainment."
//     },

//     {
//         eventId: "E102",
//         eventName: "Tech Conference",
//         category: "Technology",
//         eventDate: "2027-02-20",
//         eventTime: "10:00",
//         venue: "Mumbai",
//         organizer: "Tech Solutions",
//         ticketPrice: 1000,
//         totalSeats: 150,
//         availableSeats: 100,
//         eventImage: "https://images.unsplash.com/photo-1540575467063-178a50c2df87",
//         description: "Explore new technology and innovation."
//     },

// ];

let eventArr = [];

if (localStorage.getItem("eventArr")) {
    eventArr = JSON.parse(localStorage.getItem("eventArr"));
}

function saveToLocalStorage() {
    localStorage.setItem("eventArr", JSON.stringify(eventArr));
}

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

                    <button class="btn btn-sm btn-outline-danger" onclick="onDelete(this)"> Delete </button>

                </div>

            </div>

        </div>`;

    });

    eventContainer.innerHTML = result;

}

templating(eventArr);

function onEventAdd(eve) {

    eve.preventDefault();

    let eventObj = {

        eventId: "E" + Date.now(),

        eventName: eventNameControl.value,

        category: categoryControl.value,

        eventDate: eventDateControl.value,

        eventTime: eventTimeControl.value,

        venue: venueControl.value,

        organizer: organizerControl.value,

        ticketPrice: Number(ticketPriceControl.value),

        totalSeats: Number(totalSeatControl.value),

        availableSeats: Number(totalSeatControl.value),

        eventImage: eventImageControl.value,

        description: descriptionControl.value

    };

    eventArr.push(eventObj);

    saveToLocalStorage();

    cl(eventArr);

             <button class="btn btn-warning btn-sm"
                    onclick="onEdit(this)"
                    data-id="${event.eventId}">
                        Edit
                    </button>

            </div>

    eventForm.reset();


    Swal.fire("Success!", "Event Added Successfully!", "success");

}

eventForm.addEventListener('submit', onEventAdd);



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








