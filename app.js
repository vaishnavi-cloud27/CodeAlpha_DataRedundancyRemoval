/* ============================================
   CodeAlpha — Data Redundancy Removal System
   app.js
   
   Features:
   • Duplicate detection using email + name
   • Validation before adding to database
   • Activity log for every action
   • Search / filter entries
   • Stats dashboard (total, unique, blocked)
   ============================================ */

// ---------- IN-MEMORY DATABASE ----------
let database = [];          // stores unique entries
let duplicatesBlocked = 0;  // counter for blocked duplicates

// ---------- SAMPLE DATA (preloaded) ----------
const sampleData = [
  { name: "Alice Johnson",  email: "alice@email.com",  category: "User",     desc: "First registered user" },
  { name: "Bob Smith",      email: "bob@email.com",    category: "Customer", desc: "Premium customer"      },
  { name: "Carol White",    email: "carol@email.com",  category: "Product",  desc: "Product manager"       },
  { name: "David Lee",      email: "david@email.com",  category: "Order",    desc: "Order #1001"           },
];

// ---------- UTILITY: Get Current Time ----------
function getTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// ---------- UTILITY: Generate Unique ID ----------
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

// ---------- ADD LOG ITEM ----------
function addLog(message, type) {
  // type: 'log-add', 'log-dup', 'log-del'
  const logList = document.getElementById('logList');

  // Remove empty text
  const empty = logList.querySelector('.log-empty');
  if (empty) empty.remove();

  const item = document.createElement('div');
  item.className = `log-item ${type}`;
  item.innerHTML = `
    <span class="log-dot"></span>
    <span class="log-msg">${message}</span>
    <span class="log-time">${getTime()}</span>
  `;

  // Insert at top
  logList.insertBefore(item, logList.firstChild);

  // Keep max 15 log items
  const allLogs = logList.querySelectorAll('.log-item');
  if (allLogs.length > 15) allLogs[allLogs.length - 1].remove();
}

// ---------- UPDATE STATS ----------
function updateStats() {
  document.getElementById('totalCount').textContent   = database.length + duplicatesBlocked;
  document.getElementById('uniqueCount').textContent  = database.length;
  document.getElementById('dupCount').textContent     = duplicatesBlocked;

  // Accuracy = unique / total * 100
  const total = database.length + duplicatesBlocked;
  const accuracy = total === 0 ? 100 : Math.round((database.length / total) * 100);
  document.getElementById('accuracyCount').textContent = accuracy + '%';
}

// ---------- RENDER TABLE ----------
function renderTable(data) {
  const tbody   = document.getElementById('tableBody');
  const empty   = document.getElementById('emptyState');
  tbody.innerHTML = '';

  if (data.length === 0) {
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');

  data.forEach((entry, index) => {
    const row = document.createElement('tr');
    row.className = entry.isNew ? 'row-new' : '';
    if (entry.isNew) {
      entry.isNew = false;
      setTimeout(() => row.classList.remove('row-new'), 1000);
    }
    row.innerHTML = `
      <td class="serial">${index + 1}</td>
      <td><strong>${entry.name}</strong></td>
      <td>${entry.email}</td>
      <td>${entry.category}</td>
      <td><span class="badge unique">✅ Unique</span></td>
      <td><button class="btn-delete" onclick="deleteEntry('${entry.id}')">🗑️ Remove</button></td>
    `;
    tbody.appendChild(row);
  });
}

// ---------- SHOW RESULT BOX ----------
function showResult(message, type) {
  // type: 'success' or 'duplicate'
  const box  = document.getElementById('resultBox');
  const icon = document.getElementById('resultIcon');
  const text = document.getElementById('resultText');

  box.className = `result-box ${type}`;
  icon.textContent = type === 'success' ? '✅' : '🚫';
  text.textContent = message;

  // Auto hide after 4 seconds
  setTimeout(() => { box.classList.add('hidden'); }, 4000);
}

// ---------- VALIDATE: Check Duplicate ----------
function isDuplicate(name, email) {
  const lowerName  = name.toLowerCase().trim();
  const lowerEmail = email.toLowerCase().trim();

  return database.some(entry => {
    // Match by email OR by name
    return entry.email.toLowerCase() === lowerEmail ||
           entry.name.toLowerCase()  === lowerName;
  });
}

// ---------- ADD ENTRY ----------
function addEntry() {
  const name     = document.getElementById('entryName').value.trim();
  const email    = document.getElementById('entryEmail').value.trim();
  const category = document.getElementById('entryCategory').value;
  const desc     = document.getElementById('entryDesc').value.trim();

  // --- Basic Validation ---
  if (!name || !email) {
    showResult('⚠️ Please fill in Name and Email fields!', 'duplicate');
    return;
  }

  // Simple email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showResult('⚠️ Please enter a valid email address!', 'duplicate');
    return;
  }

  // --- Duplicate Check (Validation Mechanism) ---
  if (isDuplicate(name, email)) {
    duplicatesBlocked++;
    updateStats();
    showResult(`🚫 Duplicate detected! "${name}" already exists in the database.`, 'duplicate');
    addLog(`Duplicate blocked: "${name}" (${email})`, 'log-dup');
    return;
  }

  // --- Add Unique Entry ---
  const newEntry = {
    id:       generateId(),
    name:     name,
    email:    email,
    category: category,
    desc:     desc,
    isNew:    true
  };

  database.push(newEntry);
  updateStats();
  renderTable(database);
  showResult(`✅ "${name}" added successfully! Data is unique and verified.`, 'success');
  addLog(`Added: "${name}" (${email}) — ${category}`, 'log-add');

  // --- Clear Form ---
  document.getElementById('entryName').value  = '';
  document.getElementById('entryEmail').value = '';
  document.getElementById('entryDesc').value  = '';
  document.getElementById('entryCategory').value = 'User';
}

// ---------- DELETE ENTRY ----------
function deleteEntry(id) {
  const index = database.findIndex(e => e.id === id);
  if (index === -1) return;

  const removed = database.splice(index, 1)[0];
  updateStats();
  renderTable(database);
  addLog(`Removed: "${removed.name}" (${removed.email})`, 'log-del');
}

// ---------- SEARCH / FILTER ----------
function searchData() {
  const query = document.getElementById('searchInput').value.toLowerCase().trim();

  if (!query) {
    renderTable(database);
    return;
  }

  const filtered = database.filter(entry =>
    entry.name.toLowerCase().includes(query)     ||
    entry.email.toLowerCase().includes(query)    ||
    entry.category.toLowerCase().includes(query) ||
    entry.desc.toLowerCase().includes(query)
  );

  renderTable(filtered);
}

// ---------- CLEAR ALL ----------
function clearAll() {
  if (database.length === 0) return;

  database            = [];
  duplicatesBlocked   = 0;
  updateStats();
  renderTable(database);
  addLog('🗑️ All data cleared from database', 'log-del');
  document.getElementById('searchInput').value = '';
}

// ---------- ON PAGE LOAD: Preload Sample Data ----------
window.addEventListener('load', () => {
  sampleData.forEach(item => {
    database.push({
      id:       generateId(),
      name:     item.name,
      email:    item.email,
      category: item.category,
      desc:     item.desc,
      isNew:    false
    });
  });

  updateStats();
  renderTable(database);
  addLog('System initialized with sample data', 'log-add');
  addLog('Redundancy detection is active ✅', 'log-add');
});
