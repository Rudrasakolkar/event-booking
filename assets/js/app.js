const cl = console.log;


const eventForm = document.getElementById("eventForm");

const eventNameControl = document.getElementById("eventName");
const categoryControl = document.getElementById("category");
const eventDateControl = document.getElementById("eventDate");
const eventTimeControl = document.getElementById("eventTime");
const venueControl = document.getElementById("venue");
const organizerControl = document.getElementById("organizer");
const ticketPriceControl = document.getElementById("ticketPrice");
const totalSeatControl = document.getElementById("totalSeatInput");
const eventImageControl = document.getElementById("eventImage");
const descriptionControl = document.getElementById("description");

const eventContainer = document.getElementById("eventContainer");
const bookingContainer = document.getElementById("bookingContainer");

const submitBtn = document.getElementById("submitBtn");
const cancelEditBtn = document.getElementById("cancelEdit");

const searchInput = document.getElementById("searchInput");
const filterCategory = document.getElementById("filterCategory");

const bookingForm = document.getElementById("bookingForm");





















eventForm.addEventListener("submit", onSubmit);
bookingForm.addEventListener("submit", onBooking);