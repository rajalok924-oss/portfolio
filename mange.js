/* ==========================================
   EDUADMIN PRO
   STUDENT MANAGEMENT SYSTEM
   Developer: Alok Kumar
========================================== */

"use strict";

/* ==========================================
   1. LOCAL STORAGE
========================================== */

function loadData(key, fallback) {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        return data ?? fallback;
    } catch {
        return fallback;
    }
}

let students = loadData("edu_students", []);
let attendance = loadData("edu_attendance", {});
let marks = loadData("edu_marks", {});
let fees = loadData("edu_fees", {});
let notices = loadData("edu_notices", []);

if (!Array.isArray(students)) students = [];
if (!Array.isArray(notices)) notices = [];

if (!attendance || typeof attendance !== "object") {
    attendance = {};
}

if (!marks || typeof marks !== "object") {
    marks = {};
}

if (!fees || typeof fees !== "object") {
    fees = {};
}

let editingRoll = null;
let toastTimer;

const $ = id => document.getElementById(id);

function saveData() {
    try {
        localStorage.setItem("edu_students", JSON.stringify(students));
        localStorage.setItem("edu_attendance", JSON.stringify(attendance));
        localStorage.setItem("edu_marks", JSON.stringify(marks));
        localStorage.setItem("edu_fees", JSON.stringify(fees));
        localStorage.setItem("edu_notices", JSON.stringify(notices));
        return true;
    } catch {
        showToast("Storage unavailable. Changes may not persist.");
        return false;
    }
}

/* ==========================================
   2. HELPER FUNCTIONS
========================================== */

function createCell(row, value) {
    const td = document.createElement("td");
    td.textContent = String(value ?? "");
    row.appendChild(td);
    return td;
}

function createButton(text, className, action) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = text;
    button.className = className;
    button.addEventListener("click", action);
    return button;
}

function emptyRow(tbody, columns, message) {
    const row = document.createElement("tr");
    const cell = createCell(row, message);
    cell.colSpan = columns;
    cell.className = "empty-state";
    tbody.appendChild(row);
}

function money(value) {
    return "₹" + Number(value || 0).toLocaleString("en-IN");
}

function todayString() {
    const date = new Date();

    return [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0")
    ].join("-");
}

function showToast(message) {
    const toast = $("toast");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

function refreshAll() {
    renderDashboard();
    renderStudents();
    renderAttendance();
    renderMarks();
    renderFees();
    renderNotices();
}

/* ==========================================
   3. WELCOME POPUP
========================================== */

function showWelcomePopup
