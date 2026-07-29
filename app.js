// =====================================
// TIMELoo APP – COMPLETE FINAL JS
// =====================================

// ---------- POPUP STYLES ----------
const style = document.createElement("style");
style.innerHTML = `
.popup-overlay{
  position:fixed;
  inset:0;
  background:rgba(0,0,0,0.75);
  display:flex;
  align-items:center;
  justify-content:center;
  z-index:999;
}
.popup-box{
  background:#181B34;
  color:#EDEDFC;
  padding:26px;
  border-radius:26px;
  width:92%;
  max-width:480px;
  max-height:90vh;
  overflow-y:auto;
  box-shadow:0 40px 90px rgba(0,0,0,.8);
  animation:pop .25s ease;
}
.popup-box h3{ color:#9A9AFF; margin-bottom:16px; }
.popup-box input, .popup-box select{
  width:100%;
  padding:10px;
  margin-bottom:10px;
  border-radius:14px;
  border:none;
}
.popup-box button{
  margin-top:12px;
  padding:10px 18px;
  border:none;
  border-radius:20px;
  background:linear-gradient(135deg,#FF7A9E,#FF9BB8);
  font-weight:600;
  cursor:pointer;
}
.setting-item{
  display:flex;
  gap:14px;
  padding:14px;
  cursor:pointer;
  border-bottom:1px solid rgba(255,255,255,0.08);
}
.setting-item:hover{
  background:rgba(124,124,255,0.15);
  border-radius:12px;
}
@keyframes pop{
  from{transform:scale(.85);opacity:0}
  to{transform:scale(1);opacity:1}
}
`;
document.head.appendChild(style);

// ---------- POPUP FUNCTION ----------
function showPopup(content){
  const popup = document.createElement("div");
  popup.className = "popup-overlay";
  popup.innerHTML = `<div class="popup-box">${content}</div>`;
  document.body.appendChild(popup);
  popup.onclick = e => { if(e.target === popup) popup.remove(); };
}

// ---------- DROPDOWN ----------
const profileMenu = document.getElementById("profileMenu");
const dropdownMenu = document.getElementById("dropdownMenu");

profileMenu.onclick = () => {
  dropdownMenu.style.display =
    dropdownMenu.style.display === "block" ? "none" : "block";
};

document.addEventListener("click", e => {
  if(!profileMenu.contains(e.target)) dropdownMenu.style.display="none";
});

// ---------- LOGIN ----------
document.getElementById("loginBtn").onclick = () => {
  dropdownMenu.style.display="none";
  showPopup(`
    <h3>Login</h3>
    <input type="email" placeholder="Email">
    <input type="password" placeholder="Password">
    <button>Login</button>
  `);
};

// ---------- SIGNUP ----------
dropdownMenu.querySelectorAll("p")[1].onclick = () => {
  dropdownMenu.style.display="none";
  showPopup(`
    <h3>Sign Up</h3>
    <input placeholder="Full Name">
    <input type="number" placeholder="Age">
    <select>
      <option>Select Gender</option>
      <option>Male</option>
      <option>Female</option>
      <option>Other</option>
    </select>
    <input type="email" placeholder="Email">
    <input type="tel" placeholder="Mobile Number">
    <input type="password" placeholder="Password">
    <input type="file">
    <button>Create Account</button>
  `);
};

// ---------- SETTINGS ----------
dropdownMenu.querySelectorAll("p")[2].onclick = () => {
  dropdownMenu.style.display="none";
  showPopup(`
    <h3>Settings</h3>
    <div class="setting-item">🔐 Privacy & Security</div>
    <div class="setting-item">👤 Account</div>
    <div class="setting-item">✏️ Profile Edit</div>
    <div class="setting-item">🧾 Personal Details</div>
    <div class="setting-item">❓ Help & Support</div>
    <div class="setting-item">ℹ️ About</div>
    <div class="setting-item">🚪 Log Out</div>
  `);
};

// ---------- PLAN TRIP ----------
document.querySelectorAll(".place-card").forEach(card=>{
  card.onclick=()=>{
    const place=card.querySelector("h4").innerText;
    const tag=card.querySelector("p").innerText;
    showPopup(`
      <h3>${place}</h3>
      <p><b>Overview:</b> A famous heritage destination known for ${tag.toLowerCase()} experience.</p>
      <p><b>State:</b> Rich cultural Indian state</p>
      <p><b>Nearby Attractions:</b><br>
      • Forts & Palaces<br>
      • Local markets<br>
      • Museums & gardens</p>
      <p><b>Connectivity:</b> Road, Rail & nearby Airport</p>
      <p><b>Best Time:</b> October – March</p>
      <button>Plan This Trip</button>
    `);
  };
});
// ===============================
// KEY FEATURES FUNCTIONALITY
// ===============================

// helper popup
function showPopup(content, fullscreen = false) {
    const overlay = document.createElement("div");
    overlay.className = "popup-overlay";
    overlay.innerHTML = `
      <div class="popup-box ${fullscreen ? "fullscreen" : ""}">
        ${content}
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.onclick = e => {
      if (e.target === overlay) overlay.remove();
    };
  }
  
  // fullscreen style
  const fsStyle = document.createElement("style");
  fsStyle.innerHTML = `
  .fullscreen{
    max-width:100%;
    width:100%;
    height:100%;
    border-radius:0;
  }
  `;
  document.head.appendChild(fsStyle);
  
  // local storage helpers
  let trips = JSON.parse(localStorage.getItem("trips")) || [];
  let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
  
  // ===============================
  // 1️⃣ FUTURE PLANNING
  // ===============================
  document.querySelectorAll(".key-btn")[0].onclick = () => {
    showPopup(`
      <h3>Future Trip Planning</h3>
      <p>Select Trip Type</p>
      <button onclick="saveFutureTrip('Solo')">Solo</button>
      <button onclick="saveFutureTrip('Family')">Family</button>
      <button onclick="saveFutureTrip('Group')">Group</button>
    `);
  };
  
  function saveFutureTrip(type) {
    showPopup(`
      <h3>${type} Trip Planned 🚀</h3>
      <p>You can now add this trip in calendar & reminders.</p>
      <button>OK</button>
    `);
  }
  
  // ===============================
  // 2️⃣ PAST EXPERIENCE
  // ===============================
  document.querySelectorAll(".key-btn")[1].onclick = () => {
    showPopup(`
      <h3>Past Trip Details</h3>
      <select id="tripType">
        <option>Solo</option>
        <option>Family</option>
        <option>Group</option>
      </select>
      <input id="tripPlace" placeholder="Trip Place">
      <input id="tripDate" type="date">
      <button id="saveTrip">Continue</button>
    `);
  
    setTimeout(() => {
      document.getElementById("saveTrip").onclick = () => {
        const place = tripPlace.value;
        const date = tripDate.value;
        const type = tripType.value;
  
        trips.push({ place, date, type });
        localStorage.setItem("trips", JSON.stringify(trips));
  
        showPopup(`
          <h3>${place} – Trip Memories</h3>
          <p>🕰️ ${date} (${type})</p>
          <p>💬 Chats with trip members</p>
          <p>📸 Photos Gallery</p>
          <p>🎥 Travel Videos</p>
          <p>📝 Notes & Memories</p>
          <button>Close</button>
        `, true);
      };
    }, 200);
  };
  
  // ===============================
  // 3️⃣ CHAT BOX
  // ===============================
  document.querySelectorAll(".key-btn")[2].onclick = () => {
    let list = trips.map(
      (t, i) => `<option value="${i}">${t.place} (${t.type})</option>`
    ).join("");
  
    showPopup(`
      <h3>Trip Chats</h3>
      <select id="chatTrip">${list}</select>
      <button id="openChat">Open Chat</button>
    `);
  
    setTimeout(() => {
      openChat.onclick = () => {
        const t = trips[chatTrip.value];
        showPopup(`
          <h3>${t.place} – Chats</h3>
          <p>💬 All saved chats of this trip</p>
          <p>(Demo UI – backend connect later)</p>
        `, true);
      };
    }, 200);
  };
  
  // ===============================
  // 4️⃣ CALENDAR & REMINDER
  // ===============================
  document.querySelectorAll(".key-btn")[3].onclick = () => {
    let tripList = trips.map(
      t => `<p>📌 ${t.place} – ${t.date}</p>`
    ).join("");
  
    showPopup(`
      <h3>Calendar & Reminder</h3>
      ${tripList || "<p>No past trips saved</p>"}
      <hr>
      <p>Add Future Reminder</p>
      <input type="date" id="reminderDate">
      <button id="saveReminder">Save Reminder</button>
    `);
  
    setTimeout(() => {
      saveReminder.onclick = () => {
        alert("Future trip reminder saved 📅");
      };
    }, 200);
  };
  
  // ===============================
  // 5️⃣ NOTES
  // ===============================
  document.querySelectorAll(".key-btn")[4].onclick = () => {
    const saved = localStorage.getItem("notes") || "";
    showPopup(`
      <h3>Notes</h3>
      <textarea id="noteArea" style="width:100%;height:200px;border-radius:14px;">${saved}</textarea>
      <button id="saveNote">Save</button>
    `);
  
    setTimeout(() => {
      saveNote.onclick = () => {
        localStorage.setItem("notes", noteArea.value);
        alert("Notes saved 📝");
      };
    }, 200);
  };
  
  // ===============================
  // 6️⃣ EXPENSE MANAGER
  // ===============================
  document.querySelectorAll(".key-btn")[5].onclick = () => {
    let history = expenses.map(
      e => `<p>💰 ${e.place} – ₹${e.amount}</p>`
    ).join("");
  
    showPopup(`
      <h3>Expenses Manager</h3>
      <input id="expPlace" placeholder="Trip Place">
      <input id="expAmount" type="number" placeholder="Amount ₹">
      <button id="addExpense">Add Expense</button>
      <hr>
      ${history || "<p>No expenses added yet</p>"}
    `);
  
    setTimeout(() => {
      addExpense.onclick = () => {
        expenses.push({
          place: expPlace.value,
          amount: expAmount.value
        });
        localStorage.setItem("expenses", JSON.stringify(expenses));
        alert("Expense Added 💸");
      };
    }, 200);
  };

const backBtn = document.getElementById("backBtn");

backBtn.addEventListener("click", () => {
  // same page project ke liye
  if (document.getElementById("detailsPage")) {
    document.getElementById("detailsPage").style.display = "none";
    document.getElementById("frontPage").style.display = "block";
  } else {
    // agar browser history ho
    window.history.back();
  }
});

// ===============================
// 🔁 PAST EXPERIENCE → NEW PAGE FLOW
// ===============================

document.addEventListener("click", function (e) {
  if (e.target && e.target.id === "saveTrip") {
    const tripType = document.getElementById("tripType").value;
    const tripPlace = document.getElementById("tripPlace").value;
    const tripDate = document.getElementById("tripDate").value;

    if (!tripPlace || !tripDate) {
      alert("Please fill all details");
      return;
    }

    const pastTripData = {
      type: tripType,
      place: tripPlace,
      date: tripDate,
      placesVisited: [
        { time: "10:00 AM", place: "Main Palace" },
        { time: "12:30 PM", place: "Local Market" },
        { time: "03:00 PM", place: "Museum" },
        { time: "06:00 PM", place: "Sunset Point" }
      ]
    };

    localStorage.setItem("pastTripDetails", JSON.stringify(pastTripData));
    window.location.href = "past-trip.html";
  }
});
localStorage.setItem("activeTrip", {
  place,
  date,
  type
});
window.location.href = "past-experience.html";