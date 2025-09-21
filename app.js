const habits = [];

function addHabit(name) {
    if (!name) return;
    habits.push({ name, completed: false });
    renderHabits();
}

function toggleHabit(index) {
    habits[index].completed = !habits[index].completed;
    renderHabits();
}

function removeHabit(index) {
    habits.splice(index, 1);
    renderHabits();
}

function renderHabits() {
    const list = document.getElementById('habit-list');
    list.innerHTML = '';
    habits.forEach((habit, idx) => {
        const item = document.createElement('li');
        item.className = habit.completed ? 'completed' : '';
        item.innerHTML = `
            <span>${habit.name}</span>
            <button onclick="toggleHabit(${idx})">${habit.completed ? 'Undo' : 'Done'}</button>
            <button onclick="removeHabit(${idx})">Remove</button>
        `;
        list.appendChild(item);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    document.body.innerHTML = `
        <div class="container">
            <h1>Habit Tracker</h1>
            <input type="text" id="habit-input" placeholder="Enter new habit" />
            <button id="add-btn">Add Habit</button>
            <ul id="habit-list"></ul>
        </div>
        <style>
            .container { max-width: 400px; margin: 40px auto; padding: 20px; background: #f9f9f9; border-radius: 8px; }
            h1 { text-align: center; }
            input { width: 70%; padding: 8px; margin-right: 8px; }
            button { padding: 8px 12px; margin: 2px; }
            ul { list-style: none; padding: 0; }
            li { display: flex; align-items: center; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #eee; }
            li.completed span { text-decoration: line-through; color: #888; }
        </style>
    `;
    document.getElementById('add-btn').onclick = () => {
        const input = document.getElementById('habit-input');
        addHabit(input.value.trim());
        input.value = '';
    };
    renderHabits();
});

// Expose functions for inline event handlers
window.toggleHabit = toggleHabit;
window.removeHabit = removeHabit;