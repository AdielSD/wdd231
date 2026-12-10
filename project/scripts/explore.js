let activities = [];

const activitiesContainer = document.querySelector("#activities-container");

const categoryButtons = document.querySelectorAll(".category-filter");

const participantButtons = document.querySelectorAll(".participant-filter");

let selectedCategory = "all";
let selectedParticipants = "all";

async function loadActivities() {
    try {
        const response = await fetch("data/activities.json");

        if (!response.ok) {
            throw new Error("Could not load activities.");
        }

        activities = await response.json();

        displayActivities(activities);

    } catch (error) {
        console.error("Error loading activities:", error);
    }
}

loadActivities();


function displayActivities(activities) {

    activitiesContainer.innerHTML = activities.map(activity => `
        <article class="activity-card">
            <h3>${activity.name}</h3>
            <p>${activity.description}</p>
            <p class="activity-category">${activity.category}</p>
        </article>
    `).join("");

}


categoryButtons.forEach(button => {
    button.addEventListener("click", () => {

        selectedCategory = button.dataset.category;

        categoryButtons.forEach(option => {

            option.classList.remove("active");
        });

        button.classList.add("active");

        
        filteredActivities();

    });
});


participantButtons.forEach(button => {
    button.addEventListener("click", () => {

        selectedParticipants = button.dataset.participants;

        participantButtons.forEach(option => {
            option.classList.remove("active");
        });

        button.classList.add("active");

        filterActivities();

    });
});

function filterActivities() {
    let filteredActivities = activities;

    if (selectedCategory !== "all") {
        filteredActivities = filteredActivities.filter(activity =>
            activity.category === selectedCategory
        );
    }

    if (selectedParticipants !== "all") {
        filteredActivities = filteredActivities.filter(activity =>
            activity.participants.includes(selectedParticipants)
        );
    }

    displayActivities(filteredActivities);
}