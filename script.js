let student = document.getElementById("studentName");
let rollNo=document.getElementById('rollNumber');
let email=document.getElementById('email');
let htmlMarks=document.getElementById('htmlMarks');
let cssMarks=document.getElementById('cssMarks');
let jsMarks=document.getElementById('jsMarks');
let databaseMarks=document.getElementById('databaseMarks');
let javaMarks=document.getElementById('javaMarks');
let form=document.getElementById('studentForm');
let studentTableBody = document.getElementById("studentTableBody");
let searchInput = document.getElementById("searchInput");
let gradeFilter = document.getElementById("gradeFilter");
let statusFilter = document.getElementById("statusFilter");
let totalStudents = document.getElementById("totalStudents");
let passedStudents = document.getElementById("passedStudents");
let failedStudents = document.getElementById("failedStudents");
let classAverage = document.getElementById("classAverage");
let emptyMessage = document.getElementById("emptyMessage");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (editRollNumber !== null) {
        updateStudent();
    } else {
        addform();
    }
});
let students = JSON.parse(localStorage.getItem("students")) || [];
let editRollNumber = null;
function addform(){
    let html = Number(htmlMarks.value);
    let css = Number(cssMarks.value);
    let js = Number(jsMarks.value);
    let database = Number(databaseMarks.value);
    let java = Number(javaMarks.value);

    // Total Marks
    let totalMarks = html + css + js + database + java;

    // Percentage
    let percentage = totalMarks / 500 * 100;

    // Grade Calculation
    let grade;

    if (percentage >= 90) {
        grade = "A+";
    }
    else if (percentage >= 80) {
        grade = "A";
    }
    else if (percentage >= 70) {
        grade = "B";
    }
    else if (percentage >= 60) {
        grade = "C";
    }
    else if (percentage >= 50) {
        grade = "D";
    }
    else {
        grade = "F";
    }

    // Pass / Fail Calculation
    let status;

    if (html < 50 || css < 50 || js < 50 || database < 50 || java < 50) {
        status = "Fail";
    }
    else {
        status = "Pass";
    }
    let existingStudent = students.find((studentData) => {
    return studentData.rollNumber === rollNo.value;
});
if (existingStudent) {
    alert("This Roll Number already exists!");
    return;
}
     let studentData = {
    name: student.value,
    rollNumber: rollNo.value,
    email: email.value,
    html: html,
    css: css,
    javascript: js,
    database: database,
    java: java,
    totalMarks: totalMarks,
    percentage: percentage,
    grade: grade,
    status: status
};
   students.push(studentData);
   localStorage.setItem("students", JSON.stringify(students));
   displayStudents();
   

    // Results
    console.log("Student:", student.value);
    console.log("Roll Number:", rollNo.value);
    console.log("Total Marks:", totalMarks);
    console.log("Percentage:", percentage.toFixed(2) + "%");
    console.log("Grade:", grade);
    console.log("Status:", status);
    form.reset();
}
displayStudents();
function displayStudents() {
    studentTableBody.innerHTML = "";

let searchValue = searchInput.value.toLowerCase();
let selectedGrade = gradeFilter.value;
let selectedStatus = statusFilter.value;

let filteredStudents = students.filter((studentData) => {

    let matchSearch =
        studentData.name.toLowerCase().includes(searchValue) ||
        studentData.rollNumber.toLowerCase().includes(searchValue);

    let matchGrade =
        selectedGrade === "" || studentData.grade === selectedGrade;

    let matchStatus =
        selectedStatus === "" || studentData.status === selectedStatus;

    return matchSearch && matchGrade && matchStatus;
});
if (filteredStudents.length === 0) {
    emptyMessage.style.display = "block";
} else {
    emptyMessage.style.display = "none";
}

filteredStudents.forEach((studentData) => {
        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${studentData.name}</td>
            <td>${studentData.rollNumber}</td>
            <td>${studentData.totalMarks}/500</td>
            <td>${studentData.percentage.toFixed(2)}%</td>
            <td>${studentData.grade}</td>
            <td>${studentData.status}</td>
            <td>
    <button class="action-btn view-btn"
        onclick="viewStudent('${studentData.rollNumber}')">
        View
    </button>

    <button class="action-btn edit-btn"
        onclick="editStudent('${studentData.rollNumber}')">
        Edit
    </button>

    <button class="action-btn delete-btn"
        onclick="deleteStudent('${studentData.rollNumber}')">
        Delete
    </button>
</td>
        `;

        studentTableBody.appendChild(row);
    });
    updateStatistics();
}
function deleteStudent(rollNumber) {
    let confirmDelete = confirm("Are you sure you want to delete this student?");

    if (confirmDelete) {
        students = students.filter((studentData) => {
            return studentData.rollNumber !== rollNumber;
        });

        localStorage.setItem("students", JSON.stringify(students));

        displayStudents();
    }
}
function viewStudent(rollNumber) {

    let studentData = students.find((studentData) => {
        return studentData.rollNumber === rollNumber;
    });

    if (studentData) {
        let studentDetails = document.getElementById("studentDetails");

        studentDetails.innerHTML = `
            <p><strong>Name:</strong> ${studentData.name}</p>
            <p><strong>Roll Number:</strong> ${studentData.rollNumber}</p>
            <p><strong>Email:</strong> ${studentData.email}</p>

            <h3>Subject Marks</h3>

            <p><strong>HTML:</strong> ${studentData.html}</p>
            <p><strong>CSS:</strong> ${studentData.css}</p>
            <p><strong>JavaScript:</strong> ${studentData.javascript}</p>
            <p><strong>Database:</strong> ${studentData.database}</p>
            <p><strong>Java:</strong> ${studentData.java}</p>

            <h3>Final Result</h3>

            <p><strong>Total Marks:</strong> ${studentData.totalMarks}/500</p>
            <p><strong>Percentage:</strong> ${studentData.percentage.toFixed(2)}%</p>
            <p><strong>Grade:</strong> ${studentData.grade}</p>
            <p><strong>Status:</strong> ${studentData.status}</p>
        `;

        document.getElementById("detailsModal").style.display = "flex";
    }
}
let closeModal = document.getElementById("closeModal");

closeModal.addEventListener("click", () => {
    document.getElementById("detailsModal").style.display = "none";
});
function editStudent(rollNumber) {

    let studentData = students.find((studentData) => {
        return studentData.rollNumber === rollNumber;
    });

    if (studentData) {

        student.value = studentData.name;
        rollNo.value = studentData.rollNumber;
        email.value = studentData.email;

        htmlMarks.value = studentData.html;
        cssMarks.value = studentData.css;
        jsMarks.value = studentData.javascript;
        databaseMarks.value = studentData.database;
        javaMarks.value = studentData.java;

        editRollNumber = rollNumber;

        document.getElementById("submitBtn").textContent = "Update Student";
    }
}
function updateStudent() {

    let studentData = students.find((studentData) => {
        return studentData.rollNumber === editRollNumber;
    });

    if (studentData) {

        studentData.name = student.value;
        studentData.email = email.value;

        studentData.html = Number(htmlMarks.value);
        studentData.css = Number(cssMarks.value);
        studentData.javascript = Number(jsMarks.value);
        studentData.database = Number(databaseMarks.value);
        studentData.java = Number(javaMarks.value);

        studentData.totalMarks =
            studentData.html +
            studentData.css +
            studentData.javascript +
            studentData.database +
            studentData.java;

        studentData.percentage = studentData.totalMarks / 500 * 100;

        let marks = [
            studentData.html,
            studentData.css,
            studentData.javascript,
            studentData.database,
            studentData.java
        ];

        studentData.status = marks.some(mark => mark < 50) ? "Fail" : "Pass";

        let percentage = studentData.percentage;

        if (percentage >= 90) studentData.grade = "A+";
        else if (percentage >= 80) studentData.grade = "A";
        else if (percentage >= 70) studentData.grade = "B";
        else if (percentage >= 60) studentData.grade = "C";
        else if (percentage >= 50) studentData.grade = "D";
        else studentData.grade = "F";

        localStorage.setItem("students", JSON.stringify(students));

        displayStudents();

        form.reset();

        editRollNumber = null;

        document.getElementById("submitBtn").textContent = "Add Student";

        alert("Student updated successfully!");
    }
}
searchInput.addEventListener("input", () => {
    displayStudents();
});
gradeFilter.addEventListener("change", () => {
    displayStudents();
});

statusFilter.addEventListener("change", () => {
    displayStudents();
});
function updateStatistics() {

    totalStudents.textContent = students.length;

    let passed = students.filter((studentData) => {
        return studentData.status === "Pass";
    });

    let failed = students.filter((studentData) => {
        return studentData.status === "Fail";
    });

    passedStudents.textContent = passed.length;
    failedStudents.textContent = failed.length;

    let totalPercentage = students.reduce((sum, studentData) => {
        return sum + studentData.percentage;
    }, 0);

    let average = students.length > 0
        ? totalPercentage / students.length
        : 0;

    classAverage.textContent = average.toFixed(2) + "%";
}