const photos = [
  {
    src: "front-school.jpg",
    title: "Front of Encina High School",
    category: "campus",
    alt: "Front of Encina High School",
    description:
      "The main entrance at 1400 Bell Street. This image anchors the website because it gives students, families, alumni, and visitors an immediate real view of campus."
  },
  {
    src: "staff.jpg",
    title: "Encina Staff 2025-26",
    category: "campus",
    alt: "Encina staff members",
    description:
      "A staff group photo that supports the professional staff directory and shows the people behind daily school life."
  },
  {
    src: "says-students.jpg",
    title: "Culturally relevant learning",
    category: "students",
    alt: "Students working together in class",
    description:
      "Students collaborating in a classroom setting. This supports the One Encina, Many Voices story and the school's focus on identity, voice, and meaningful academic growth."
  },
  {
    src: "teaching-pathway.jpg",
    title: "Teaching pathway",
    category: "students",
    alt: "Students in a teaching pathway classroom",
    description:
      "Encina students gaining real-world teaching experience through a CTE pathway that connects schoolwork with hands-on community learning."
  },
  {
    src: "students-community.png",
    title: "Students with community partners",
    category: "students",
    alt: "Two Encina students speaking with a community partner",
    description:
      "Students connecting with community partners. The image fits the counseling and college/career portions of the site."
  },
  {
    src: "football.jpg",
    title: "Football team huddle",
    category: "students",
    alt: "Football players holding helmets in a huddle",
    description:
      "Bulldog athletes gather before competition. This image supports the athletics section and year-round sports messaging."
  },
  {
    src: "track.jpg",
    title: "Girls track",
    category: "students",
    alt: "Encina girls track athletes",
    description:
      "Encina track athletes representing Bulldog athletics. It highlights school pride and seasonal sports opportunities."
  },
  {
    src: "art.jpg",
    title: "Student art",
    category: "students",
    alt: "Colorful student art on display",
    description:
      "A display of student artwork, showing the creative side of campus and the school's project-based learning culture."
  },
  {
    src: "classroom-1.jpg",
    title: "Modernized classroom",
    category: "campus",
    alt: "Inside a modernized classroom",
    description:
      "An updated classroom interior with new furniture and a cleaner learning environment, connected to Encina's modernization work."
  },
  {
    src: "rendering-entrance.png",
    title: "New front entrance rendering",
    category: "renderings",
    alt: "Rendering of the front entrance",
    description:
      "Architectural rendering of an updated Encina front entrance, showing how the campus modernization could improve arrival and wayfinding."
  },
  {
    src: "rendering-science.png",
    title: "Science classroom rendering",
    category: "renderings",
    alt: "Rendering of a science classroom",
    description:
      "Rendering of a future science classroom designed for hands-on learning, lab work, and modern STEM instruction."
  },
  {
    src: "rendering-quad.png",
    title: "Quad rendering",
    category: "renderings",
    alt: "Rendering of the quad",
    description:
      "A modernization rendering showing a refreshed student gathering area and improved outdoor campus experience."
  },
  {
    src: "rendering-cafeteria.png",
    title: "Cafeteria rendering",
    category: "renderings",
    alt: "Rendering of the cafeteria",
    description:
      "A rendering of cafeteria improvements that would make daily student spaces more comfortable and current."
  },
  {
    src: "groundbreaking-staff.jpg",
    title: "Groundbreaking ceremony",
    category: "construction",
    alt: "Encina staff at the groundbreaking ceremony",
    description:
      "Staff and district partners mark the start of construction for the new science building and modernization work."
  },
  {
    src: "groundbreaking-students.jpg",
    title: "Students at groundbreaking",
    category: "construction",
    alt: "Students breaking ground on the science building",
    description:
      "Students participate in the science building groundbreaking, showing that the modernization is about future student opportunities."
  },
  {
    src: "aerial-construction.jpg",
    title: "Campus under construction",
    category: "construction",
    alt: "Aerial view under construction",
    description:
      "Aerial progress view of Encina's modernization work. It helps visitors understand the scale of campus improvements."
  },
  {
    src: "construction-tour.jpg",
    title: "Construction pathway tour",
    category: "construction",
    alt: "Students in hard hats touring construction",
    description:
      "Students in the construction pathway tour active campus upgrades, connecting classroom learning to real construction work."
  },
  {
    src: "building-a-framing.jpg",
    title: "Building A interior framing",
    category: "construction",
    alt: "Framing inside Building A",
    description:
      "Interior framing progress in Building A, showing the behind-the-scenes work that supports campus modernization."
  },
  {
    src: "science-building-pour.png",
    title: "Science building foundation",
    category: "construction",
    alt: "Construction at the new science building",
    description:
      "Concrete and foundation progress for the future science building, one of the major modernization features."
  }
];

const staff = [
  ["Najwa Abdulahad", "TCH-CDPT 219 Days"],
  ["Taiba Abdulwahab", "Non-Inst School Aide on Cal 52"],
  ["Jennifer Acero", "Tch-Grad 9/12"],
  ["Faroq Ahmadi", "Sch/Comm Interv Asst 218 Days"],
  ["Sunil Ahmadi", "Sch/Comm Interv Asst 218 Days"],
  ["Ivy Akbari", "High School Secretary II"],
  ["Latifa Akrikar", "TCH-CDPT 219 Days"],
  ["Dhuha Al Zuhairi", "TCH-CDPT 219 Days"],
  ["Laura Alonzo", "Sr Reports & Records 260 Days"],
  ["Ana Anaya", "Tch-Grad 9/12"],
  ["Burke Anderson", "Tch-Grad 9/12"],
  ["Jessica Anderson", "Tch-English Language Dev"],
  ["Farida Ansari", "Inst Asst/Bil-Pashto"],
  ["Nazira Anwari", "Non-Inst School Aide on Cal 52"],
  ["JULIA Arreguin", "Tch-Mod/Severe K/12"],
  ["Kimberly Arrington", "Tch-Grad 9/12"],
  ["Robyn Barbour", "Tch-English Language Dev"],
  ["Kenneth Bell", "Custodian"],
  ["Justice Berumen", "Tch-Grad 9/12"],
  ["Abdul Wares Bigzad", "Inst Asst/Bil-Farsi"],
  ["Ms. Carmen Bohannon", "High School Secretary I"],
  ["Matthew Brimberry", "Tch-Grad 9/12"],
  ["Shelby Bumgarner", "Tch-Grad 9/12"],
  ["Luz Buttelermendozadeyay", "Nutrition Services Worker I"],
  ["Lavaughnna Carter", "TCH-PRE-S 230 Days"],
  ["Jorge Cervantes Lopez", "Tch-Grad 9/12"],
  ["Tony Contreras", "Tch-Grad 9/12"],
  ["Morgan Coulter", "Sch/Comm Interv Asst 218 Days"],
  ["Matthew Cropp", "Tch-Grad 9/12"],
  ["Josh Dennis", "Tch-Grad 9/12"],
  ["Larry Doney", "Tch-Resource Spec K/12"],
  ["Emily Edmond", "Librarian 9-12 on Cal 2"],
  ["Faraji Edwards", "Campus Safety Monitor"],
  ["Trevor Egan", "Tch-Grad 9/12"],
  ["Maren Elliott", "Tch-Grad 9/12"],
  ["Molly Elliott", "Tch-Grad 9/12"],
  ["Zena Essa", "TCH-CDPT 219 Days"],
  ["Seyedmahdi Fazelian", "Inst Asst/Bil-Dari"],
  ["Dominick Ferguson", "Campus Safety Monitor"],
  ["Ivana Flores", "Inst Asst/Bil-Spanish"],
  ["Rudy Garcia", "Tch-Grad 9/12"],
  ["Carter Gray", "Custodian"],
  ["Asmatullah Haqmal", "Inst Asst/Bil-Dari"],
  ["Lori Hashisaka Sato", "High School Admin Specialist"],
  ["Natalia Hendricks", "Tch-Resource Spec K/12"],
  ["Mayra Hernandez", "High School Secretary I"],
  ["Ricky Hollis", "Campus Safety Monitor"],
  ["Matthew Howe", "Tch-Grad 9/12"],
  ["Jessica Hudson", "Tch-Grad 9/12"],
  ["Noor Jamal", "Child Dev Assist-ITPre (Cal20)"],
  ["Masjidi Janbaz", "Inst Asst/Bil-Dari"],
  ["Zohreh Kabirizinatbakhsh", "Instructional Assistant II"],
  ["Sudha Kalabandi", "Tch-Grad 9/12"],
  ["Faezeh Karbassi", "Instructional Assistant II"],
  ["Fatma Kasri", "Non-Inst School Aide on Cal 52"],
  ["Sarabjit Kaur", "Tch-Grad 9/12"],
  ["Sara Kawale", "Counselor-9/12"],
  ["Azadeh Khazaei", "Counselor-9/12"],
  ["Darren Law", "Tch-Voc Educ/ROP 9/12"],
  ["Benito Lugo Chavez", "Lead Custodian"],
  ["Joyce Marchand", "Instructional Assistant II"],
  ["Doris Marroquin", "Instructional Assistant II"],
  ["Omar Marroquin", "School Community Specialist"],
  ["Katey Mauk", "Intermed Clerk Typist (218D)"],
  ["Aldjia Menad", "Inst Asst/Bil-Arabic"],
  ["Olivia Mesecar", "Tch-English Language Dev"],
  ["AJ Meyer", "Tch-Grad 9/12"],
  ["Eli Millan", "Counselor-9/12"],
  ["Kim Minugh", "Tch-Grad 9/12"],
  ["Jawed Mohibzai", "Inst Asst/Bil-Pashto"],
  ["Adriana Morales", "Inst Asst/Bil-Spanish"],
  ["Alexander Muir", "Tch-Resource Spec K/12"],
  ["Nicholas Navasero", "Tch-Grad 9/12"],
  ["Tina Nguyen", "Nutrition Services Worker I"],
  ["Anthony Paramo", "Custodian"],
  ["Danielle Patterson", "Tch-Grad 9/12"],
  ["Charlyn Perea", "Sr Records & Reports 240 Days"],
  ["Larisa Peterson", "School Controller"],
  ["Danilo Poitan", "Custodian"],
  ["Shanelle Polk", "Intermed Clerk Typist (218D)"],
  ["Maysara Qasim", "TCH-CDPT 219 Days"],
  ["Ana Quinonez", "Tch-Grad 9/12"],
  ["Gladis Quintana Garcia", "Tch-Grad 9/12"],
  ["Veronica Ramirez", "College & Career Center Tech"],
  ["Mary Reardon Hackman", "Tch-English Language Dev"],
  ["Erick Reavis", "Tch-Voc Educ/ROP 9/12"],
  ["Fattoum Rebai", "TCH-CDPT 219 Days"],
  ["Cade Redkey", "Tch-Grad 9/12"],
  ["Holli Reich", "Tch-Grad 9/12"],
  ["Natalie Reynoso", "Tch-Grad 9/12"],
  ["Kathy Rhoades", "Intermediate Clerk Typist"],
  ["Joshua Roden-Lowe", "Tch-Grad 9/12"],
  ["Christina Rosales", "Nutrition Services Worker I"],
  ["Khansaa Sabri", "Non-Inst School Aide on Cal 52"],
  ["Yian Saechao Shanks", "TCH-PRE-S 179 Days"],
  ["Yassar Salman", "Vice Principal High School"],
  ["Greta Scholtes", "Principal High School"],
  ["Sameera Sediqi", "NISA (PM No Thursdays)"],
  ["Joshua Senge", "Tch-Grad 9/12"],
  ["Zachariah Sherzad", "Tch-Grad 9/12"],
  ["Marissa Simonson", "Tch-English Language Dev"],
  ["Tara Skinner", "Tch-Resource Spec K/12"],
  ["Michele Speed", "Vice Principal High School"],
  ["Mary Stokke Vides", "Tch-English Language Dev"],
  ["Christopher Tolbert", "High Sch Custodial Supv"],
  ["Gabriel Vargas", "Custodian"],
  ["Brandon Wells", "Tch-Grad 9/12"],
  ["Melissa Wilson", "Tch-Grad 9/12"],
  ["Elaine Woo-Phimmasehn", "Tch-Grad 9/12"],
  ["Yabee Yang", "Tch-Grad 9/12"],
  ["Aly Zoeir", "TCH-CDPT 219 Days"],
  ["Amal Zoeir", "TCH-CDPT 219 Days"],
  ["Perlyn Zuniga", "Nutrition Services Cook"]
];

const schoolCalendarEvents = [
  {
    start: "2026-06-09",
    title: "Last Day of School",
    type: "first-last",
    description: "Last day of the 2025-26 school year."
  },
  {
    start: "2026-06-19",
    title: "Juneteenth Holiday",
    type: "closed",
    description: "All district offices and schools closed."
  },
  {
    start: "2026-07-03",
    title: "July 4 Holiday Observed",
    type: "closed",
    description: "All schools and district offices closed."
  },
  {
    start: "2026-08-13",
    title: "First Day of School",
    type: "first-last",
    description: "First day of the 2026-27 school year."
  },
  {
    start: "2026-09-07",
    title: "Labor Day",
    type: "closed",
    description: "Federal or state holiday. No school."
  },
  {
    start: "2026-10-05",
    title: "No School",
    type: "break",
    description: "School recess or local holiday."
  },
  {
    start: "2026-11-11",
    title: "Veterans Day",
    type: "closed",
    description: "Federal or state holiday. No school."
  },
  {
    start: "2026-11-12",
    end: "2026-11-13",
    title: "No School",
    type: "break",
    description: "School recess or local holiday."
  },
  {
    start: "2026-11-23",
    end: "2026-11-27",
    title: "Thanksgiving Break",
    type: "break",
    description: "No school for Thanksgiving Break."
  },
  {
    start: "2026-11-26",
    title: "Thanksgiving Day",
    type: "closed",
    description: "Federal or state holiday. No school."
  },
  {
    start: "2026-12-21",
    end: "2027-01-04",
    title: "Winter Break",
    type: "break",
    description: "No school for Winter Break."
  },
  {
    start: "2026-12-25",
    title: "Christmas Day",
    type: "closed",
    description: "Federal or state holiday. No school."
  },
  {
    start: "2027-01-01",
    title: "New Year's Day",
    type: "closed",
    description: "Federal or state holiday. No school."
  },
  {
    start: "2027-01-18",
    title: "Martin Luther King Jr. Day",
    type: "closed",
    description: "Federal or state holiday. No school."
  },
  {
    start: "2027-02-15",
    end: "2027-02-19",
    title: "Presidents' Week Break",
    type: "break",
    description: "No school for Presidents' Week Break."
  },
  {
    start: "2027-02-15",
    title: "Presidents' Day",
    type: "closed",
    description: "Federal or state holiday. No school."
  },
  {
    start: "2027-02-16",
    title: "Lincoln's Birthday Observed",
    type: "closed",
    description: "Observed holiday. No school."
  },
  {
    start: "2027-03-22",
    end: "2027-03-26",
    title: "Spring Break",
    type: "break",
    description: "No school for Spring Break."
  },
  {
    start: "2027-04-23",
    title: "No School",
    type: "break",
    description: "School recess or local holiday."
  },
  {
    start: "2027-05-31",
    title: "Memorial Day",
    type: "closed",
    description: "Federal or state holiday. No school."
  },
  {
    start: "2027-06-08",
    title: "Last Day of School",
    type: "first-last",
    description: "Last day of the 2026-27 school year."
  }
];

const calendarStart = { year: 2026, month: 5 };
const calendarEnd = { year: 2027, month: 5 };
const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const monthFormatter = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" });
const dayFormatter = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" });

const categoryNames = {
  campus: "Campus",
  students: "Students",
  construction: "Construction",
  renderings: "Renderings"
};

const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#site-nav");
const galleryGrid = document.querySelector("#galleryGrid");
const filterButtons = document.querySelectorAll(".filter-button");
const tabButtons = document.querySelectorAll(".tab-button");
const searchInput = document.querySelector("#siteSearch");
const clearSearch = document.querySelector("#clearSearch");
const searchToast = document.querySelector("#searchToast");
const staffSearch = document.querySelector("#staffSearch");
const staffGrid = document.querySelector("#staffGrid");
const staffCount = document.querySelector("#staffCount");
const photoModal = document.querySelector("#photoModal");
const modalImage = document.querySelector("#modalImage");
const modalCategory = document.querySelector("#modalCategory");
const modalTitle = document.querySelector("#modalTitle");
const modalDescription = document.querySelector("#modalDescription");
const schoolCalendar = document.querySelector("#schoolCalendar");
const calendarEventList = document.querySelector("#calendarEventList");
const calendarPrev = document.querySelector("#calendarPrev");
const calendarNext = document.querySelector("#calendarNext");
const calendarToday = document.querySelector("#calendarToday");

function closeMenu() {
  navLinks?.classList.remove("is-open");
  menuToggle?.setAttribute("aria-expanded", "false");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
    return entities[character];
  });
}

function renderGallery(filter = "all") {
  if (!galleryGrid) return;
  const selected = filter === "all" ? photos : photos.filter((photo) => photo.category === filter);
  galleryGrid.innerHTML = selected
    .map(
      (photo, index) => `
      <article class="photo-card" data-search-item="${escapeHtml(`${photo.title} ${categoryNames[photo.category]} ${photo.alt} ${photo.description}`)}">
        <button type="button" data-photo-index="${photos.indexOf(photo)}" aria-label="Open details for ${escapeHtml(photo.title)}">
          <figure>
            <img loading="lazy" src="assets/photos/${photo.src}" alt="${escapeHtml(photo.alt)}" />
            <figcaption>
              <strong>${escapeHtml(photo.title)}</strong>
              <span>${escapeHtml(categoryNames[photo.category])}</span>
            </figcaption>
          </figure>
        </button>
      </article>
    `
    )
    .join("");
}

function renderStaff(query = "") {
  if (!staffGrid) return;
  const normalized = query.trim().toLowerCase();
  const selected = staff.filter(([name, role]) => `${name} ${role}`.toLowerCase().includes(normalized));
  staffGrid.innerHTML = selected
    .map(
      ([name, role]) => `
      <article class="staff-card" data-search-item="${escapeHtml(`${name} ${role}`)}">
        <strong>${escapeHtml(name)}</strong>
        <span>${escapeHtml(role)}</span>
      </article>
    `
    )
    .join("");
  if (staffCount) staffCount.textContent = `Showing ${selected.length} of ${staff.length}`;
}

function toLocalDate(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day, 12);
}

function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function toMonthKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function eventRangeLabel(event) {
  const start = dayFormatter.format(toLocalDate(event.start));
  if (!event.end || event.end === event.start) return start;
  return `${start} - ${dayFormatter.format(toLocalDate(event.end))}`;
}

function eventsForDate(dateKey) {
  const date = toLocalDate(dateKey);
  return schoolCalendarEvents.filter((event) => {
    const start = toLocalDate(event.start);
    const end = toLocalDate(event.end || event.start);
    return date >= start && date <= end;
  });
}

function eventClass(events) {
  if (events.some((event) => event.type === "first-last")) return "first-last";
  if (events.some((event) => event.type === "closed")) return "closed";
  if (events.some((event) => event.type === "break")) return "break";
  return "event";
}

function buildMonthDate(year, month) {
  return new Date(year, month, 1, 12);
}

function renderCalendar() {
  if (!schoolCalendar) return;

  const today = new Date();
  const todayKey = toDateKey(today);
  const monthSections = [];

  for (
    let date = buildMonthDate(calendarStart.year, calendarStart.month);
    date <= buildMonthDate(calendarEnd.year, calendarEnd.month);
    date = buildMonthDate(date.getFullYear(), date.getMonth() + 1)
  ) {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1, 12).getDay();
    const daysInMonth = new Date(year, month + 1, 0, 12).getDate();
    const cells = [];

    for (let index = 0; index < firstDay; index += 1) {
      cells.push('<div class="calendar-day is-empty" aria-hidden="true"></div>');
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const dateKey = toDateKey(new Date(year, month, day, 12));
      const events = eventsForDate(dateKey);
      const classes = ["calendar-day"];
      if (dateKey === todayKey) classes.push("is-today");
      if (events.length) classes.push(`has-${eventClass(events)}`);

      const labels = events
        .slice(0, 2)
        .map((event) => `<span>${escapeHtml(event.title)}</span>`)
        .join("");
      const more = events.length > 2 ? `<span>+${events.length - 2} more</span>` : "";

      cells.push(`
        <button class="${classes.join(" ")}" type="button" data-date="${dateKey}" data-search-item="${escapeHtml(`${dateKey} ${events.map((event) => event.title).join(" ")}`)}">
          <strong>${day}</strong>
          ${labels}${more}
        </button>
      `);
    }

    monthSections.push(`
      <section class="calendar-month" data-month="${toMonthKey(date)}" aria-label="${monthFormatter.format(date)}">
        <header>
          <h3>${monthFormatter.format(date)}</h3>
          <span>${year === 2026 ? "2026-27 transition" : "2026-27 school year"}</span>
        </header>
        <div class="calendar-weekdays">${dayNames.map((day) => `<span>${day}</span>`).join("")}</div>
        <div class="calendar-grid">${cells.join("")}</div>
      </section>
    `);
  }

  schoolCalendar.innerHTML = monthSections.join("");
  renderCalendarEvents();
  scrollCalendarToCurrentMonth(false);
}

function renderCalendarEvents(selectedDateKey = "") {
  if (!calendarEventList) return;
  const selectedEvents = selectedDateKey ? eventsForDate(selectedDateKey) : schoolCalendarEvents;
  const emptyCopy = selectedDateKey
    ? `<p>No highlighted event for ${escapeHtml(dayFormatter.format(toLocalDate(selectedDateKey)))}.</p>`
    : "<p>No highlighted events.</p>";

  calendarEventList.innerHTML = selectedEvents.length
    ? selectedEvents
        .map(
          (event) => `
          <article class="calendar-list-item ${escapeHtml(event.type)}" data-search-item="${escapeHtml(`${event.title} ${event.description} ${eventRangeLabel(event)}`)}">
            <span>${escapeHtml(eventRangeLabel(event))}</span>
            <strong>${escapeHtml(event.title)}</strong>
            <p>${escapeHtml(event.description)}</p>
          </article>
        `
        )
        .join("")
    : emptyCopy;
}

function scrollCalendarByMonth(direction) {
  if (!schoolCalendar) return;
  const month = schoolCalendar.querySelector(".calendar-month");
  const amount = month ? month.getBoundingClientRect().height + 18 : 460;
  schoolCalendar.scrollBy({ top: amount * direction, behavior: "smooth" });
}

function scrollCalendarToCurrentMonth(smooth = true) {
  if (!schoolCalendar) return;
  const now = new Date();
  const currentMonth = schoolCalendar.querySelector(`[data-month="${toMonthKey(now)}"]`);
  const fallback = schoolCalendar.querySelector("[data-month]");
  const target = currentMonth || fallback;
  if (target) {
    schoolCalendar.scrollTo({
      top: target.offsetTop - schoolCalendar.offsetTop,
      behavior: smooth ? "smooth" : "auto"
    });
  }
}

function updateSearch(query) {
  const normalized = query.trim().toLowerCase();
  const items = Array.from(document.querySelectorAll("[data-search-item]"));
  let matches = 0;

  items.forEach((item) => {
    const text = `${item.textContent} ${item.dataset.searchItem || ""}`.toLowerCase();
    const isMatch = !normalized || text.includes(normalized);
    item.classList.toggle("is-hidden-by-search", !isMatch);
    if (isMatch) matches += 1;
  });

  document.querySelectorAll("[data-search-block]").forEach((block) => {
    const searchable = block.querySelectorAll("[data-search-item]");
    const visible = block.querySelectorAll("[data-search-item]:not(.is-hidden-by-search)");
    block.classList.toggle("is-hidden-by-search", Boolean(normalized) && searchable.length > 0 && visible.length === 0);
  });

  if (searchToast) {
    if (normalized) {
      searchToast.hidden = false;
      searchToast.textContent = `${matches} matching item${matches === 1 ? "" : "s"} for "${query.trim()}"`;
    } else {
      searchToast.hidden = true;
      searchToast.textContent = "";
    }
  }
}

function openPhotoModal(photo) {
  if (!photoModal || !modalImage || !modalTitle || !modalDescription || !modalCategory) return;
  modalImage.src = `assets/photos/${photo.src}`;
  modalImage.alt = photo.alt;
  modalCategory.textContent = categoryNames[photo.category];
  modalTitle.textContent = photo.title;
  modalDescription.textContent = photo.description;
  photoModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closePhotoModal() {
  if (!photoModal) return;
  photoModal.hidden = true;
  document.body.style.overflow = "";
}

window.addEventListener("hashchange", closeMenu);

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks?.classList.toggle("is-open") ?? false;
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    tabButtons.forEach((item) => {
      item.classList.remove("is-active");
      item.setAttribute("aria-selected", "false");
    });
    document.querySelectorAll(".schedule-panel").forEach((panel) => panel.classList.remove("is-active"));
    button.classList.add("is-active");
    button.setAttribute("aria-selected", "true");
    document.querySelector(`#${button.dataset.panel}`)?.classList.add("is-active");
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => {
      item.classList.remove("is-active");
      item.setAttribute("aria-selected", "false");
    });
    button.classList.add("is-active");
    button.setAttribute("aria-selected", "true");
    renderGallery(button.dataset.filter);
    if (searchInput?.value) updateSearch(searchInput.value);
  });
});

galleryGrid?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-photo-index]");
  if (!button) return;
  const photo = photos[Number(button.dataset.photoIndex)];
  if (photo) openPhotoModal(photo);
});

document.querySelectorAll("[data-close-modal]").forEach((item) => item.addEventListener("click", closePhotoModal));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closePhotoModal();
});

searchInput?.addEventListener("input", () => updateSearch(searchInput.value));
clearSearch?.addEventListener("click", () => {
  if (!searchInput) return;
  searchInput.value = "";
  updateSearch("");
  searchInput.focus();
});

staffSearch?.addEventListener("input", () => renderStaff(staffSearch.value));
calendarPrev?.addEventListener("click", () => scrollCalendarByMonth(-1));
calendarNext?.addEventListener("click", () => scrollCalendarByMonth(1));
calendarToday?.addEventListener("click", () => scrollCalendarToCurrentMonth(true));
schoolCalendar?.addEventListener("click", (event) => {
  const day = event.target.closest("[data-date]");
  if (!day) return;
  schoolCalendar.querySelectorAll(".calendar-day.is-selected").forEach((item) => item.classList.remove("is-selected"));
  day.classList.add("is-selected");
  renderCalendarEvents(day.dataset.date);
});

renderCalendar();
renderGallery();
renderStaff();

function initIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initIcons);
} else {
  initIcons();
}
