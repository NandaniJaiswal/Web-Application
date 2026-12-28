// get the elements from the page
const form = document.getElementById("marks-form");
const nameInput = document.getElementById("name-input");
const marksInput = document.getElementById("marks-input");
const message = document.getElementById("message");
const resultList = document.getElementById("result-list");
const summary = document.getElementById("summary");

// counters for the summary
let students = 0;
let passed = 0;

form.addEventListener("submit", function (event) {

    // stop the page from reloading
    event.preventDefault();

    const name = nameInput.value.trim();
    const marksText = marksInput.value.trim();
    const marks = Number(marksText);

    //checks the form, showing only the first problem
    if (name === "") {
        message.textContent = "Please enter the student name.";
        return;
    }

    // empty text is checked first because Number("") gives 0
    if (marksText === "" || isNaN(marks) || marks < 0 || marks > 100) {
        message.textContent = "Marks must be a number from 0 to 100.";
        return;
    }

    // adds the result to the list
    const item = document.createElement("li");

    if (marks >= 40) {
        item.textContent = name + ": " + marks + " (Pass)";
        item.className = "pass";
        passed = passed + 1;
    } else {
        item.textContent = name + ": " + marks + " (Fail)";
        item.className = "fail";
    }

    resultList.appendChild(item);

    // clear the error message and empty the form
    message.textContent = "";
    form.reset();

    // updates the summary
    students = students + 1;
    summary.textContent = "Students: " + students + " | Passed: " + passed;
});
