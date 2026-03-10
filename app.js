const form = document.getElementById("courseForm");
const list = document.getElementById("list");

let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = null;

let subjectChartInstance = null;
let timeChartInstance = null;
let dayChartInstance = null;
let genderChartInstance = null;

renderStudents();
updateCharts();

function handleSubmit() {

    const name = document.getElementById("name").value;
    const gender = document.getElementById("gender").value;
    const birth = document.getElementById("birth").value;
    const subject = document.getElementById("subject").value;
    const time = document.getElementById("time").value;
    const days = document.getElementById("days").value;
    const phone = document.getElementById("phone").value;

    const student = {
        name: name,
        gender: gender,
        birth: birth,
        subject: subject,
        time: time,
        days: days,
        phone: phone
    };

    if (editIndex === null) {
        students.push(student);
    } else {
        students[editIndex] = student;
        editIndex = null;
        document.getElementById("submitBtn").textContent = "Qo'shish";
    }

    localStorage.setItem("students", JSON.stringify(students));
    renderStudents();
    updateCharts();
    form.reset();
}

function renderStudents() {
    list.innerHTML = "";

    for (let i = 0; i < students.length; i++) {

        const card = document.createElement("div");
        card.className = "card";

        const info = document.createElement("div");
        info.className = "card-info";

        info.innerHTML =
            "<strong>" + students[i].name + "</strong><br>" +
            students[i].gender + " / " +
            students[i].birth + " / " +
            students[i].subject + " / " +
            students[i].time + " / " +
            students[i].days + " / " +
            students[i].phone;

        const buttons = document.createElement("div");
        buttons.className = "card-buttons";

        const editBtn = document.createElement("button");
        editBtn.textContent = "Tahrirlash";
        editBtn.className = "edit-btn";

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "O'chirish";
        deleteBtn.className = "delete-btn";

        // Faqat onclick ishlatish
        editBtn.setAttribute("onclick", "editStudent(" + i + ")");
        deleteBtn.setAttribute("onclick", "deleteStudent(" + i + ")");

        buttons.appendChild(editBtn);
        buttons.appendChild(deleteBtn);

        card.appendChild(info);
        card.appendChild(buttons);

        list.appendChild(card);
    }
}

function editStudent(i) {
    const student = students[i];

    document.getElementById("name").value = student.name;
    document.getElementById("gender").value = student.gender;
    document.getElementById("birth").value = student.birth;
    document.getElementById("subject").value = student.subject;
    document.getElementById("time").value = student.time;
    document.getElementById("days").value = student.days;
    document.getElementById("phone").value = student.phone;

    editIndex = i;
    document.getElementById("submitBtn").textContent = "Saqlash";
}

function deleteStudent(i) {
    students.splice(i, 1);
    localStorage.setItem("students", JSON.stringify(students));
    renderStudents();
    updateCharts();
}

function updateCharts() {
    const subjectsCount = {};
    const timeCount = {};
    const dayCount = {};
    const genderCount = {};

    for (let i = 0; i < students.length; i++) {
        const s = students[i];

        subjectsCount[s.subject] = (subjectsCount[s.subject] || 0) + 1;
        timeCount[s.time] = (timeCount[s.time] || 0) + 1;
        dayCount[s.days] = (dayCount[s.days] || 0) + 1;
        genderCount[s.gender] = (genderCount[s.gender] || 0) + 1;
    }

    const subjectCtx = document.getElementById("subjectChart");
    const timeCtx = document.getElementById("timeChart");
    const dayCtx = document.getElementById("dayChart");
    const genderCtx = document.getElementById("genderChart");

    if (typeof Chart === "undefined") return;

    // eski chartlarni o‘chirish
    subjectChartInstance?.destroy();
    timeChartInstance?.destroy();
    dayChartInstance?.destroy();
    genderChartInstance?.destroy();

    // 📊 FAN BO‘YICHA
    subjectChartInstance = new Chart(subjectCtx, {
        type: "bar",
        data: {
            labels: Object.keys(subjectsCount),
            datasets: [{
                label: "O‘quvchilar soni",
                data: Object.values(subjectsCount),
                backgroundColor: ["#42a5f5", "#ab47bc", "#ffca28"],
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true, ticks: { precision: 0 } } }
        }
    });

    // ⏰ VAQT BO‘YICHA
    timeChartInstance = new Chart(timeCtx, {
        type: "doughnut",
        data: {
            labels: Object.keys(timeCount),
            datasets: [{
                data: Object.values(timeCount),
                backgroundColor: ["#26a69a", "#ef5350"]
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { position: "bottom" } },
            cutout: "60%"
        }
    });

    // 📅 KUN BO‘YICHA
    dayChartInstance = new Chart(dayCtx, {
        type: "pie",
        data: {
            labels: Object.keys(dayCount),
            datasets: [{
                data: Object.values(dayCount),
                backgroundColor: ["#5c6bc0", "#ff7043"]
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { position: "bottom" } }
        }
    });

    // 👤 JINS BO‘YICHA
    genderChartInstance = new Chart(genderCtx, {
        type: "polarArea",
        data: {
            labels: Object.keys(genderCount),
            datasets: [{
                data: Object.values(genderCount),
                backgroundColor: ["#29b6f6", "#ec407a"]
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { position: "bottom" } }
        }
    });
}