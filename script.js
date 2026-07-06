let form = document.getElementById("studentForm");
let studentList = document.getElementById("studentList");
let search = document.getElementById("search");

let students = [];
let editId = null;
async function fetchStudents(){

    const response = await fetch("http://localhost:5000/students");

    students = await response.json();

    displayStudents();
}
fetchStudents();
form.addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let course = document.getElementById("course").value;
    let marks = document.getElementById("marks").value;
    let attendance = document.getElementById("attendance").value;
    let roll;

if(editId){

    const existingStudent = students.find(s => s._id === editId);

    roll = existingStudent.roll;

}
else{

    roll = "STU" + String(students.length + 1).padStart(3, "0");

}
if(name.trim() === ""){
    alert("Please enter student name");
    return;
}

if(email.trim() === ""){
    alert("Please enter email");
    return;
}

if(course.trim() === ""){
    alert("Please enter course");
    return;
}

if(marks < 0 || marks > 100){
    alert("Marks must be between 0 and 100");
    return;
}

if(attendance < 0 || attendance > 100){
    alert("Attendance must be between 0 and 100");
    return;
}

    let student = {
        name,
        roll,
        email,
        course,
        marks,
        attendance
    };

    if(editId){

    fetch(`http://localhost:5000/students/${editId}`,{
        method:"PUT",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(student)
    })
    .then(res=>res.json())
    .then(data=>{

        console.log(data);
        showToast("✏️ Student Updated Successfully");
        editId = null;

        fetchStudents();

        form.reset();
        document.getElementById("submitBtn").innerText = "Add Student";

    });

}
else{

    fetch("http://localhost:5000/students",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(student)
    })
    .then(res=>res.json())
    .then(data=>{

        console.log(data);
        showToast("✅ Student Added Successfully");

        fetchStudents();

        form.reset();
        document.getElementById("submitBtn").innerText = "Add Student";

    });

}
});

function displayStudents(){

    studentList.innerHTML = "";

    let marksArray = students.map(student => Number(student.marks));
    let highest = marksArray.length ? Math.max(...marksArray) : 0;

    students.forEach((student,index)=>{

        studentList.innerHTML += `
        <tr class="${student.attendance < 75 ? 'lowAttendance' : ''}">

            <td>
                ${student.name}
                ${Number(student.marks) === highest ? '<span class="topper"> 🏆 Topper</span>' : ''}
            </td>

            <td>${student.roll}</td>
            <td>${student.email}</td>
            <td>${student.course}</td>
            <td>${student.marks}</td>
            <td>${student.attendance}%</td>

            <td>
                <button class="edit" onclick="editStudent('${student._id}')">
                    Edit
                </button>

               <button class="delete" onclick="deleteStudent('${student._id}')">
                    Delete
                </button>
            </td>

        </tr>
        `;
    });

    document.getElementById("count").innerText = students.length;
    document.getElementById("totalStudents").innerText = students.length;

    let average = marksArray.length
        ? (marksArray.reduce((a,b)=>a+b,0) / marksArray.length).toFixed(1)
        : 0;

    document.getElementById("highestMarks").innerText = highest;
    document.getElementById("averageMarks").innerText = average;
}

async function deleteStudent(id){

    let confirmDelete = confirm("Are you sure you want to delete this student?");

    if(!confirmDelete) return;

    await fetch(`http://localhost:5000/students/${id}`,{
        method:"DELETE"
    });

    fetchStudents();
    showToast("🗑️ Student Deleted Successfully");
}
function editStudent(id){

    const student = students.find(s => s._id === id);

    editId = id;

    document.getElementById("name").value = student.name;
    document.getElementById("email").value = student.email;
    document.getElementById("course").value = student.course;
    document.getElementById("marks").value = student.marks;
    document.getElementById("attendance").value = student.attendance;
    document.getElementById("submitBtn").innerText = "Update Student";

}

search.addEventListener("keyup", function(){

    let value = search.value.toLowerCase();

    let rows = document.querySelectorAll("#studentList tr");

    rows.forEach(row=>{

        let text = row.innerText.toLowerCase();

        if(text.includes(value)){
            row.style.display = "";
        }
        else{
            row.style.display = "none";
        }

    });

});
document.getElementById("downloadBtn").addEventListener("click", function(){

    let csv = "Name,Student ID,Email,Course,Marks,Attendance\n";

    students.forEach(student => {

        csv += `${student.name},${student.roll},${student.email},${student.course},${student.marks},${student.attendance}%\n`;

    });

    let blob = new Blob([csv], { type: "text/csv" });

    let a = document.createElement("a");

    a.href = URL.createObjectURL(blob);

    a.download = "students_report.csv";

    a.click();

});
function showToast(message){

    let toast = document.getElementById("toast");

    toast.innerText = message;

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);

}