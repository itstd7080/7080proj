const firstName = document.getElementById("firstName");

const lastName = document.getElementById("lastName");

const fullName = document.getElementById("fullName");


// Auto Generate Full Name
function updateFullName() {

    fullName.value =
        firstName.value + " " + lastName.value;
}

firstName.addEventListener("input", updateFullName);

lastName.addEventListener("input", updateFullName);




// Students Array
let students = [];




// Add Student
function addStudent() {

    const studentID =
        document.getElementById("studentID").value;

    const first =
        document.getElementById("firstName").value;

    const last =
        document.getElementById("lastName").value;

    const birthDate =
        document.getElementById("birthDate").value;


    // Validation
    if (
        studentID === "" ||
        first === "" ||
        last === "" ||
        birthDate === ""
    ) {

        alert("Please fill all fields");

        return;
    }


    // Prevent Duplicate Student ID
    const exists = students.some(student =>
        student.StudentID === studentID
    );

    if (exists) {

        alert("Student ID already exists");

        return;
    }


    // Student Object
    const student = {

        StudentID: studentID,

        StudentFirstName: first,

        StudentLastName: last,

        StudentFullName: first + " " + last,

        StudentBirthDate: birthDate
    };


    // Add To Array
    students.push(student);


    // Save Data
    saveToLocalStorage();


    // Display Data
    displayStudents();


    // Clear Inputs
    clearInputs();
}




// Display Students
function displayStudents() {

    const tableBody =
        document.querySelector("#studentTable tbody");

    tableBody.innerHTML = "";


    students.forEach((student, index) => {

        tableBody.innerHTML += `
        
            <tr>

                <td>${student.StudentID}</td>

                <td>${student.StudentFirstName}</td>

                <td>${student.StudentLastName}</td>

                <td>${student.StudentFullName}</td>

                <td>${student.StudentBirthDate}</td>

                <td>

                    <button onclick="editStudent(${index})">
                        Edit
                    </button>

                    <button onclick="deleteStudent(${index})">
                        Delete
                    </button>

                </td>

            </tr>
        `;
    });
}




// Delete Student
function deleteStudent(index) {

    const confirmDelete =
        confirm("Are you sure you want to delete this student?");

    if (!confirmDelete) {

        return;
    }

    students.splice(index, 1);

    saveToLocalStorage();

    displayStudents();
}




// Edit Student
function editStudent(index) {

    document.getElementById("studentID").value =
        students[index].StudentID;

    document.getElementById("firstName").value =
        students[index].StudentFirstName;

    document.getElementById("lastName").value =
        students[index].StudentLastName;

    document.getElementById("fullName").value =
        students[index].StudentFullName;

    document.getElementById("birthDate").value =
        students[index].StudentBirthDate;


    // Remove Old Record
    students.splice(index, 1);

    saveToLocalStorage();

    displayStudents();
}




// Clear Inputs
function clearInputs() {

    document.getElementById("studentID").value = "";

    document.getElementById("firstName").value = "";

    document.getElementById("lastName").value = "";

    document.getElementById("fullName").value = "";

    document.getElementById("birthDate").value = "";
}




// Save To Local Storage
function saveToLocalStorage() {

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}




// Load From Local Storage
function loadFromLocalStorage() {

    const data =
        localStorage.getItem("students");

    if (data) {

        students = JSON.parse(data);

        displayStudents();
    }
}




// Search Students
function searchStudents() {

    const searchID =
        document.getElementById("searchID")
        .value.toLowerCase();

    const searchFirst =
        document.getElementById("searchFirst")
        .value.toLowerCase();

    const searchLast =
        document.getElementById("searchLast")
        .value.toLowerCase();

    const searchFull =
        document.getElementById("searchFull")
        .value.toLowerCase();

    const searchBirth =
        document.getElementById("searchBirth")
        .value.toLowerCase();


    const tableBody =
        document.querySelector("#studentTable tbody");

    tableBody.innerHTML = "";


    students.forEach((student, index) => {

        if (

            student.StudentID
                .toLowerCase()
                .includes(searchID)

            &&

            student.StudentFirstName
                .toLowerCase()
                .includes(searchFirst)

            &&

            student.StudentLastName
                .toLowerCase()
                .includes(searchLast)

            &&

            student.StudentFullName
                .toLowerCase()
                .includes(searchFull)

            &&

            student.StudentBirthDate
                .toLowerCase()
                .includes(searchBirth)

        ) {

            tableBody.innerHTML += `
            
                <tr>

                    <td>${student.StudentID}</td>

                    <td>${student.StudentFirstName}</td>

                    <td>${student.StudentLastName}</td>

                    <td>${student.StudentFullName}</td>

                    <td>${student.StudentBirthDate}</td>

                    <td>

                        <button onclick="editStudent(${index})">
                            Edit
                        </button>

                        <button onclick="deleteStudent(${index})">
                            Delete
                        </button>

                    </td>

                </tr>
            `;
        }
    });
}




// Export JSON
function exportJSON() {

    const data =
        JSON.stringify(students, null, 2);

    const blob =
        new Blob([data], { type: "application/json" });

    const url =
        URL.createObjectURL(blob);

    const a =
        document.createElement("a");

    a.href = url;

    a.download = "students.json";

    a.click();
}




// Export CSV
function exportCSV() {

    let csv =
        "StudentID,StudentFirstName,StudentLastName,StudentFullName,StudentBirthDate\n";

    students.forEach(student => {

        csv +=
            `${student.StudentID},
${student.StudentFirstName},
${student.StudentLastName},
${student.StudentFullName},
${student.StudentBirthDate}\n`;
    });


    const blob =
        new Blob([csv], { type: "text/csv" });

    const url =
        URL.createObjectURL(blob);

    const a =
        document.createElement("a");

    a.href = url;

    a.download = "students.csv";

    a.click();
}




// Import JSON
function importJSON() {

    const file =
        document.getElementById("importJSON")
        .files[0];

    if (!file) {

        alert("Please select JSON file");

        return;
    }

    const reader =
        new FileReader();

    reader.onload = function(event) {

        students =
            JSON.parse(event.target.result);

        saveToLocalStorage();

        displayStudents();
    };

    reader.readAsText(file);
}




// Import CSV
function importCSV() {

    const file =
        document.getElementById("importCSV")
        .files[0];

    if (!file) {

        alert("Please select CSV file");

        return;
    }

    const reader =
        new FileReader();

    reader.onload = function(event) {

        const lines =
            event.target.result.split("\n");

        students = [];

        for (let i = 1; i < lines.length; i++) {

            const data =
                lines[i].split(",");

            if (data.length >= 5) {

                students.push({

                    StudentID: data[0].trim(),

                    StudentFirstName: data[1].trim(),

                    StudentLastName: data[2].trim(),

                    StudentFullName: data[3].trim(),

                    StudentBirthDate: data[4].trim()
                });
            }
        }

        saveToLocalStorage();

        displayStudents();
    };

    reader.readAsText(file);
}




// Load Data When Page Opens
loadFromLocalStorage();
