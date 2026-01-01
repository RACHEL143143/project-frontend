
function login() {
    const u = document.getElementById("username").value;
    const p = document.getElementById("password").value;
    if (u === "admin" && p === "admin") {
        document.getElementById("loginWindow").classList.add("hidden");
        document.getElementById("dashboardWindow").classList.remove("hidden");
    } else {
        alert("Invalid Login (admin/admin)");
    }
}
function logout() {
    location.reload();
}
function openStudent() {
    document.getElementById("dashboardWindow").classList.add("hidden");
    document.getElementById("studentWindow").classList.remove("hidden");
    loadStudents();
}
function backDashboard() {
    document.getElementById("studentWindow").classList.add("hidden");
    document.getElementById("dashboardWindow").classList.remove("hidden");
}
let students = JSON.parse(localStorage.getItem("students")) || [];
function addStudent() {
    const name = document.getElementById("name").value;
    const roll = document.getElementById("roll").value;
    const course = document.getElementById("course").value;
    if (!name || !roll || !course){
        alert("Fill all fields");
        return;
    }
    students.push({ roll, name, course });
    localStorage.setItem("students", JSON.stringify(students));
    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("course").value = "";
    loadStudents();
}
function loadStudents() {
    const table = document.getElementById("studentTable");
    table.innerHTML = "";
    students.forEach((s, i) => {
        table.innerHTML += `
        <tr>
            <td>${s.roll}</td>
            <td>${s.name}</td>
            <td>${s.course}</td>
            <td><button onclick="deleteStudent(${i})">Delete</button></td>
        </tr>`;
    });
}
function deleteStudent(i) {
    students.splice(i, 1);
    localStorage.setItem("students", JSON.stringify(students));
    loadStudents();
}