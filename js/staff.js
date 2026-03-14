/* ============================================================
   CHOMPUVORN BUDDHIST HIGH SCHOOL — Staff Data
   ============================================================ */

const STAFF_DATA = {

  director: {
    name:    "Ven. Hok Savann",
    nameKh:  "ព្រះ ហុក សាវ៉ាន់",
    role:    "School Director",
    subject: "Dharma & School Leadership",
    emoji:   "🧘"
  },

  officers: [
    {
      name:    "Mr. Pich Sopheak",
      nameKh:  "លោក ពេជ្រ សុភក្តិ",
      role:    "Vice Director",
      subject: "Academic Affairs & Curriculum",
      emoji:   "📋"
    },
    {
      name:    "Mr. Dara Kosal",
      nameKh:  "លោក ដារ៉ា កុសល",
      role:    "Head of Administration",
      subject: "Operations & Student Affairs",
      emoji:   "🗂️"
    },
    {
      name:    "Mrs. Sreymom Chan",
      nameKh:  "លោកស្រី ស្រីម៉ូម ចន្ទ",
      role:    "Accountant Officer",
      subject: "Finance & Budget Management",
      emoji:   "💼"
    }
  ],

  teachers: [
    {
      name:    "Mr. Bunna Rith",
      nameKh:  "លោក បុណ្ណ រិទ្ធ",
      role:    "Teacher",
      subject: "Khmer Literature & Poetry",
      emoji:   "📖"
    },
    {
      name:    "Mr. Vichea Meng",
      nameKh:  "លោក វិជ្ជា មេង",
      role:    "Teacher",
      subject: "Mathematics & Logic",
      emoji:   "📐"
    },
    {
      name:    "Mrs. Channary Lim",
      nameKh:  "លោកស្រី ចន្ទនារី លីម",
      role:    "Teacher",
      subject: "Biology & Natural Science",
      emoji:   "🌿"
    },
    {
      name:    "Mr. Sokha Pov",
      nameKh:  "លោក សុខា ផ្លូ",
      role:    "Teacher",
      subject: "Physics & Chemistry",
      emoji:   "⚗️"
    },
    {
      name:    "Ven. Tith Panno",
      nameKh:  "ព្រះ តិត បណ្ណ",
      role:    "Teacher",
      subject: "Pali & Buddhist Studies",
      emoji:   "📿"
    },
    {
      name:    "Mrs. Bopha Keo",
      nameKh:  "លោកស្រី បូផា កែ",
      role:    "Teacher",
      subject: "History & Social Studies",
      emoji:   "🗺️"
    },
    {
      name:    "Mr. Ratanak Him",
      nameKh:  "លោក រតនៈ ហ៊ីម",
      role:    "Teacher",
      subject: "English Language",
      emoji:   "🌐"
    },
    {
      name:    "Mrs. Pisey Noun",
      nameKh:  "លោកស្រី ពិសី នូន",
      role:    "Teacher",
      subject: "Arts & Traditional Music",
      emoji:   "🎨"
    }
  ]
};


/* ── RENDER MANAGEMENT SECTION ───────────────────────────── */
function renderManagement() {

  // Director
  const dirEl = document.getElementById('directorBlock');
  if (dirEl) {
    const d = STAFF_DATA.director;
    dirEl.innerHTML = `
      <div class="director-card fade-in">
        <div class="staff-avatar">${d.emoji}</div>
        <span class="role-badge director">${d.role}</span>
        <div class="staff-name">${d.name}</div>
        <div class="staff-name-kh">${d.nameKh}</div>
        <div class="staff-subject">${d.subject}</div>
      </div>`;
  }

  // Officers
  const offEl = document.getElementById('officersGrid');
  if (offEl) {
    offEl.innerHTML = STAFF_DATA.officers.map((o, i) => `
      <div class="staff-card fade-in" style="transition-delay:${i * 0.1}s">
        <div class="staff-avatar">${o.emoji}</div>
        <span class="role-badge officer">${o.role}</span>
        <div class="staff-name">${o.name}</div>
        <div class="staff-name-kh">${o.nameKh}</div>
        <div class="staff-subject">${o.subject}</div>
      </div>`).join('');
  }

  // Teachers
  const tchEl = document.getElementById('teachersGrid');
  if (tchEl) {
    tchEl.innerHTML = STAFF_DATA.teachers.map((t, i) => `
      <div class="staff-card teacher fade-in" style="transition-delay:${i * 0.07}s">
        <div class="staff-avatar">${t.emoji}</div>
        <span class="role-badge teacher">${t.role}</span>
        <div class="staff-name">${t.name}</div>
        <div class="staff-name-kh">${t.nameKh}</div>
        <div class="staff-subject">${t.subject}</div>
      </div>`).join('');
  }

  // Re-observe newly rendered fade-in elements
  document.querySelectorAll('.fade-in:not(.visible)').forEach(el => {
    fadeObserver.observe(el);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderManagement();
});
