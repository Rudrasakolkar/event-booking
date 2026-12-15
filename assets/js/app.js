
const cl = console.log;

const eventForm = document.getElementById('eventForm');

const eventNameControl = document.getElementById('eventName');
const categoryControl = document.getElementById('category');
const eventDateControl = document.getElementById('eventDate');
const eventTimeControl = document.getElementById('eventTime');
const venueControl = document.getElementById('venue');
const organizerControl = document.getElementById('organizer');
const ticketPriceControl = document.getElementById('ticketPrice');
const totalSeatInput = document.getElementById('totalSeatInput');
const eventImageControl = document.getElementById('eventImage');
const descriptionControl = document.getElementById('description');



const onEventAdd = (eve) => {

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

        totalSeats: Number(totalSeatInput.value),

        availableSeats: Number(totalSeatInput.value),

        eventImage: eventImageControl.value,

        description: descriptionControl.value

    }
    eventArr.push(eventObj);

    saveToLocalStorage();

    templating(eventArr);
    eventForm.reset();


    Swal.fire(
        "Success!",
        "Event Added Successfully!",
        "success"
    );

};


eventForm.addEventListener('submit', onEventAdd);
