let activities = [];

async function loadActivities() {
    try {
        const response = await fetch("data/activities.json");

        if (!response.ok) {
            throw new Error("Could not load activities.");
        }

        activities = await response.json();

        console.log(activities);

    } catch (error) {
        console.error("Error:", error);
    }
}

loadActivities();

//Experience section

const experienceButtons = document.querySelectorAll(".experience-option");
const experienceResults = document.querySelector("#experience-results");

const experienceHeading = document.querySelector("#experience-heading");

experienceButtons.forEach(button => {
    button.addEventListener("click", () => {

        const selectedParticipants = button.dataset.participants;

        experienceButtons.forEach(option => {

            option.classList.remove("selected");
        });

        button.classList.add("selected");

        const filteredActivities = activities.filter(activity =>
            activity.participants.includes(selectedParticipants)
        );

        if (selectedParticipants === "solo") {

            experienceHeading.textContent = "Activities to enjoy on your own";
        } else if (selectedParticipants === "couple") {

            experienceHeading.textContent = "Experiences for two";
        } else {
    
            experienceHeading.textContent = "Adventures to share with friends";
        }

        


        experienceResults.innerHTML = filteredActivities.map(activity => `

            <article class="activity-card">
    
            <h3>${activity.name}</h3>
    
            <p>${activity.description}</p>

            </article>
            `).join("");

        console.log(filteredActivities);

    });
});


const randomQuestButton = document.querySelector("#random-quest-btn");
const randomQuestResult = document.querySelector("#random-quest-result");

randomQuestButton.addEventListener("click", () => {

    const randomIndex = Math.floor(Math.random() * activities.length);

    const randomActivity = activities[randomIndex];

    randomQuestResult.innerHTML = `
        <h3>${randomActivity.name}</h3>
        <p>${randomActivity.description}</p>
    `;

});