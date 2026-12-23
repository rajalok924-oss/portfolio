"use strict";

/* ==========================================
   EDUADMIN PRO
   STUDENT MANAGEMENT SYSTEM
   Developed by Alok Kumar
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // DATABASE / LOCAL STORAGE
    // ======================================

    const STORAGE_KEY = "eduadmin_students";
    const ATTENDANCE_KEY = "eduadmin_attendance";
    const MARKS_KEY = "eduadmin_marks";
    const FEES_KEY = "eduadmin_fees";
    const NOTICES_KEY = "eduadmin_notices";
    const THEME_KEY = "eduadmin_theme";

    const loadData = (key, fallback) => {
        try {
            const data = JSON.parse(localStorage.getItem(key));
            return data ?? fallback;
        } catch {
            return fallback;
        }
    };

    let students = loadData(STORAGE_KEY, []);
    let attendance = loadData(ATTENDANCE_KEY, {});
    let marks = loadData(MARKS_KEY, {});
    let fees = loadData(FEES_KEY, {});
    let notices = loadData(NOTICES_KEY, []);

    let editingRoll = null;

    const $ = id => document.getElementById(id);

    const saveData = () => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
        localStorage.setItem(ATTENDANCE_KEY, JSON.stringify(attendance));
        localStorage.setItem(MARKS_KEY, JSON.stringify(marks));
        localStorage.setItem(FEES_KEY, JSON.stringify(fees));
        localStorage.setItem(NOTICES_KEY, JSON.stringify(notices));
    };

    const formatMoney = amount =>
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }).format(amount);

    const safe = value => String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

    const today = () => {
        const d = new Date();
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    };

    // ======================================
    // WELCOME POPUP
    // ======================================

    function showWelcomePopup() {

        const style = document.createElement("style");

        style.textContent = `
            .alok-welcome-overlay {
                position: fixed;
                inset: 0;
                background: rgba(5, 10, 30, .85);
                backdrop-filter: blur(12px);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 99999;
                padding: 20px;
            }

            .alok-welcome-box {
                width: 100%;
                max-width: 480px;
                padding: 45px 30px;
                border-radius: 25px;
                text-align: center;
                color: white;
                background: linear-gradient(
                    135deg,
                    #1e3a8a,
                    #6366f1,
                    #9333ea
                );
                box-shadow: 0 20px 80px rgba(99,102,241,.5);
                animation: alokPopup .7s ease;
            }

            .alok-welcome-icon {
                font-size: 75px;
                animation: alokFloat 2s infinite ease-in-out;
            }

            .alok-welcome-box h1 {
                font-size: clamp(24px, 5vw, 34px);
                margin: 20px 0 12px;
            }

            .alok-welcome-box h2 {
                font-size: 20px;
                margin-bottom: 20px;
                color: #facc15;
            }

            .alok-welcome-box p {
                font-size: 15px;
                line-height: 1.8;
                opacity: .95;
            }

            .alok-welcome-box button {
                margin-top: 25px;
                padding: 15px 35px;
                background: white;
                color: #4338ca;
                border: none;
                border-radius: 50px;
                font-size: 16px;
                font-weight: bold;
                cursor: pointer;
                transition: .3s;
            }

            .alok-welcome-box button:hover {
                background: #facc15;
                transform: scale(1.07);
            }

            @keyframes alokPopup {
                from {
                    opacity: 0;
                    transform: scale(.65) translateY(50px);
                }

                to {
                    opacity: 1;
                    transform: scale(1) translateY(0);
                }
            }

            @keyframes alokFloat {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-12px); }
            }
        `;

        document.head.appendChild(style);

        const popup = document.createElement("div");

        popup.className = "alok-welcome-overlay";

        popup.innerHTML = `
            <div class="alok-welcome-box"
                 role="dialog"
                 aria-modal="true"
                 aria-labelledby="welcomeTitle">

                <div class="alok-welcome-icon">🎓</div>

                <h1 id="welcomeTitle">
                    Welcome to Alok Website! 🎉
                </h1>

                <h2>EduAdmin Pro</h2>

                <p>
                    Your Smart Student Management System
                </p>

                <p>
                    Manage Students, Attendance, Results,
                    Admissions and Fees in One Place.
                </p>

                <p>
                    ✨ Designed & Developed by
                    <strong>Alok Kumar</strong> ✨
                </p>

                <button type="button" id="startWebsite">
                    🚀 Let's Get Started
                </button>

            </div>
        `;

        document.body.appendChild(popup);

        const startButton = $("startWebsite");
        startButton.focus();

        const closePopup = () => {
            popup.remove();
            style.remove();
            $("menuToggle")?.focus();
        };

        startButton.addEventListener("click", closePopup);
    }

    showWelcomePopup();

    // ======================================
    // TOAST NOTIFICATION
    // ======================================

    let toastTimer;

    function showToast(message, type = "success") {

        const toast = $("toast");

        if (!toast) return;

        toast.textContent = message;

        toast.style.background =
            type === "error" ? "#dc2626" : "#16a34a";

        toast.style.color = "white";
        toast.style.padding = "14px 24px";
        toast.style.borderRadius = "12px";
        toast.style.position = "fixed";
        toast.style.bottom = "25px";
        toast.style.right = "25px";
        toast.style.zIndex = "100000";
        toast.style.boxShadow = "0 10px 30px #0003";
        toast.style.display = "block";

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {
            toast.style.display = "none";
        }, 3000);
    }

    // ======================================
    // SIDEBAR NAVIGATION
    // ======================================

    const sidebar = $("sidebar");
    const menuToggle = $("menuToggle");

    function showSection(sectionId) {

        const target = $(sectionId);

        if (!target || !target.classList.contains("section")) {
            return;
        }

        document.querySelectorAll(".section")
            .forEach(section => {
                section.classList.remove("active-section");
            });

        target.classList.add("active-section");

        document.querySelectorAll(".nav-link")
            .forEach(link => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === `#${sectionId}`
                );
            });

        sidebar.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");

        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    document.querySelectorAll('a[href^="#"]')
        .forEach(link => {
            link.addEventListener("click", event => {

                const sectionId =
                    link.getAttribute("href").substring(1);

                if (!$(sectionId)) return;

                event.preventDefault();

                history.replaceState(null, "", `#${sectionId}`);

                showSection(sectionId);
            });
        });

    menuToggle.addEventListener("click", () => {

        const isOpen = sidebar.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );
    });

    // ======================================
    // CURRENT DATE
    // ======================================

    $("currentDate").textContent =
        new Date().toLocaleDateString("en-IN", {
            weekday: "short",
            day: "numeric",
            month: "short",
            year: "numeric"
        });

    $("attendanceDate").value = today();

    // ======================================
    // DARK MODE
    // ======================================

    function applyTheme(theme) {

        const dark = theme === "dark";

        document.body.classList.toggle("dark-mode", dark);

        $("themeToggle").textContent = dark ? "☀️" : "🌙";

        localStorage.setItem(
            THEME_KEY,
            dark ? "dark" : "light"
        );
    }

    function toggleTheme() {

        const dark =
            document.body.classList.contains("dark-mode");

        applyTheme(dark ? "light" : "dark");
    }

    $("themeToggle").addEventListener("click", toggleTheme);

    $("settingsThemeToggle")
        .addEventListener("click", toggleTheme);

    applyTheme(localStorage.getItem(THEME_KEY) || "light");

    // ======================================
    // STUDENT MODAL
    // ======================================

    const studentDialog = $("studentDialog");
    const studentForm = $("studentForm");

    function openStudentModal(student = null) {

        studentForm.reset();
        $("formError").textContent = "";

        editingRoll = student ? student.roll : null;

        $("modalTitle").textContent =
            student ? "Edit Student" : "Add New Student";

        if (student) {
            $("roll").value = student.roll;
            $("studentName").value = student.name;
            $("branch").value = student.branch;
            $("semester").value = student.semester;
            $("studentEmail").value = student.email;
        }

        studentDialog.showModal();
    }

    function closeStudentModal() {
        studentDialog.close();
        editingRoll = null;
    }

    $("addStudentBtn").addEventListener("click", () => {
        openStudentModal();
    });

    $("dashboardAddStudent").addEventListener("click", () => {
        openStudentModal();
    });

    $("closeModal").addEventListener("click", closeStudentModal);

    $("cancelStudentBtn")
        .addEventListener("click", closeStudentModal);

    // ======================================
    // ADD / UPDATE STUDENT
    // ======================================

    studentForm.addEventListener("submit", event => {

        event.preventDefault();

        const student = {
            roll: $("roll").value.trim(),
            name: $("studentName").value.trim(),
            branch: $("branch").value,
            semester: $("semester").value,
            email: $("studentEmail").value.trim()
        };

        if (
            !student.roll ||
            !student.name ||
            !student.branch ||
            !student.semester ||
            !student.email
        ) {
            $("formError").textContent =
                "Please fill all required fields.";

            return;
        }

        const duplicate = students.some(s =>
            s.roll.toLowerCase() === student.roll.toLowerCase() &&
            s.roll !== editingRoll
        );

        if (duplicate) {
            $("formError").textContent =
                "This roll number already exists!";

            return;
        }

        if (editingRoll !== null) {

            const index = students.findIndex(
                s => s.roll === editingRoll
            );

            if (index === -1) return;

            if (editingRoll !== student.roll) {

                if (marks[editingRoll]) {
                    marks[student.roll] = marks[editingRoll];
                    delete marks[editingRoll];
                }

                if (fees[editingRoll]) {
                    fees[student.roll] = fees[editingRoll];
                    delete fees[editingRoll];
                }

                Object.values(attendance).forEach(record => {
                    if (record[editingRoll]) {
                        record[student.roll] = record[editingRoll];
                        delete record[editingRoll];
                    }
                });
            }

            students[index] = student;

            showToast("✅ Student Updated Successfully!");

        } else {

            students.push(student);

            showToast("🎉 Student Added Successfully!");
        }

        saveData();
        closeStudentModal();
        refreshAll();
    });

    // ======================================
    // STUDENT TABLE
    // ======================================

    function renderStudents() {

        const search = $("searchInput").value
            .trim().toLowerCase();

        const branch = $("branchFilter").value;
        const semester = $("semesterFilter").value;

        const filtered = students.filter(student => {

            const matchesSearch =
                student.name.toLowerCase().includes(search) ||
                student.roll.toLowerCase().includes(search);

            const matchesBranch =
                !branch || student.branch === branch;

            const matchesSemester =
                !semester || student.semester === semester;

            return (
                matchesSearch &&
                matchesBranch &&
                matchesSemester
            );
        });

        $("studentCount").textContent =
            `${filtered.length} Students Found`;

        const table = $("studentTable");

        if (filtered.length === 0) {

            table.innerHTML = `
                <tr>
                    <td colspan="6" class="empty-state">
                        No students found.
                    </td>
                </tr>
            `;

            return;
        }

        table.innerHTML = filtered.map(student => `
            <tr>
                <td>${safe(student.roll)}</td>
                <td>${safe(student.name)}</td>
                <td>${safe(student.branch)}</td>
                <td>Semester ${safe(student.semester)}</td>
                <td>${safe(student.email)}</td>
                <td>
                    <button type="button"
                        class="secondary-btn edit-student"
                        data-roll="${safe(student.roll)}">
                        ✏️ Edit
                    </button>

                    <button type="button"
                        class="secondary-btn delete-student"
                        data-roll="${safe(student.roll)}">
                        🗑️ Delete
                    </button>
                </td>
            </tr>
        `).join("");
    }

    $("studentTable").addEventListener("click", event => {

        const editButton = event.target.closest(".edit-student");
        const deleteButton = event.target.closest(".delete-student");

        if (editButton) {

            const student = students.find(
                s => s.roll === editButton.dataset.roll
            );

            if (student) openStudentModal(student);
        }

        if (deleteButton) {

            const roll = deleteButton.dataset.roll;

            if (!confirm("Delete this student permanently?")) {
                return;
            }

            students = students.filter(s => s.roll !== roll);

            delete marks[roll];
            delete fees[roll];

            Object.values(attendance).forEach(record => {
                delete record[roll];
            });

            saveData();
            refreshAll();

            showToast("🗑️ Student Deleted Successfully!");
        }
    });

    ["searchInput", "branchFilter", "semesterFilter"]
        .forEach(id => {

            $(id).addEventListener("input", renderStudents);
        });

    // ======================================
    // DASHBOARD
    // ======================================

    function renderDashboard() {

        $("totalStudents").textContent = students.length;

        const branches = new Set(
            students.map(s => s.branch)
        );

        $("totalBranches").textContent = branches.size;

        const todayRecord = attendance[today()] || {};

        let present = 0;
        let absent = 0;

        students.forEach(student => {

            const status = todayRecord[student.roll];

            if (status === "Present") present++;
            if (status === "Absent") absent++;
        });

        $("presentStudents").textContent = present;
        $("absentStudents").textContent = absent;

        const percentage = students.length
            ? Math.round(present / students.length * 100)
            : 0;

        $("attendancePercentage").textContent =
            `${percentage}%`;

        $("attendanceProgress").value = percentage;

        $("recentStudentsTable").innerHTML =
            students.length
                ? students.slice(-5).reverse().map(s => `
                    <tr>
                        <td>${safe(s.roll)}</td>
                        <td>${safe(s.name)}</td>
                        <td>${safe(s.branch)}</td>
                        <td>${safe(s.semester)}</td>
                    </tr>
                `).join("")
                : `<tr>
                    <td colspan="4" class="empty-state">
                        No students registered yet.
                    </td>
                </tr>`;
    }

    // ======================================
    // ATTENDANCE MANAGEMENT
    // ======================================

    function renderAttendance() {

        const date = $("attendanceDate").value || today();

        const record = attendance[date] || {};

        $("attendanceTable").innerHTML =
            students.length
                ? students.map(student => {

                    const status = record[student.roll] || "";

                    return `
                        <tr>
                            <td>${safe(student.roll)}</td>
                            <td>${safe(student.name)}</td>
                            <td>${safe(student.branch)}</td>
                            <td>
                                <select
                                    class="attendance-status"
                                    data-roll="${safe(student.roll)}">

                                    <option value=""
                                        ${!status ? "selected" : ""}>
                                        Not Marked
                                    </option>

                                    <option value="Present"
                                        ${status === "Present" ? "selected" : ""}>
                                        ✅ Present
                                    </option>

                                    <option value="Absent"
                                        ${status === "Absent" ? "selected" : ""}>
                                        ❌ Absent
                                    </option>

                                </select>
                            </td>
                        </tr>
                    `;
                }).join("")
                : `<tr>
                    <td colspan="4" class="empty-state">
                        No students available.
                    </td>
                </tr>`;
    }

    $("attendanceDate").addEventListener(
        "change",
        renderAttendance
    );

    $("markAllPresent").addEventListener("click", () => {

        document.querySelectorAll(".attendance-status")
            .forEach(select => {
                select.value = "Present";
            });

        showToast("✅ All Students Marked Present!");
    });

    $("saveAttendance").addEventListener("click", () => {

        const date = $("attendanceDate").value;

        if (!date) {
            showToast("Select attendance date!", "error");
            return;
        }

        attendance[date] = {};

        document.querySelectorAll(".attendance-status")
            .forEach(select => {

                if (select.value) {
                    attendance[date][select.dataset.roll] =
                        select.value;
                }
            });

        saveData();
        renderDashboard();

        showToast("✅ Attendance Saved Successfully!");
    });

    // ======================================
    // MARKS & RESULTS
    // ======================================

    function calculateGrade(percent) {

        if (percent >= 90) return "A+";
        if (percent >= 80) return "A";
        if (percent >= 70) return "B";
        if (percent >= 60) return "C";
        if (percent >= 50) return "D";

        return "F";
    }

    function renderMarks() {

        $("marksTable").innerHTML = students.length
            ? students.map(student => {

                const m = marks[student.roll] || {
                    dsa: 0,
                    oops: 0,
                    dbms: 0
                };

                const total =
                    Number(m.dsa) +
                    Number(m.oops) +
                    Number(m.dbms);

                const percent = total / 3;

                return `
                    <tr>
                        <td>${safe(student.name)}</td>
                        <td>${m.dsa}</td>
                        <td>${m.oops}</td>
                        <td>${m.dbms}</td>
                        <td>${total}/300</td>
                        <td>${percent.toFixed(2)}%</td>
                        <td>${calculateGrade(percent)}</td>
                        <td>
                            <button type="button"
                                class="secondary-btn edit-marks"
                                data-roll="${safe(student.roll)}">
                                ✏️ Update
                            </button>
                        </td>
                    </tr>
                `;
            }).join("")
            : `<tr>
                <td colspan="8" class="empty-state">
                    No students available.
                </td>
            </tr>`;
    }

    function askNumber(message, defaultValue, max = Infinity) {

        const input = prompt(message, defaultValue);

        if (input === null) return null;

        const value = Number(input);

        if (
            input.trim() === "" ||
            !Number.isFinite(value) ||
            value < 0 ||
            value > max
        ) {
            showToast("Invalid number entered!", "error");
            return null;
        }

        return value;
    }

    $("marksTable").addEventListener("click", event => {

        const button = event.target.closest(".edit-marks");

        if (!button) return;

        const roll = button.dataset.roll;

        const old = marks[roll] || {
            dsa: 0,
            oops: 0,
            dbms: 0
        };

        const dsa = askNumber("DSA Marks (0-100)", old.dsa, 100);
        if (dsa === null) return;

        const oops = askNumber("OOPS Marks (0-100)", old.oops, 100);
        if (oops === null) return;

        const dbms = askNumber("DBMS Marks (0-100)", old.dbms, 100);
        if (dbms === null) return;

        marks[roll] = { dsa, oops, dbms };

        saveData();
        renderMarks();

        showToast("✅ Marks Updated Successfully!");
    });

    // ======================================
    // ADMISSION MANAGEMENT
    // ======================================

    $("admissionForm").addEventListener("submit", event => {

        event.preventDefault();

        const roll = $("admissionRoll").value.trim();

        if (students.some(
            s => s.roll.toLowerCase() === roll.toLowerCase()
        )) {
            showToast("Roll number already exists!", "error");
            return;
        }

        if (!event.target.reportValidity()) return;

        const student = {
            name: $("admissionName").value.trim(),
            roll,
            email: $("admissionEmail").value.trim(),
            phone: $("admissionPhone").value.trim(),
            branch: $("admissionBranch").value,
            semester: $("admissionSemester").value,
            address: $("admissionAddress").value.trim()
        };

        students.push(student);

        saveData();
        refreshAll();

        event.target.reset();

        showToast("🎓 Admission Successful!");
    });

    // ======================================
    // FEES MANAGEMENT
    // ======================================

    function renderFees() {

        let totalFees = 0;
        let collected = 0;

        $("feesTable").innerHTML = students.length
            ? students.map(student => {

                const fee = fees[student.roll] || {
                    total: 0,
                    paid: 0
                };

                const total = Number(fee.total);
                const paid = Number(fee.paid);
                const pending = Math.max(0, total - paid);

                totalFees += total;
                collected += paid;

                const status = total === 0
                    ? "Not Set"
                    : pending === 0
                        ? "✅ Paid"
                        : "⏳ Pending";

                return `
                    <tr>
                        <td>${safe(student.roll)}</td>
                        <td>${safe(student.name)}</td>
                        <td>${formatMoney(total)}</td>
                        <td>${formatMoney(paid)}</td>
                        <td>${formatMoney(pending)}</td>
                        <td>${status}</td>
                        <td>
                            <button type="button"
                                class="secondary-btn edit-fees"
                                data-roll="${safe(student.roll)}">
                                💰 Update
                            </button>
                        </td>
                    </tr>
                `;
            }).join("")
            : `<tr>
                <td colspan="7" class="empty-state">
                    No fee records available.
                </td>
            </tr>`;

        $("totalFees").textContent = formatMoney(totalFees);
        $("collectedFees").textContent = formatMoney(collected);
        $("pendingFees").textContent =
            formatMoney(totalFees - collected);
    }

    $("feesTable").addEventListener("click", event => {

        const button = event.target.closest(".edit-fees");

        if (!button) return;

        const roll = button.dataset.roll;

        const old = fees[roll] || {
            total: 0,
            paid: 0
        };

        const total = askNumber("Total Fee Amount", old.total);
        if (total === null) return;

        const paid = askNumber("Total Amount Paid", old.paid, total);
        if (paid === null) return;

        fees[roll] = { total, paid };

        saveData();
        renderFees();

        showToast("💰 Fee Record Updated!");
    });

    // ======================================
    // NOTICE BOARD
    // ======================================

    function renderNotices() {

        const noticeHTML = notices.length
            ? [...notices].reverse().map(notice => `
                <div class="notice-item"
                     style="padding:15px;
                            margin:12px 0;
                            border-radius:10px;
                            background:rgba(99,102,241,.08);">

                    <h4>${safe(notice.title)}</h4>

                    <p style="white-space:pre-wrap">
                        ${safe(notice.message)}
                    </p>

                    <small>${safe(notice.date)}</small>

                    <button type="button"
                        class="secondary-btn delete-notice"
                        data-id="${safe(notice.id)}">
                        🗑️ Delete
                    </button>

                </div>
            `).join("")
            : `<p class="empty-state">
                No notices published yet.
            </p>`;

        $("noticeList").innerHTML = noticeHTML;

        $("dashboardNotices").innerHTML =
            notices.length
                ? [...notices].reverse().slice(0, 3).map(n => `
                    <div style="padding:10px 0">
                        <strong>${safe(n.title)}</strong>
                        <p>${safe(n.message)}</p>
                    </div>
                `).join("")
                : `<p class="empty-state">
                    No notices available.
                </p>`;
    }

    $("noticeForm").addEventListener("submit", event => {

        event.preventDefault();

        const title = $("noticeTitle").value.trim();
        const message = $("noticeMessage").value.trim();

        if (!title || !message) {
            showToast("Fill notice details!", "error");
            return;
        }

        notices.push({
            id: crypto.randomUUID(),
            title,
            message,
            date: new Date().toLocaleString("en-IN")
        });

        saveData();
        renderNotices();

        event.target.reset();

        showToast("📢 Notice Published Successfully!");
    });

    $("noticeList").addEventListener("click", event => {

        const button = event.target.closest(".delete-notice");

        if (!button) return;

        if (!confirm("Delete this notice?")) return;

        notices = notices.filter(
            notice => notice.id !== button.dataset.id
        );

        saveData();
        renderNotices();

        showToast("Notice Deleted!");
    });

    // ======================================
    // EXPORT STUDENTS TO CSV
    // ======================================

    $("exportBtn").addEventListener("click", () => {

        if (students.length === 0) {
            showToast("No students to export!", "error");
            return;
        }

        const headers = [
            "Roll Number",
            "Name",
            "Branch",
            "Semester",
            "Email"
        ];

        const rows = students.map(s => [
            s.roll,
            s.name,
            s.branch,
            s.semester,
            s.email
        ]);

        const escapeCSV = value => {

            let text = String(value ?? "");

            // Prevent spreadsheet formula injection
            if (/^[\s]*[=+\-@\t\r]/.test(text)) {
                text = "'" + text;
            }

            return `"${text.replace(/"/g, '""')}"`;
        };

        const csv = [headers, ...rows]
            .map(row => row.map(escapeCSV).join(","))
            .join("\r\n");

        const blob = new Blob(
            ["\uFEFF" + csv],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "EduAdmin_Students.csv";

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);

        showToast("📥 Student CSV Downloaded!");
    });

    // ======================================
    // REFRESH ALL MODULES
    // ======================================

    function refreshAll() {

        renderStudents();
        renderDashboard();
        renderAttendance();
        renderMarks();
        renderFees();
        renderNotices();
    }

    // ======================================
    // INITIALIZE APPLICATION
    // ======================================

    refreshAll();

    const initialSection = location.hash.slice(1);

    showSection(
        $(initialSection) ? initialSection : "dashboard"
    );

    console.log(
        "%c🎓 EDUADMIN PRO",
        "color:#6366f1;font-size:24px;font-weight:bold"
    );

    console.log(
        "%cDeveloped by Alok Kumar",
        "color:#16a34a;font-size:15px"
    );

    console.log("Student Management System Initialized!");

});
