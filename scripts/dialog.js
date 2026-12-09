import { courses } from "./courses.js";

const courseContainer = document.querySelector("#course-container");
const dialogClose = document.querySelector('#closeButton')
const courseInfo = document.querySelector('#course-details');

courseContainer.addEventListener("click", (event) => {
    const selectedCard = event.target.closest(".card");


    if (selectedCard) {
        const selectedCourse = courses.find(course => 
            selectedCard.textContent.includes(`${course.subject} ${course.number}`)
        );

        if (selectedCourse) {
            courseInfo.querySelector("h2").textContent = 
            `${selectedCourse.subject} ${selectedCourse.number} - ${selectedCourse.title}`;

            document.querySelector("#credit-total").textContent = selectedCourse.credits;

            document.querySelector("#dialog-description").textContent = selectedCourse.description;

            document.querySelector("#dialog-technology").textContent = `Technologies: ${selectedCourse.technology.join(", ")}`;


            courseInfo.showModal();
        }
    }

});

dialogClose.addEventListener("click", () => courseInfo.close());








