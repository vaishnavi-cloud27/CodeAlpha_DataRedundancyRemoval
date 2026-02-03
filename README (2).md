# CodeAlpha — Data Redundancy Removal System 🗄️

## Project Description
A cloud-based **Data Redundancy Removal System** built as part of the **CodeAlpha Cloud Computing Internship (Task 1)**. The system identifies, classifies, and prevents duplicate data from entering the cloud database — keeping data clean, accurate, and efficient.

---

## Features ✨
- 🔍 **Duplicate Detection** — Automatically checks new data against existing entries using name and email matching
- 🛡️ **Validation Mechanism** — Validates every new entry before it is added to the database
- 🚫 **Redundancy Prevention** — Blocks duplicate data and shows a clear notification
- ✅ **Unique Data Only** — Only verified, unique entries are stored in the database
- 📊 **Live Stats Dashboard** — Shows total entries, unique data, duplicates blocked & DB accuracy
- 📋 **Activity Log** — Tracks every action (add, duplicate blocked, delete)
- 🔎 **Search & Filter** — Search through all database entries in real-time
- 🌙 **Modern Dark UI** — Clean, professional dashboard design
- 📱 **Fully Responsive** — Works on mobile, tablet & desktop

---

## Technologies Used 🛠️
| Technology | Purpose |
|---|---|
| HTML5 | Page structure & layout |
| CSS3 | Styling, animations & responsive design |
| JavaScript (ES6) | Duplicate detection logic, validation & data management |

---

## How to Run 🚀
1. Clone the repository:
```bash
git clone https://github.com/vaishnavi-cloud27/CodeAlpha_DataRedundancyRemoval.git
```
2. Open the project folder
3. Double-click **index.html** — it opens in your browser
4. Start adding data and see the system in action! 🎉

---

## How It Works 🧩
1. User fills in the form (Name, Email, Category, Description)
2. System **validates** the input (checks if fields are filled & email format is correct)
3. System **checks for duplicates** by comparing new data against all existing entries
4. If a **duplicate is found** → entry is blocked and a notification is shown
5. If data is **unique** → it is added to the database and shown in the table
6. Every action is recorded in the **Activity Log**
7. **Stats Dashboard** updates in real-time

---

## How Redundancy Detection Works 🔍
The system detects duplicates by matching:
- **Email Address** — If the same email already exists, it is flagged as duplicate
- **Name** — If the same name already exists, it is flagged as duplicate

This double-check ensures no redundant data enters the database.

---

## Project Structure 📂
```
CodeAlpha_DataRedundancyRemoval/
├── index.html      → Main HTML page (dashboard layout)
├── styles.css      → All CSS styling & animations
├── app.js          → Core logic (validation, duplicate detection, CRUD)
└── README.md       → This file
```

---

## Intern Details
- **Intern Name:** Vaishnavi
- **GitHub ID:** vaishnavi-cloud27
- **Company:** CodeAlpha
- **Project:** Cloud Computing — Task 1: Data Redundancy Removal System

---

## Contact 📞
- **Website:** [www.codealpha.tech](http://www.codealpha.tech)
- **Email:** services@codealpha.tech
- **WhatsApp:** +91 8052293611
