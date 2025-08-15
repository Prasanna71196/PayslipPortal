// -- Auth handling --
function saveUser(name, email, password) {
  localStorage.setItem("user", JSON.stringify({ name, email, password }));
}

function getUser() {
  return JSON.parse(localStorage.getItem("user") || "{}");
}

function loginUser(name, password) {
  let user = getUser();
  return user.name === name && user.password === password;
}

function changePassword(email, newPassword) {
  let user = getUser();
  if (user.email === email) {
    user.password = newPassword;
    localStorage.setItem("user", JSON.stringify(user));
    return true;
  }
  return false;
}

// -- Payroll storage --
function savePayroll(data) {
  let arr = JSON.parse(localStorage.getItem("payrolls") || "[]");
  arr.push(data);
  localStorage.setItem("payrolls", JSON.stringify(arr));
  localStorage.setItem("lastPayroll", JSON.stringify(data));
}

function getLastPayroll() {
  return JSON.parse(localStorage.getItem("lastPayroll") || "{}");
}

// -- Payslip generation --
function calcTotalEarnings(payroll) {
  return (
    Number(payroll.basicSalary) +
    Number(payroll.additions) -
    Number(payroll.deductions)
  );
}

// -- Meeting search --
const meetings = [
  { title: "Client Meeting - 10.00 Am", day: "Wed", date: "May 17" },
  { title: "Team Meeting - 11.00 Am", day: "Wed", date: "May 17" },
  { title: "HR Interview - 2.00 Pm", day: "Mon", date: "May 17" },
  { title: "Client Meeting - 4.00 Pm", day: "Mon", date: "May 17" }
];

function getMeetingsForDate(date) {
  return meetings.filter(m => m.date === date);
}

// -- Demo user initialization --
if (!localStorage.getItem("user")) {
  saveUser("Deepika", "deepika@example.com", "password123");
}

// -- Load Meetings UI --
function loadMeetings() {
  const container = document.getElementById('meetingsList');
  if (!container) return;
  container.innerHTML = '';
  meetings.forEach(m => {
    const item = document.createElement('div');
    item.classList.add('meeting-item');
    item.innerHTML = `
      <div class="meeting-title">${m.title}</div>
      <div class="meeting-date">${m.day}<br><small>${m.date}</small></div>
    `;
    container.appendChild(item);
  });
}

// -- Calendar --
function generateCalendar(month, year) {
  const calendar = document.getElementById('calendar');
  if (!calendar) return;
  calendar.innerHTML = '';

  // Calendar Header
  const header = document.createElement('div');
  header.classList.add('calendar-header');
  header.innerHTML = `
    <h4>${new Date(year, month).toLocaleString('default', { month: 'long' })} ${year}</h4>
    <div>
      <button onclick="changeMonth(-1)">&#60;</button>
      <button onclick="changeMonth(1)">&#62;</button>
    </div>
  `;
  calendar.appendChild(header);

  // Week Days
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const daysGrid = document.createElement('div');
  daysGrid.classList.add('calendar-grid');
  days.forEach(d => {
    const dayElem = document.createElement('div');
    dayElem.style.fontWeight = 'bold';
    dayElem.textContent = d;
    daysGrid.appendChild(dayElem);
  });

  // Dates
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  for (let i = 0; i < firstDay; i++) {
    daysGrid.appendChild(document.createElement('div'));
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const dateElem = document.createElement('div');
    dateElem.classList.add('calendar-day');
    dateElem.textContent = d;

    // Highlight today
    const today = new Date();
    if (d === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
      dateElem.classList.add('today');
    }

    daysGrid.appendChild(dateElem);
  }
  calendar.appendChild(daysGrid);
}

// -- Change Month Controls --
let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();
function changeMonth(delta) {
  currentMonth += delta;
  if (currentMonth < 0) {
    currentMonth = 11;
    currentYear--;
  } else if (currentMonth > 11) {
    currentMonth = 0;
    currentYear++;
  }
  generateCalendar(currentMonth, currentYear);
}

// Initialize calendar and meetings
generateCalendar(currentMonth, currentYear);
loadMeetings();

// -- Login form submission handler --
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.onsubmit = function(e) {
      e.preventDefault();

      const name = document.getElementById('loginName').value.trim();
      const password = document.getElementById('loginPassword').value;
      const msg = document.getElementById('msg');

      msg.textContent = "";

      if (loginUser(name, password)) {
        window.location.href = "overview.html";
      } else {
        msg.textContent = "Invalid credentials!";
      }
    };
  }
});
