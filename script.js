const STORAGE_KEY = "skillBridgeNormal";

const state = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
    profile: {
        name: "",
        email: "",
        course: "",
        academic: "",
        interests: "",
        bio: ""
    },
    teach: [],
    learn: [],
    goals: [],
    activities: []
};

const community = [
    {
        name: "Arun Kumar",
        course: "B.Tech Computer Science",
        skills: [["Python", "Programming"], ["Excel", "Other"]]
    },
    {
        name: "Priya S",
        course: "B.Des",
        skills: [["Figma", "Design"], ["Graphic Design", "Design"]]
    },
    {
        name: "Karthik R",
        course: "B.Tech IT",
        skills: [["Java", "Programming"], ["Public Speaking", "Communication"]]
    },
    {
        name: "Meena V",
        course: "MBA",
        skills: [["Digital Marketing", "Marketing"], ["Content Writing", "Writing"]]
    },
    {
        name: "Rahul M",
        course: "BCA",
        skills: [["JavaScript", "Programming"], ["Video Editing", "Design"]]
    }
];

const pages = {
    dashboard: "Good to see you!",
    profile: "Your profile",
    skills: "Your skills",
    goals: "Your learning goals",
    activities: "Your learning journal",
    discover: "Meet your community"
};

function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    renderAll();
}

function openPage(pageName) {
    const button = document.querySelector(`[data-page="${pageName}"]`);

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.querySelectorAll(".nav-item").forEach(item => {
        item.classList.remove("active");
    });

    document.getElementById(pageName).classList.add("active");

    if (button) {
        button.classList.add("active");
    }

    document.getElementById("pageTitle").textContent = pages[pageName];

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function loadProfile() {
    const profile = state.profile;

    document.getElementById("profileName").value = profile.name;
    document.getElementById("profileEmail").value = profile.email;
    document.getElementById("profileCourse").value = profile.course;
    document.getElementById("profileAcademic").value = profile.academic;
    document.getElementById("profileInterests").value = profile.interests;
    document.getElementById("profileBio").value = profile.bio;

    const displayName = profile.name || "Student";

    document.getElementById("headerName").textContent = displayName;
    document.getElementById("avatar").textContent =
        displayName.charAt(0).toUpperCase();
}

function saveProfile() {
    state.profile.name = document.getElementById("profileName").value.trim();
    state.profile.email = document.getElementById("profileEmail").value.trim();
    state.profile.course = document.getElementById("profileCourse").value.trim();
    state.profile.academic =
        document.getElementById("profileAcademic").value.trim();
    state.profile.interests =
        document.getElementById("profileInterests").value.trim();
    state.profile.bio = document.getElementById("profileBio").value.trim();

    document.getElementById("profileMessage").textContent = "Saved ✓";

    saveState();
}

function addSkill(type) {
    const skillInput = document.getElementById(`${type}Skill`);
    const categoryInput = document.getElementById(`${type}Category`);

    const name = skillInput.value.trim();
    const category = categoryInput.value.trim() || "Other";

    if (!name) {
        alert("Please enter a skill.");
        return;
    }

    state[type].push({
        name: name,
        category: category
    });

    skillInput.value = "";
    categoryInput.value = "";

    saveState();
}

function removeSkill(type, index) {
    state[type].splice(index, 1);
    saveState();
}

function renderSkills() {
    renderSkillList("teach", "teachingList");
    renderSkillList("learn", "learningList");
}

function renderSkillList(type, elementId) {
    const container = document.getElementById(elementId);

    container.innerHTML = "";

    if (state[type].length === 0) {
        container.innerHTML =
            '<p class="empty">Nothing added yet.</p>';
        return;
    }

    state[type].forEach((skill, index) => {
        const row = document.createElement("div");

        row.className = "skill-row";

        row.innerHTML = `
            <span>
                <strong>${escapeHTML(skill.name)}</strong>
                <span class="tag">${escapeHTML(skill.category)}</span>
            </span>
            <button class="delete">Remove</button>
        `;

        row.querySelector(".delete").addEventListener("click", () => {
            removeSkill(type, index);
        });

        container.appendChild(row);
    });
}

function addGoal() {
    const name = document.getElementById("goalName").value.trim();
    const skill = document.getElementById("goalSkill").value.trim();
    const date = document.getElementById("goalDate").value;

    if (!name || !skill) {
        alert("Enter a goal name and skill.");
        return;
    }

    state.goals.push({
        name: name,
        skill: skill,
        date: date,
        progress: 0
    });

    document.getElementById("goalName").value = "";
    document.getElementById("goalSkill").value = "";
    document.getElementById("goalDate").value = "";

    saveState();
}

function updateGoal(index, progress) {
    state.goals[index].progress = Number(progress);
    saveState();
}

function removeGoal(index) {
    state.goals.splice(index, 1);
    saveState();
}

function renderGoals() {
    const container = document.getElementById("goalsList");

    container.innerHTML = "";

    if (state.goals.length === 0) {
        container.innerHTML =
            '<div class="card"><p class="empty">Create your first learning goal above.</p></div>';
        return;
    }

    state.goals.forEach((goal, index) => {
        const card = document.createElement("div");

        card.className = "goal-card";

        card.innerHTML = `
            <div class="goal-top">
                <div>
                    <h3>${escapeHTML(goal.name)}</h3>
                    <small>
                        ${escapeHTML(goal.skill)} •
                        ${goal.date || "No target date"}
                    </small>
                </div>
                <span class="percent">${goal.progress}%</span>
            </div>

            <div class="goal-bar">
                <div style="width:${goal.progress}%"></div>
            </div>

            <input
                class="goal-slider"
                type="range"
                min="0"
                max="100"
                value="${goal.progress}"
            >

            <button class="delete">Remove goal</button>
        `;

        card.querySelector(".goal-slider").addEventListener("change", event => {
            updateGoal(index, event.target.value);
        });

        card.querySelector(".delete").addEventListener("click", () => {
            removeGoal(index);
        });

        container.appendChild(card);
    });
}

function addActivity() {
    const skill = document.getElementById("activitySkill").value.trim();
    const type = document.getElementById("activityType").value;
    const date =
        document.getElementById("activityDate").value ||
        new Date().toISOString().slice(0, 10);
    const duration =
        Number(document.getElementById("activityDuration").value) || 0;
    const description =
        document.getElementById("activityDescription").value.trim();

    if (!skill || !description) {
        alert("Enter the skill and activity description.");
        return;
    }

    state.activities.unshift({
        skill: skill,
        type: type,
        date: date,
        duration: duration,
        description: description
    });

    document.getElementById("activitySkill").value = "";
    document.getElementById("activityDuration").value = "";
    document.getElementById("activityDescription").value = "";

    saveState();
}

function removeActivity(index) {
    state.activities.splice(index, 1);
    saveState();
}

function renderActivities() {
    const container = document.getElementById("activitiesList");

    container.innerHTML = "";

    if (state.activities.length === 0) {
        container.innerHTML =
            '<div class="card"><p class="empty">No activities recorded yet.</p></div>';
        return;
    }

    state.activities.forEach((activity, index) => {
        const card = document.createElement("div");

        card.className = "card activity-card";

        card.innerHTML = `
            <div>
                <h3>${escapeHTML(activity.skill)}</h3>
                <p>${escapeHTML(activity.description)}</p>
                <small>
                    ${activity.date} • ${escapeHTML(activity.type)} •
                    ${activity.duration} minutes
                </small>
            </div>
            <button class="delete">Remove</button>
        `;

        card.querySelector(".delete").addEventListener("click", () => {
            removeActivity(index);
        });

        container.appendChild(card);
    });
}

function searchCommunity() {
    const text =
        document.getElementById("search").value.trim().toLowerCase();
    const category = document.getElementById("category").value;

    const filtered = community.filter(person => {
        const nameMatch = person.name.toLowerCase().includes(text);

        const skillMatch = person.skills.some(skill =>
            skill[0].toLowerCase().includes(text)
        );

        const categoryMatch =
            !category ||
            person.skills.some(skill => skill[1] === category);

        return (nameMatch || skillMatch) && categoryMatch;
    });

    renderCommunity(filtered);
}

function renderCommunity(list) {
    const container = document.getElementById("communityList");

    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML =
            '<div class="card"><p class="empty">No matching members found.</p></div>';
        return;
    }

    list.forEach(person => {
        const card = document.createElement("div");

        card.className = "person";

        const tags = person.skills.map(skill =>
            `<span class="tag">${escapeHTML(skill[0])}</span>`
        ).join("");

        card.innerHTML = `
            <div class="person-head">
                <div class="person-avatar">
                    ${escapeHTML(person.name.charAt(0))}
                </div>
                <div>
                    <h3>${escapeHTML(person.name)}</h3>
                    <small>${escapeHTML(person.course)}</small>
                </div>
            </div>

            <div class="tags">${tags}</div>
        `;

        container.appendChild(card);
    });
}

function calculateProgress() {
    if (state.goals.length === 0) {
        return 0;
    }

    const total = state.goals.reduce(
        (sum, goal) => sum + goal.progress,
        0
    );

    return Math.round(total / state.goals.length);
}

function renderDashboard() {
    document.getElementById("teachCount").textContent =
        state.teach.length;

    document.getElementById("learnCount").textContent =
        state.learn.length;

    document.getElementById("goalCount").textContent =
        state.goals.length;

    document.getElementById("activityCount").textContent =
        state.activities.length;

    const progress = calculateProgress();

    document.getElementById("progressText").textContent =
        `${progress}%`;

    document.getElementById("progressBar").style.width =
        `${progress}%`;

    let suggestion =
        "Add a skill you can teach to start building your profile.";

    if (state.teach.length && !state.learn.length) {
        suggestion =
            "Great! Now add a skill you want to learn.";
    }

    if (state.learn.length && !state.goals.length) {
        suggestion =
            "Choose one learning skill and turn it into a goal.";
    }

    if (state.goals.length && !state.activities.length) {
        suggestion =
            "Record your first learning activity today.";
    }

    if (state.goals.length && state.activities.length) {
        suggestion =
            "Keep going! Small, regular learning adds up.";
    }

    document.getElementById("suggestion").textContent =
        suggestion;

    renderDashboardGoals();
    renderDashboardActivities();
}

function renderDashboardGoals() {
    const container = document.getElementById("dashboardGoals");

    container.innerHTML = "";

    if (state.goals.length === 0) {
        container.innerHTML =
            '<p class="empty">No goals yet.</p>';
        return;
    }

    state.goals.slice(0, 4).forEach(goal => {
        container.innerHTML += `
            <div class="row">
                <span>${escapeHTML(goal.name)}</span>
                <strong>${goal.progress}%</strong>
            </div>
        `;
    });
}

function renderDashboardActivities() {
    const container =
        document.getElementById("dashboardActivities");

    container.innerHTML = "";

    if (state.activities.length === 0) {
        container.innerHTML =
            '<p class="empty">No activities yet.</p>';
        return;
    }

    state.activities.slice(0, 4).forEach(activity => {
        container.innerHTML += `
            <div class="row">
                <span>${escapeHTML(activity.skill)}</span>
                <small>${activity.date}</small>
            </div>
        `;
    });
}

function escapeHTML(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

function renderAll() {
    loadProfile();
    renderSkills();
    renderGoals();
    renderActivities();
    renderDashboard();
    searchCommunity();
}

document.querySelectorAll(".nav-item").forEach(button => {
    button.addEventListener("click", () => {
        openPage(button.dataset.page);
    });
});

document.querySelectorAll("[data-open]").forEach(button => {
    button.addEventListener("click", () => {
        openPage(button.dataset.open);
    });
});

document.getElementById("manageSkills").addEventListener("click", () => {
    openPage("skills");
});

document.getElementById("saveProfile").addEventListener("click", saveProfile);

document.getElementById("addTeach").addEventListener("click", () => {
    addSkill("teach");
});

document.getElementById("addLearn").addEventListener("click", () => {
    addSkill("learn");
});

document.getElementById("addGoal").addEventListener("click", addGoal);

document.getElementById("addActivity").addEventListener(
    "click",
    addActivity
);

document.getElementById("search").addEventListener(
    "input",
    searchCommunity
);

document.getElementById("category").addEventListener(
    "change",
    searchCommunity
);

document.getElementById("activityDate").value =
    new Date().toISOString().slice(0, 10);

renderAll();
