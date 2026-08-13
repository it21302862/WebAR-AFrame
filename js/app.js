document.addEventListener("DOMContentLoaded", () => {

    const marker = document.getElementById("sigiriya-marker");

    const statusCard = document.getElementById("ar-status");

    const landmarkCard = document.getElementById("landmark-card");

    const closeButton = document.getElementById("close-button");

    const exploreButton = document.getElementById("explore-button");

    const tourismMenu = document.getElementById("tourism-menu");

    const modal = document.getElementById("information-modal");

    const modalClose = document.getElementById("modal-close");

    const modalTitle = document.getElementById("modal-title");

    const modalText = document.getElementById("modal-text");

    const modalIcon = document.getElementById("modal-icon");

    const landmark = tourismData.sigiriya;


    /*
    ==========================================
    MARKER FOUND
    ==========================================
    */

    marker.addEventListener("markerFound", () => {

        console.log("Tourism landmark detected.");

        statusCard.classList.add("hidden");

        landmarkCard.classList.remove("hidden");

        updateLandmarkInformation();

    });


    /*
    ==========================================
    MARKER LOST
    ==========================================
    */

    marker.addEventListener("markerLost", () => {

        console.log("Tourism landmark marker lost.");

        landmarkCard.classList.add("hidden");

        tourismMenu.classList.add("hidden");

        statusCard.classList.remove("hidden");

    });


    /*
    ==========================================
    UPDATE LANDMARK INFORMATION
    ==========================================
    */

    function updateLandmarkInformation() {

        document.getElementById("landmark-name").textContent =
            landmark.name;

        document.getElementById("landmark-description").textContent =
            landmark.description;

        document.getElementById("landmark-location").textContent =
            landmark.location;

        document.getElementById("landmark-period").textContent =
            landmark.period;

    }


    /*
    ==========================================
    CLOSE LANDMARK CARD
    ==========================================
    */

    closeButton.addEventListener("click", () => {

        landmarkCard.classList.add("hidden");

    });


    /*
    ==========================================
    EXPLORE LANDMARK
    ==========================================
    */

    exploreButton.addEventListener("click", () => {

        landmarkCard.classList.add("hidden");

        tourismMenu.classList.remove("hidden");

    });


    /*
    ==========================================
    TOURISM MENU
    ==========================================
    */

    document.querySelectorAll(".menu-button").forEach(button => {

        button.addEventListener("click", () => {

            const section = button.dataset.section;

            openInformationSection(section);

        });

    });


    /*
    ==========================================
    INFORMATION SECTIONS
    ==========================================
    */

    function openInformationSection(section) {

        let title = "";

        let text = "";

        let icon = "ℹ️";


        switch (section) {

            case "history":

                title = "History";

                text = landmark.history;

                icon = "🏛️";

                break;


            case "architecture":

                title = "Architecture";

                text = landmark.architecture;

                icon = "🏗️";

                break;


            case "nearby":

                title = "Nearby Attractions";

                text =
                    "You may also consider visiting: " +
                    landmark.nearby.join(", ") +
                    ".";

                icon = "📍";

                break;


            case "recommendation":

                title = "Travel Recommendation";

                text = landmark.recommendation;

                icon = "✨";

                break;


            default:

                title = "Tourism Information";

                text = landmark.description;

        }


        modalTitle.textContent = title;

        modalText.textContent = text;

        modalIcon.textContent = icon;

        modal.classList.remove("hidden");

    }


    /*
    ==========================================
    CLOSE MODAL
    ==========================================
    */

    modalClose.addEventListener("click", () => {

        modal.classList.add("hidden");

    });


    /*
    ==========================================
    CLOSE MODAL WHEN CLICKING OUTSIDE
    ==========================================
    */

    modal.addEventListener("click", event => {

        if (event.target === modal) {

            modal.classList.add("hidden");

        }

    });


});