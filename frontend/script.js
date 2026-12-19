// Backend address
const API = "https://student-hub-qnls.onrender.com";

// FUNCTION 1: ADD STUDENT
async function addStudent() {

    // Get values from HTML
    const name = document.getElementById("name").value.trim();

    const department =
        document.getElementById("department").value;

    const roll =
        document.getElementById("roll").value.trim();

    const message =
        document.getElementById("addMessage");

    // Check empty fields
    if (name === "" || department === "" || roll === "") {
        message.innerText = "Please fill all fields!";
        return;
    }

    try {

        // Send data to backend
        const response = await fetch(API + "/students", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: name,
                department: department,
                roll_no: roll
            })

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || "Unable to add student");
        }

        message.innerText = data.message;

        // Clear input fields
        document.getElementById("name").value = "";
        document.getElementById("department").value = "";
        document.getElementById("roll").value = "";

    }

    catch (error) {
        message.innerText = error.message;
    }
}


// FUNCTION 2: SEARCH STUDENT
async function searchStudent() {

    const roll =
        document.getElementById("searchRoll").value.trim();

    const result =
        document.getElementById("result");

    // Check empty roll number
    if (roll === "") {
        result.innerText = "Please enter roll number!";
        return;
    }

    try {

        // Request student information
        const response = await fetch(
            API + "/students/" + encodeURIComponent(roll)
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || "Student not found!");
        }

        // Display student information
        result.innerHTML = `
            <h3>Student Found ✨</h3>

            <p>Name: ${escapeHTML(data.name)}</p>

            <p>Department: ${escapeHTML(data.department)}</p>

            <p>Roll Number: ${escapeHTML(data.roll_no)}</p>
        `;

    }

    catch (error) {
        result.innerText = error.message;
    }
}

// Safely display text received from backend
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}
