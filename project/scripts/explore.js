let activities = [];
let selectedCategory = "all";
let selectedParticipants = "all";

const activitiesContainer = document.querySelector("#activities-container");
const categoryButtons = document.querySelectorAll(".category-filter");
const participantButtons = document.querySelectorAll(".participant-filter");




async function LoadActivities() {

    try{
        const response = await fetch("data/activities.json");

        if (!response.ok) {
            console.error("Error: could not load activities"); return;
        }

        activities = await response.json();

        displayActivities(activities);

    } catch (error) {
        console.error("Error loading activities:", error)
    }
     
}

LoadActivities();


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

        filterActivities();

    });
});


participantButtons.forEach(button => {
    button.addEventListener("click", () =>{

        selectedParticipants = button.dataset.participants;

        participantButtons.forEach(option => {
            option.classList.remove("active");
        });

        button.classList.add("active");

        filterActivities();
    });
});

function filterActivities() {
    const filtered = activities.filter (a =>
    (selectedCategory === "all" || a.category === selectedCategory) &&
    (selectedParticipants === "all" || a.participants.includes(selectedParticipants))
    );
    displayActivities(filtered);
}

