const cl=console.log;

//read selector
const eventContainer = document.getElementById("eventContainer");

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
    },

];

// let eventArr = [];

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

                    <div>
                    <button class="btn btn-sm btn-outline-info" onclick="onEdit(this)"> Edit </button>

                    <button class="btn btn-sm btn-outline-danger" onclick="onDelete(this)"> Delete </button>
                </div>

                </div>

            </div>

        </div>`;

    });

    eventContainer.innerHTML = result;

}

templating(eventArr);
