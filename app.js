// 1. Tab Navigation System (Fixes Issues #4, #5, #6)
function showTab(tabId) {
    // Hide all sections
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    // Show the clicked section
    document.getElementById(tabId).classList.add('active');
}

// 2. Text Formatting (Fixes Issue #3)
function formatText(command) {
    document.execCommand(command, false, null);
    document.getElementById('diaryPage').focus();
}

// 3. Diary Page Background Color (Fixes Issue #1)
function changePageColor(color) {
    document.getElementById('diaryPage').style.backgroundColor = color;
}

// 4. Sticker Popup & Insertion System (Fixes Issue #2)
function showStickerMenu() {
    const menu = document.getElementById('stickerMenu');
    menu.classList.toggle('hidden');
}

function addSticker(emoji) {
    const diary = document.getElementById('diaryPage');
    diary.focus();
    
    // Safely inserts sticker text into the editable area
    document.execCommand('insertHTML', false, `<span style="font-size:30px; display:inline-block; padding:2px;" contenteditable="false">${emoji}</span> `);
    
    // Hide menu after selecting
    document.getElementById('stickerMenu').classList.add('hidden');
}

// 5. Image Upload & Display (Fixes Issue #7)
function uploadImage(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const imgHTML = `<br><img src="${e.target.result}" style="max-width:300px; border-radius:12px; margin:10px 0; display:block;" contenteditable="false"><br>`;
            document.getElementById('diaryPage').focus();
            document.execCommand('insertHTML', false, imgHTML);
        }
        reader.readAsDataURL(file);
    }
}

// 6. Tasks & Dynamic Reminders
let tasksCompletedThisMonth = [5, 10, 15, 7, 4, 8, 12];

function addTask() {
    const text = document.getElementById('taskText').value;
    const reminderVal = document.getElementById('reminderTime').value;
    if(!text) return;

    const list = document.getElementById('taskList');
    const li = document.createElement('li');
    li.innerHTML = `
        <span>${text}</span>
        <button onclick="completeTask(this)">Done ✨</button>
    `;
    list.appendChild(li);

    if(reminderVal !== "none") {
        const timeInMs = parseFloat(reminderVal) * 3600000;
        setTimeout(() => {
            try { document.getElementById('alarmSound').play(); } catch(e){}
            alert(`🌸 Reminder Alert! Are you currently working on: "${text}" right now?`);
        }, timeInMs);
    }
    document.getElementById('taskText').value = "";
}

function completeTask(btn) {
    btn.parentElement.style.textDecoration = "line-through";
    btn.parentElement.style.opacity = "0.5";
    tasksCompletedThisMonth[6] += 1; 
    myChart.update();
}

// 7. Chart Initializer
const ctx = document.getElementById('consistencyChart').getContext('2d');
const myChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'This Week'],
        datasets: [{
            label: 'Completed Tasks 🌸',
            data: tasksCompletedThisMonth,
            borderColor: '#ff8b94',
            backgroundColor: 'rgba(255, 139, 148, 0.2)',
            borderWidth: 3,
            tension: 0.3
        }]
    }
});

// 8. Calendar Setup
function saveExam() {
    const date = document.getElementById('examDate').value;
    const note = document.getElementById('examNote').value;
    if(date && note) {
        document.getElementById('calendarDisplay').innerHTML += `<p>🎀 <b>${date}:</b> ${note}</p>`;
    }
}