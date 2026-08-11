console.log("Hello World!");
function getValue(id) {
    const value = document.getElementById(id).innerText;

    return value;
}

// total job counter in the header 
const jobs = document.getElementById("job-detail-section")
const totalJobWill = document.getElementById("total-job")
totalJobWill.innerText = jobs.children.length;

// total interview  counter in the header 
const interJobs = document.getElementById("interview-section")
const totalInterview = document.getElementById("interview-count")

totalInterview.innerText = interJobs.children.length;
console.log(totalInterview)


// total rejected counter in the header 

const rejectJobs = document.getElementById("rejected-section")
const totalreject = document.getElementById("rejected-count");

totalreject.innerText = rejectJobs.children.length;
console.log(totalreject)

// All section control (all,interview and rejected)
function goTo(id) {
    allSection = document.getElementById("job-detail-section").classList.add("hidden");
    interviewSection = document.getElementById("interview-section").classList.add("hidden");
    rejectedSection = document.getElementById("rejected-section").classList.add("hidden");

    // ShowOnly selected
    const showOnly = document.getElementById(id)
    console.log(showOnly);
    showOnly.classList.remove("hidden")
}

// btn to send data to sections
interviewSectionB = document.getElementById("interview-section");
rejectedSectionB = document.getElementById("rejected-section")
document.querySelectorAll(".inter-btn").forEach(button => {
    button.addEventListener("click", function () {
        const card = this.closest(".card");
        interviewSectionB.appendChild(card.cloneNode(true));
    });
});

const section = document.getElementById("section-div");
const div1 = document.getElementById("info-div");
const div2 = document.getElementById("bin-div");

console.log("Section-div:", section.getBoundingClientRect());
console.log("Div", div1.getBoundingClientRect());
console.log("bin-Div", div2.getBoundingClientRect());