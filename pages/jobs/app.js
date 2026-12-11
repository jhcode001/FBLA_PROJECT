// Array containing the available jobs
const jobs = [
    { name: "Pet Store Assistant", pay: 15, hours: 20 },
    { name: "Grocery Clerk", pay: 14, hours: 25 },
    { name: "Dog Walker", pay: 18, hours: 15 },
    { name: "Barista", pay: 16, hours: 20 },
    { name: "Cashier", pay: 14, hours: 25 },
    { name: "Delivery Driver", pay: 19, hours: 20 },
    { name: "Receptionist", pay: 17, hours: 25 },
    { name: "Office Assistant", pay: 18, hours: 30 },
    { name: "Veterinary Assistant", pay: 20, hours: 25 },
    { name: "Pet Groomer", pay: 21, hours: 30 }
];

// Get HTML elements
const findJobButton = document.getElementById("find-job");

const jobSelection = document.getElementById("job-selection");
const jobDetails = document.getElementById("job-details");

const randomJobName = document.getElementById("random-job-name");

const selectedJobName = document.getElementById("selected-job-name");
const selectedJobPay = document.getElementById("selected-job-pay");
const selectedJobHours = document.getElementById("selected-job-hours");

// Store the selected job
let currentJob = null;


// Randomly select a job when button is clicked
findJobButton.addEventListener("click", function () {

    // Generate a random number between 0 and 9
    const randomIndex = Math.floor(Math.random() * jobs.length);

    // Select a job from the array
    currentJob = jobs[randomIndex];

    // Update the job information
    randomJobName.textContent = currentJob.name;

    selectedJobName.textContent = currentJob.name;
    selectedJobPay.textContent = "$" + currentJob.pay + "/hr";
    selectedJobHours.textContent = currentJob.hours + " hours per week";

    // Switch to the job details screen
    jobSelection.classList.add("hidden");
    jobDetails.classList.remove("hidden");

});


// Quit job and return to selection
document.getElementById("quit-job").addEventListener("click", function () {

    currentJob = null;

    randomJobName.textContent = "No job selected";

    jobDetails.classList.add("hidden");
    jobSelection.classList.remove("hidden");

});
