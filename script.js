let applications = JSON.parse(localStorage.getItem("applications")) || [];

const form = document.getElementById("applicationForm");
const list = document.getElementById("applicationList");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const application = {
        company: document.getElementById("company").value,
        role: document.getElementById("role").value,
        stage: document.getElementById("stage").value,
        result: document.getElementById("result").value,
        date: document.getElementById("date").value
    };

    applications.push(application);
    saveData();
    renderApplications();
    form.reset();
});

function saveData() {
    localStorage.setItem("applications", JSON.stringify(applications));
}

function deleteApplication(index) {
    applications.splice(index, 1);
    saveData();
    renderApplications();
}

function renderApplications() {
    list.innerHTML = "";

    applications.forEach((app, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${app.company}</td>
            <td>${app.role}</td>
            <td>${app.stage}</td>
            <td>${app.result}</td>
            <td>${app.date}</td>
            <td><button onclick="deleteApplication(${index})">Delete</button></td>
        `;

        list.appendChild(row);
    });

    updateSummary();
}

function updateSummary() {
    document.getElementById("total").textContent = applications.length;

    document.getElementById("interviews").textContent =
        applications.filter(app => app.stage === "Interview").length;

    document.getElementById("offers").textContent =
        applications.filter(app => app.stage === "Offer").length;

    document.getElementById("rejections").textContent =
        applications.filter(app => app.result === "Rejected").length;
}

renderApplications();
