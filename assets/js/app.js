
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
