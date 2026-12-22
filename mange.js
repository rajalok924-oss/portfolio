/* ==========================================
   STUDENT MANAGEMENT SYSTEM
   Developed by Alok Kumar
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // 1. LOCAL STORAGE
    // ======================================

    const STORAGE_KEY = "alok-student-management-v1";
    const THEME_KEY = "alok-student-theme";

    function loadStudents() {
        try {
            const saved = JSON.parse(
                localStorage.getItem(STORAGE_KEY) || "[]"
            );

            return Array.isArray(saved) ? saved : [];
        } catch (error) {
            console.error("Error loading students:", error);
            return [];
        }
    }

    let students = loadStudents();
    let editingId = null;

    // ======================================
    // 2. DOM ELEMENTS
    // ======================================

    const studentTable = document.getElementById("studentTable");
    const attendanceTable = document.getElementById("attendanceTable");
    const marksTable = document.getElementById("marksTable");

    const studentDialog = document.getElementById("studentDialog");
    const studentForm = document.getElementById("studentForm");

    const addStudentBtn = document.getElementById("addStudentBtn");
    const closeModal = document.getElementById("closeModal");

    const searchInput = document.getElementById("searchInput");
    const branchFilter = document.getElementById("branchFilter");

    const exportBtn = document.getElementById("exportBtn");
    const themeToggle = document.getElementById("themeToggle");

    const formError = document.getElementById("formError");

    const subjects = ["DSA", "OOPS", "DBMS"];

    // ======================================
    // 3. SAVE STUDENTS
    // ======================================

    function saveStudents() {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(students)
            );

            return true;
        } catch (error) {
            alert("Unable to save data in browser storage.");
            console.error(error);
            return false;
        }
    }

    // ======================================
    // 4. HELPER FUNCTIONS
    // ======================================

    function addCell(row, value) {
        const td = document.createElement("td");
        td.textContent = String(value ?? "");
        row.appendChild(td);
        return td;
    }

    function showEmpty(tbody, message, colspan) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = colspan;
        cell.className = "empty-row";
        cell.textContent = message;

        row.appendChild(cell);
        tbody.appendChild(row);
    }

    function getToday() {
        const date = new Date();

        const year = date.getFullYear();

        const month = String(
            date.getMonth() + 1
        ).padStart(2, "0");

        const day = String(
            date.getDate()
        ).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    function generateId() {
        if (crypto.randomUUID) {
            return crypto.randomUUID();
        }

        return Date.now().toString() +
            Math.random().toString(36).slice(2);
    }

    // ======================================
    // 5. DASHBOARD STATISTICS
    // ======================================

    function renderDashboard() {
        const today = getToday();

        const totalStudents = students.length;

        const presentStudents = students.filter(
            student =>
                student.attendance?.[today] === "Present"
        ).length;

        const absentStudents = students.filter(
            student =>
                student.attendance?.[today] === "Absent"
        ).length;

        const totalBranches = new Set(
            students.map(student => student.branch)
        ).size;

        document.getElementById("totalStudents").textContent =
            totalStudents;

        document.getElementById("presentStudents").textContent =
            presentStudents;

        document.getElementById("absentStudents").textContent =
            absentStudents;

        document.getElementById("totalBranches").textContent =
            totalBranches;
    }

    // ======================================
    // 6. DISPLAY STUDENTS
    // ======================================

    function renderStudents() {
        studentTable.replaceChildren();

        const search = searchInput.value.trim().toLowerCase();
        const selectedBranch = branchFilter.value;

        const filteredStudents = students.filter(student => {

            const matchesSearch =
                student.name.toLowerCase().includes(search) ||
                student.roll.toLowerCase().includes(search);

            const matchesBranch =
                selectedBranch === "" ||
                student.branch === selectedBranch;

            return matchesSearch && matchesBranch;
        });

        document.getElementById("studentCount").textContent =
            `Showing ${filteredStudents.length} of ${students.length} students`;

        if (filteredStudents.length === 0) {
            showEmpty(
                studentTable,
                "No students found.",
                6
            );

            return;
        }

        filteredStudents.forEach(student => {

            const row = document.createElement("tr");

            addCell(row, student.roll);
            addCell(row, student.name);
            addCell(row, student.branch);
            addCell(row, student.semester);
            addCell(row, student.email);

            const actionCell = document.createElement("td");

            // Edit Button

            const editBtn = document.createElement("button");

            editBtn.type = "button";
            editBtn.textContent = "✏️ Edit";
            editBtn.className = "action-btn edit-btn";

            editBtn.addEventListener("click", () => {
                editStudent(student.id);
            });

            // Delete Button

            const deleteBtn = document.createElement("button");

            deleteBtn.type = "button";
            deleteBtn.textContent = "🗑 Delete";
            deleteBtn.className = "action-btn delete-btn";

            deleteBtn.addEventListener("click", () => {
                deleteStudent(student.id);
            });

            actionCell.append(editBtn, deleteBtn);

            row.appendChild(actionCell);
            studentTable.appendChild(row);
        });
    }

    // ======================================
    // 7. ADD STUDENT MODAL
    // ======================================

    addStudentBtn.addEventListener("click", () => {

        editingId = null;

        studentForm.reset();
        formError.textContent = "";

        document.getElementById("modalTitle").textContent =
            "Add New Student";

        studentDialog.showModal();
    });

    closeModal.addEventListener("click", () => {
        studentDialog.close();
    });

    studentDialog.addEventListener("close", () => {
        editingId = null;
    });

    // ======================================
    // 8. EDIT STUDENT
    // ======================================

    function editStudent(id) {
        const student = students.find(s => s.id === id);

        if (!student) return;

        editingId = id;

        document.getElementById("modalTitle").textContent =
            "Edit Student";

        document.getElementById("roll").value =
            student.roll;

        document.getElementById("studentName").value =
            student.name;

        document.getElementById("branch").value =
            student.branch;

        document.getElementById("semester").value =
            student.semester;

        document.getElementById("studentEmail").value =
            student.email;

        formError.textContent = "";

        studentDialog.showModal();
    }

    // ======================================
    // 9. SAVE ADD / EDIT STUDENT
    // ======================================

    studentForm.addEventListener("submit", event => {

        event.preventDefault();

        const roll = document.getElementById("roll")
            .value.trim();

        const name = document.getElementById("studentName")
            .value.trim();

        const branch = document.getElementById("branch").value;

        const semester = document.getElementById("semester").value;

        const email = document.getElementById("studentEmail")
            .value.trim();

        formError.textContent = "";

        // Validation

        if (!roll || !name || !branch || !semester || !email) {
            formError.textContent = "All fields are required.";
            return;
        }

        const duplicate = students.some(student =>
            student.roll.toLowerCase() === roll.toLowerCase() &&
            student.id !== editingId
        );

        if (duplicate) {
            formError.textContent =
                "This roll number already exists.";
            return;
        }

        const previousStudents = students;

        if (editingId !== null) {

            students = students.map(student =>
                student.id === editingId
                    ? {
                        ...student,
                        roll,
                        name,
                        branch,
                        semester,
                        email
                    }
                    : student
            );

        } else {

            const newStudent = {
                id: generateId(),
                roll,
                name,
                branch,
                semester,
                email,
                attendance: {},
                marks: {}
            };

            students = [...students, newStudent];
        }

        if (!saveStudents()) {
            students = previousStudents;
            return;
        }

        studentDialog.close();
        studentForm.reset();

        renderAll();
    });

    // ======================================
    // 10. DELETE STUDENT
    // ======================================

    function deleteStudent(id) {

        const student = students.find(s => s.id === id);

        if (!student) return;

        const confirmed = confirm(
            `Are you sure you want to delete ${student.name}?`
        );

        if (!confirmed) return;

        const previousStudents = students;

        students = students.filter(
            student => student.id !== id
        );

        if (!saveStudents()) {
            students = previousStudents;
            return;
        }

        renderAll();
    }

    // ======================================
    // 11. SEARCH AND FILTER
    // ======================================

    searchInput.addEventListener("input", renderStudents);

    branchFilter.addEventListener("change", renderStudents);

    // ======================================
    // 12. ATTENDANCE MANAGEMENT
    // ======================================

    function renderAttendance() {

        attendanceTable.replaceChildren();

        if (students.length === 0) {
            showEmpty(
                attendanceTable,
                "Add students to manage attendance.",
                3
            );

            return;
        }

        const today = getToday();

        students.forEach(student => {

            const row = document.createElement("tr");

            addCell(row, student.roll);
            addCell(row, student.name);

            const cell = document.createElement("td");

            const select = document.createElement("select");

            select.className = "attendance-select";

            const options = [
                ["", "Not Marked"],
                ["Present", "Present"],
                ["Absent", "Absent"]
            ];

            options.forEach(([value, label]) => {

                const option = document.createElement("option");

                option.value = value;
                option.textContent = label;

                select.appendChild(option);
            });

            select.value = student.attendance?.[today] || "";

            updateAttendanceColor(select);

            select.addEventListener("change", () => {

                const previousAttendance = {
                    ...(student.attendance || {})
                };

                const updatedAttendance = {
                    ...previousAttendance
                };

                if (select.value) {
                    updatedAttendance[today] = select.value;
                } else {
                    delete updatedAttendance[today];
                }

                student.attendance = updatedAttendance;

                if (!saveStudents()) {
                    student.attendance = previousAttendance;
                }

                renderDashboard();
                renderAttendance();
            });

            cell.appendChild(select);
            row.appendChild(cell);

            attendanceTable.appendChild(row);
        });
    }

    function updateAttendanceColor(select) {

        select.classList.remove("present", "absent");

        if (select.value === "Present") {
            select.classList.add("present");
        }

        if (select.value === "Absent") {
            select.classList.add("absent");
        }
    }

    // ======================================
    // 13. MARKS MANAGEMENT
    // ======================================

    function calculatePercentage(marks) {

        const values = subjects.map(
            subject => marks?.[subject]
        );

        if (values.some(value =>
            value === undefined ||
            value === null ||
            value === ""
        )) {
            return "Not Set";
        }

        const total = values.reduce(
            (sum, value) => sum + Number(value),
            0
        );

        return `${(total / subjects.length).toFixed(2)}%`;
    }

    function renderMarks() {

        marksTable.replaceChildren();

        if (students.length === 0) {
            showEmpty(
                marksTable,
                "Add students to manage marks.",
                6
            );

            return;
        }

        students.forEach(student => {

            const row = document.createElement("tr");

            addCell(row, student.name);

            const markInputs = {};

            subjects.forEach(subject => {

                const cell = document.createElement("td");

                const input = document.createElement("input");

                input.type = "number";
                input.min = "0";
                input.max = "100";
                input.step = "1";

                input.className = "mark-input";

                input.value = student.marks?.[subject] ?? "";

                input.setAttribute(
                    "aria-label",
                    `${subject} marks for ${student.name}`
                );

                markInputs[subject] = input;

                cell.appendChild(input);
                row.appendChild(cell);
            });

            const percentageCell = addCell(
                row,
                calculatePercentage(student.marks)
            );

            percentageCell.className = "percentage";

            const actionCell = document.createElement("td");

            const saveBtn = document.createElement("button");

            saveBtn.type = "button";
            saveBtn.textContent = "💾 Save";
            saveBtn.className = "action-btn edit-btn";

            saveBtn.addEventListener("click", () => {

                const marks = {};

                for (const subject of subjects) {

                    const value = markInputs[subject].value.trim();

                    if (value === "") {
                        alert("Please enter marks for all subjects.");
                        return;
                    }

                    const number = Number(value);

                    if (
                        !Number.isInteger(number) ||
                        number < 0 ||
                        number > 100
                    ) {
                        alert("Marks must be between 0 and 100.");
                        return;
                    }

                    marks[subject] = number;
                }

                const oldMarks = student.marks;

                student.marks = marks;

                if (!saveStudents()) {
                    student.marks = oldMarks;
                    return;
                }

                renderMarks();

                alert("Marks saved successfully!");
            });

            actionCell.appendChild(saveBtn);
            row.appendChild(actionCell);

            marksTable.appendChild(row);
        });
    }

    // ======================================
    // 14. EXPORT STUDENTS AS CSV
    // ======================================

    function csvValue(value) {

        let text = String(value ?? "");

        // Prevent spreadsheet formula injection.
        if (/^\s*[=+\-@]/.test(text)) {
            text = "'" + text;
        }

        return `"${text.replace(/"/g, '""')}"`;
    }

    exportBtn.addEventListener("click", () => {

        if (students.length === 0) {
            alert("No student data available to export.");
            return;
        }

        const today = getToday();

        const headers = [
            "Roll Number",
            "Name",
            "Branch",
            "Semester",
            "Email",
            "Attendance",
            "DSA",
            "OOPS",
            "DBMS",
            "Percentage"
        ];

        const rows = students.map(student => [
            student.roll,
            student.name,
            student.branch,
            student.semester,
            student.email,
            student.attendance?.[today] || "Not Marked",
            student.marks?.DSA ?? "",
            student.marks?.OOPS ?? "",
            student.marks?.DBMS ?? "",
            calculatePercentage(student.marks)
        ]);

        const csv = [
            headers,
            ...rows
        ].map(row =>
            row.map(csvValue).join(",")
        ).join("\r\n");

        const blob = new Blob(
            ["\uFEFF" + csv],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "student-records.csv";

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);
    });

    // ======================================
    // 15. DARK / LIGHT MODE
    // ======================================

    try {
        if (localStorage.getItem(THEME_KEY) === "dark") {
            document.body.classList.add("dark");
        }
    } catch (error) {
        console.warn("Theme storage unavailable.");
    }

    function updateThemeButton() {

        const isDark = document.body.classList.contains("dark");

        themeToggle.textContent = isDark ? "☀️" : "🌙";

        themeToggle.setAttribute(
            "aria-label",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );
    }

    updateThemeButton();

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        const theme = document.body.classList.contains("dark")
            ? "dark"
            : "light";

        try {
            localStorage.setItem(THEME_KEY, theme);
        } catch (error) {
            console.warn("Could not save theme.");
        }

        updateThemeButton();
    });

    // ======================================
    // 16. SIDEBAR NAVIGATION
    // ======================================

    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.forEach(item =>
                item.classList.remove("active")
            );

            link.classList.add("active");
        });
    });

    // ======================================
    // 17. RENDER ALL SECTIONS
    // ======================================

    function renderAll() {
        renderDashboard();
        renderStudents();
        renderAttendance();
        renderMarks();
    }

    renderAll();

});