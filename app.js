const COMPLETION_STORAGE_KEY = "athlete-dashboard:exercise-completion:v1";
const BOOKINGS_STORAGE_KEY = "athlete-dashboard:lesson-bookings:v1";
const ACTIVITY_STORAGE_KEY = "athlete-dashboard:activity-feed:v1";

const storage = typeof window !== "undefined" && window.localStorage
  ? window.localStorage
  : {
      getItem: () => null,
      setItem: () => undefined,
      removeItem: () => undefined,
    };

const athleteProfile = {
  name: "Jordan Miles",
  sport: "400m Sprinter",
  primaryCoach: "Elena Ruiz",
  consistency: 0.84,
  trainingStreak: 12,
};

const plans = [
  {
    id: "strength-foundation",
    title: "Strength Foundation (Phase 1)",
    status: "in-progress",
    focus: "Power development & acceleration positioning",
    trainer: "Elena Ruiz",
    startDate: "2025-10-06",
    endDate: "2025-11-02",
    tags: ["strength", "power"],
    intensity: "4 sessions / week",
    exercises: [
      {
        id: "sf-1",
        name: "Back Squat",
        details: "4 × 6 @ 75% 1RM",
        day: "Mon",
        type: "strength",
      },
      {
        id: "sf-2",
        name: "Romanian Deadlift",
        details: "3 × 8 @ 65% 1RM",
        day: "Mon",
        type: "strength",
      },
      {
        id: "sf-3",
        name: "Resisted Sprints",
        details: "3 × 40m w/ 15% load",
        day: "Tue",
        type: "speed",
      },
      {
        id: "sf-4",
        name: "Single-Leg Step Ups",
        details: "3 × 10 each leg",
        day: "Wed",
        type: "strength",
      },
      {
        id: "sf-5",
        name: "Core Stability Circuit",
        details: "3 rounds · 45s on / 15s off",
        day: "Thu",
        type: "conditioning",
      },
      {
        id: "sf-6",
        name: "Contrast Training",
        details: "Back squat → jump squat combo",
        day: "Fri",
        type: "power",
      },
    ],
    milestones: [
      {
        id: "sf-m1",
        label: "Power output",
        goal: "+8%",
        progress: 0.62,
      },
      {
        id: "sf-m2",
        label: "Core stability",
        goal: "+20s hold",
        progress: 0.48,
      },
    ],
    lessons: [
      {
        id: "sf-lesson-1",
        date: "2025-10-18T09:00",
        focus: "Squat mechanics check",
        status: "confirmed",
        format: "In person",
      },
      {
        id: "sf-lesson-2",
        date: "2025-10-25T09:00",
        focus: "Acceleration review",
        status: "pending",
        format: "Virtual",
      },
    ],
    slots: [
      {
        id: "slot-sf-1",
        start: "2025-10-28T09:00",
        duration: 60,
        trainer: "Elena Ruiz",
        format: "in-person",
        focus: "technique",
        badge: "Coach pick",
      },
      {
        id: "slot-sf-2",
        start: "2025-10-29T17:30",
        duration: 45,
        trainer: "Elena Ruiz",
        format: "virtual",
        focus: "strategy",
      },
      {
        id: "slot-sf-3",
        start: "2025-11-01T10:30",
        duration: 50,
        trainer: "Elena Ruiz",
        format: "in-person",
        focus: "mobility",
        badge: "Popular",
      },
    ],
  },
  {
    id: "speed-power",
    title: "Speed & Power Microcycle",
    status: "in-progress",
    focus: "Top speed mechanics & rhythm",
    trainer: "Marcus Chen",
    startDate: "2025-10-03",
    endDate: "2025-10-24",
    tags: ["speed", "conditioning"],
    intensity: "3 sessions / week",
    exercises: [
      {
        id: "sp-1",
        name: "Acceleration Ladder",
        details: "6 × 30m build ups",
        day: "Mon",
        type: "speed",
      },
      {
        id: "sp-2",
        name: "Resisted Sprint",
        details: "4 × 40m sled at 15%",
        day: "Tue",
        type: "speed",
      },
      {
        id: "sp-3",
        name: "Contrast Plyometrics",
        details: "Depth jump → 20m sprint",
        day: "Wed",
        type: "power",
      },
      {
        id: "sp-4",
        name: "Tempo 200s",
        details: "5 × 200m @ 70%",
        day: "Fri",
        type: "conditioning",
      },
      {
        id: "sp-5",
        name: "Mobility Reset",
        details: "12 min hips & ankles",
        day: "Sun",
        type: "mobility",
      },
    ],
    milestones: [
      {
        id: "sp-m1",
        label: "Max velocity",
        goal: "10.8 m/s",
        progress: 0.52,
      },
      {
        id: "sp-m2",
        label: "Cadence efficiency",
        goal: "+6%",
        progress: 0.44,
      },
    ],
    lessons: [
      {
        id: "sp-lesson-1",
        date: "2025-10-20T15:00",
        focus: "Top speed video review",
        status: "confirmed",
        format: "Virtual",
      },
    ],
    slots: [
      {
        id: "slot-sp-1",
        start: "2025-10-22T08:30",
        duration: 50,
        trainer: "Marcus Chen",
        format: "virtual",
        focus: "technique",
      },
      {
        id: "slot-sp-2",
        start: "2025-10-23T16:00",
        duration: 60,
        trainer: "Marcus Chen",
        format: "in-person",
        focus: "conditioning",
        badge: "New",
      },
    ],
  },
  {
    id: "race-prep",
    title: "Championship Race Prep",
    status: "upcoming",
    focus: "Race modeling & taper",
    trainer: "Elena Ruiz",
    startDate: "2025-11-10",
    endDate: "2025-12-01",
    tags: ["race", "taper"],
    intensity: "3 sessions / week",
    exercises: [
      {
        id: "rp-1",
        name: "Block starts",
        details: "8 starts · rest 3 min",
        day: "Mon",
        type: "speed",
      },
      {
        id: "rp-2",
        name: "Race modeling 350m",
        details: "2 reps @ goal pace",
        day: "Wed",
        type: "conditioning",
      },
      {
        id: "rp-3",
        name: "Yoga recovery",
        details: "45 min guided session",
        day: "Thu",
        type: "mobility",
      },
    ],
    milestones: [
      {
        id: "rp-m1",
        label: "Race rehearsal",
        goal: "Neg split within 1.5s",
        progress: 0.18,
      },
    ],
    lessons: [],
    slots: [
      {
        id: "slot-rp-1",
        start: "2025-11-12T11:00",
        duration: 45,
        trainer: "Elena Ruiz",
        format: "virtual",
        focus: "strategy",
      },
      {
        id: "slot-rp-2",
        start: "2025-11-14T08:30",
        duration: 60,
        trainer: "Elena Ruiz",
        format: "in-person",
        focus: "technique",
      },
    ],
  },
];

const planLookup = new Map(plans.map((plan) => [plan.id, plan]));

const filterOptions = [
  { id: "all", label: "All plans" },
  { id: "in-progress", label: "In progress" },
  { id: "upcoming", label: "Starting soon" },
  { id: "completed", label: "Completed" },
];

const state = {
  activeFilter: "all",
  completion: loadCompletionState(),
  bookings: loadBookings(),
  activity: loadActivityFeed(),
  selectedSlotId: null,
  selectedSlot: null,
};

function loadCompletionState() {
  try {
    const raw = storage.getItem(COMPLETION_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (error) {
    console.warn("Unable to load completion state", error);
    return {};
  }
}

function loadBookings() {
  try {
    const raw = storage.getItem(BOOKINGS_STORAGE_KEY);
    const bookings = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(bookings)) {
      return [];
    }
    return bookings;
  } catch (error) {
    console.warn("Unable to load booking data", error);
    return [];
  }
}

function loadActivityFeed() {
  try {
    const raw = storage.getItem(ACTIVITY_STORAGE_KEY);
    const activity = raw ? JSON.parse(raw) : [];
    return Array.isArray(activity) ? activity : [];
  } catch (error) {
    console.warn("Unable to load activity feed", error);
    return [];
  }
}

function saveCompletionState() {
  try {
    storage.setItem(COMPLETION_STORAGE_KEY, JSON.stringify(state.completion));
  } catch (error) {
    console.warn("Unable to persist completion state", error);
  }
}

function saveBookings() {
  try {
    storage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(state.bookings));
  } catch (error) {
    console.warn("Unable to persist bookings", error);
  }
}

function saveActivityFeed() {
  try {
    storage.setItem(ACTIVITY_STORAGE_KEY, JSON.stringify(state.activity));
  } catch (error) {
    console.warn("Unable to persist activity feed", error);
  }
}

function init() {
  populatePlanSelect();
  renderPlanFilters();
  renderPlans();
  renderProgressSummary();
  renderAvailableSlots();
  renderUpcomingLessons();
  renderActivityFeed();
  updateHeaderMetrics();
  registerEventListeners();
}

function populatePlanSelect() {
  const select = document.querySelector("#booking-plan");
  if (!select) return;
  select.innerHTML = "";
  plans.forEach((plan) => {
    const option = document.createElement("option");
    option.value = plan.id;
    option.textContent = `${plan.title}`;
    select.appendChild(option);
  });
}

function renderPlanFilters() {
  const container = document.querySelector("#plan-filters");
  if (!container) return;
  container.innerHTML = "";

  filterOptions.forEach((filter) => {
    const button = document.createElement("button");
    button.className = "filter-pill";
    button.type = "button";
    button.dataset.value = filter.id;
    button.dataset.active = String(state.activeFilter === filter.id);
    button.textContent = filter.label;
    button.addEventListener("click", () => {
      state.activeFilter = filter.id;
      renderPlanFilters();
      renderPlans();
    });
    container.appendChild(button);
  });
}

function renderPlans() {
  const list = document.querySelector("#plan-list");
  if (!list) return;
  list.innerHTML = "";

  plans
    .filter((plan) => shouldRenderPlan(plan, state.activeFilter))
    .forEach((plan) => {
      const card = createPlanCard(plan);
      list.appendChild(card);
    });

  if (!list.childElementCount) {
    const emptyState = document.createElement("div");
    emptyState.className = "empty-state";
    emptyState.textContent = "No plans match your filter yet.";
    list.appendChild(emptyState);
  }
}

function shouldRenderPlan(plan, filter) {
  if (filter === "all") return true;
  return plan.status === filter;
}

function createPlanCard(plan) {
  const card = document.createElement("article");
  card.className = "plan-card";
  card.setAttribute("role", "listitem");
  card.dataset.planId = plan.id;

  const header = document.createElement("div");
  header.className = "plan-card__header";

  const titleGroup = document.createElement("div");
  const title = document.createElement("h3");
  title.className = "plan-card__title";
  title.textContent = plan.title;
  const meta = document.createElement("p");
  meta.className = "plan-card__meta";
  meta.textContent = `${formatDateRange(plan.startDate, plan.endDate)} • Coach ${plan.trainer}`;
  titleGroup.appendChild(title);
  titleGroup.appendChild(meta);

  const status = document.createElement("span");
  status.className = "plan-card__status";
  status.dataset.status = plan.status;
  status.textContent = formatPlanStatus(plan.status);

  header.appendChild(titleGroup);
  header.appendChild(status);

  const progress = calculatePlanProgress(plan);
  const progressSection = document.createElement("div");
  progressSection.className = "plan-card__progress";

  const progressTrack = document.createElement("div");
  progressTrack.className = "progress-track";
  progressTrack.setAttribute("role", "progressbar");
  progressTrack.setAttribute("aria-valuemin", "0");
  progressTrack.setAttribute("aria-valuemax", "100");
  progressTrack.setAttribute("aria-valuenow", String(Math.round(progress.percentage)));
  const progressBar = document.createElement("span");
  progressBar.className = "progress-bar";
  progressBar.style.width = `${progress.percentage}%`;
  progressTrack.appendChild(progressBar);

  const progressLabel = document.createElement("div");
  progressLabel.className = "progress-label";
  progressLabel.innerHTML = `<span>${progress.completed} of ${progress.total} exercises complete</span><span>${progress.percentage}%</span>`;

  progressSection.appendChild(progressTrack);
  progressSection.appendChild(progressLabel);

  const exerciseList = document.createElement("ul");
  exerciseList.className = "exercise-list";
  exerciseList.setAttribute("role", "list");

  plan.exercises.forEach((exercise) => {
    const listItem = document.createElement("li");
    listItem.className = "exercise-item";
    listItem.dataset.exerciseId = exercise.id;
    listItem.dataset.planId = plan.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = isExerciseCompleted(plan.id, exercise.id);
    checkbox.addEventListener("change", (event) => {
      toggleExercise(plan.id, exercise.id, event.target.checked);
    });

    const content = document.createElement("div");
    content.className = "exercise-item__content";

    const label = document.createElement("p");
    label.className = "exercise-item__title";
    label.textContent = exercise.name;

    const metaLine = document.createElement("p");
    metaLine.className = "exercise-item__meta";
    metaLine.textContent = `${exercise.details} • ${exercise.day}`;

    const tag = document.createElement("span");
    tag.className = "exercise-item__tag";
    tag.dataset.type = exercise.type;
    tag.textContent = formatTagLabel(exercise.type);

    content.appendChild(label);
    content.appendChild(metaLine);

    listItem.appendChild(checkbox);
    listItem.appendChild(content);
    listItem.appendChild(tag);

    if (checkbox.checked) {
      listItem.classList.add("exercise-item--completed");
    }

    exerciseList.appendChild(listItem);
  });

  const lessonsSection = document.createElement("div");
  lessonsSection.className = "plan-card__lessons";
  const lessonsTitle = document.createElement("h4");
  lessonsTitle.textContent = "Upcoming lessons";
  lessonsSection.appendChild(lessonsTitle);

  const upcomingLessons = getLessonsForPlan(plan.id).slice(0, 2);
  if (upcomingLessons.length === 0) {
    const empty = document.createElement("p");
    empty.className = "plan-card__lesson-item";
    empty.textContent = "No lessons scheduled yet";
    lessonsSection.appendChild(empty);
  } else {
    upcomingLessons.forEach((lesson) => {
      const item = document.createElement("div");
      item.className = "plan-card__lesson-item";
      const schedule = document.createElement("span");
      schedule.textContent = `${formatDateShort(lesson.date)} • ${formatTimeRange(lesson.date, lesson.duration)}`;

      const statusWrapper = document.createElement("span");
      statusWrapper.className = "plan-card__lesson-status";
      statusWrapper.textContent = lesson.focus;

      const pill = document.createElement("span");
      pill.className = "status-pill";
      pill.dataset.status = lesson.status;
      pill.textContent = formatLessonStatus(lesson.status);
      statusWrapper.appendChild(pill);

      item.appendChild(schedule);
      item.appendChild(statusWrapper);
      lessonsSection.appendChild(item);
    });
  }

  const footer = document.createElement("div");
  footer.className = "plan-card__footer";
  const nextLesson = getLessonsForPlan(plan.id)[0];
  const footerNote = document.createElement("span");
  footerNote.className = "plan-card__next";
  footerNote.textContent = nextLesson
    ? `Next: ${formatDateShort(nextLesson.date)} · ${formatTimeShort(nextLesson.date)}`
    : "No lesson booked";

  const bookButton = document.createElement("button");
  bookButton.type = "button";
  bookButton.textContent = "Book session";
  bookButton.addEventListener("click", () => {
    selectPlanForBooking(plan.id);
    scrollToBookingSection();
  });

  footer.appendChild(footerNote);
  footer.appendChild(bookButton);

  card.appendChild(header);
  card.appendChild(progressSection);
  card.appendChild(exerciseList);
  card.appendChild(lessonsSection);
  card.appendChild(footer);

  return card;
}

function calculatePlanProgress(plan) {
  const total = plan.exercises.length;
  const completed = plan.exercises.reduce((count, exercise) => {
    return count + (isExerciseCompleted(plan.id, exercise.id) ? 1 : 0);
  }, 0);
  const percentage = total === 0 ? 0 : Math.min(100, Math.round((completed / total) * 100));
  return { total, completed, percentage };
}

function isExerciseCompleted(planId, exerciseId) {
  return Boolean(state.completion?.[planId]?.[exerciseId]);
}

function toggleExercise(planId, exerciseId, completed) {
  if (!state.completion[planId]) {
    state.completion[planId] = {};
  }
  state.completion[planId][exerciseId] = completed;
  saveCompletionState();
  renderPlans();
  renderProgressSummary();
  renderActivityOnCompletion(planId);
}

function renderActivityOnCompletion(planId) {
  const plan = planLookup.get(planId);
  if (!plan) return;
  const { total, completed } = calculatePlanProgress(plan);
  if (total > 0 && completed === total) {
    const message = `${plan.title} marked complete! Fantastic work.`;
    logActivity(message, "success");
    saveActivityFeed();
    renderActivityFeed();
  }
}

function renderProgressSummary() {
  const summaryContainer = document.querySelector("#progress-summary");
  const breakdownContainer = document.querySelector("#plan-progress-breakdown");
  if (!summaryContainer || !breakdownContainer) return;

  summaryContainer.innerHTML = "";
  breakdownContainer.innerHTML = "";

  const aggregates = plans.reduce(
    (acc, plan) => {
      const { total, completed } = calculatePlanProgress(plan);
      acc.totalExercises += total;
      acc.completedExercises += completed;
      if (plan.status === "in-progress") acc.activePlans += 1;
      if (plan.status === "completed") acc.completedPlans += 1;
      return acc;
    },
    { totalExercises: 0, completedExercises: 0, activePlans: 0, completedPlans: 0 },
  );

  const averageCompletion = aggregates.totalExercises
    ? Math.round((aggregates.completedExercises / aggregates.totalExercises) * 100)
    : 0;

  const pendingBookings = state.bookings.filter((booking) => booking.status === "pending").length;
  const nextLesson = getNextLesson();

  const cards = [
    {
      label: "Active plans",
      value: `${aggregates.activePlans}/${plans.length}`,
      meta: `${aggregates.completedPlans} completed`,
    },
    {
      label: "Weekly progress",
      value: `${averageCompletion}%`,
      meta: `${aggregates.completedExercises}/${aggregates.totalExercises || 0} exercises complete`,
    },
    {
      label: "Next lesson",
      value: nextLesson ? formatDateShort(nextLesson.date) : "No booking",
      meta: nextLesson ? `${formatTimeShort(nextLesson.date)} · Coach ${nextLesson.trainer}` : "Book a lesson to get started",
    },
    {
      label: "Pending requests",
      value: pendingBookings,
      meta: pendingBookings ? "Awaiting coach confirmation" : "All lessons confirmed",
    },
  ];

  cards.forEach((card) => {
    const cardEl = document.createElement("article");
    cardEl.className = "summary-card";
    const label = document.createElement("p");
    label.className = "summary-card__label";
    label.textContent = card.label;
    const value = document.createElement("p");
    value.className = "summary-card__value";
    value.textContent = card.value;
    const meta = document.createElement("p");
    meta.className = "summary-card__meta";
    meta.textContent = card.meta;

    cardEl.appendChild(label);
    cardEl.appendChild(value);
    cardEl.appendChild(meta);
    summaryContainer.appendChild(cardEl);
  });

  plans.forEach((plan) => {
    const { percentage } = calculatePlanProgress(plan);
    const item = document.createElement("div");
    item.className = "mini-progress";

    const label = document.createElement("div");
    label.className = "mini-progress__label";
    label.innerHTML = `<span>${plan.title}</span><span>${percentage}%</span>`;

    const track = document.createElement("div");
    track.className = "mini-progress__track";
    const bar = document.createElement("div");
    bar.className = "mini-progress__bar";
    bar.style.width = `${percentage}%`;
    track.appendChild(bar);

    item.appendChild(label);
    item.appendChild(track);
    breakdownContainer.appendChild(item);
  });
}

function getLessonsForPlan(planId) {
  const plan = planLookup.get(planId);
  if (!plan) return [];
  const lessons = [...plan.lessons];
  state.bookings
    .filter((booking) => booking.planId === planId)
    .forEach((booking) => {
      lessons.push({
        id: booking.id,
        date: booking.start,
        duration: booking.duration,
        trainer: booking.trainer,
        focus: booking.focusLabel,
        status: booking.status,
        format: booking.format,
      });
    });

  return lessons
    .map((lesson) => ({
      ...lesson,
      duration: lesson.duration ?? 60,
      trainer: lesson.trainer ?? plan.trainer,
    }))
    .sort((a, b) => new Date(a.date) - new Date(b.date));
}

function renderAvailableSlots() {
  const list = document.querySelector("#slot-list");
  const countLabel = document.querySelector("#available-slot-count");
  if (!list || !countLabel) return;

  const availableSlots = getAvailableSlots();
  list.innerHTML = "";

  availableSlots.forEach((slot) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "slot-card";
    button.dataset.slotId = slot.id;

    const isBooked = isSlotBooked(slot.id);
    if (isBooked) {
      button.classList.add("slot-card--booked");
      button.disabled = true;
    }

    if (state.selectedSlotId === slot.id) {
      button.classList.add("slot-card--selected");
    }

    const time = document.createElement("span");
    time.className = "slot-card__time";
    time.textContent = `${formatDateShort(slot.start)} · ${formatTimeRange(slot.start, slot.duration)}`;

    const meta = document.createElement("span");
    meta.className = "slot-card__meta";
    meta.textContent = `${formatFocusLabel(slot.focus)} session`;

    const trainer = document.createElement("span");
    trainer.className = "slot-card__trainer";
    trainer.textContent = `Coach ${slot.trainer} • ${formatFormat(slot.format)}`;

    button.appendChild(time);
    button.appendChild(meta);
    button.appendChild(trainer);

    if (slot.badge) {
      const badge = document.createElement("span");
      badge.className = "slot-card__badge";
      badge.textContent = slot.badge;
      button.appendChild(badge);
    }

    button.addEventListener("click", () => selectSlot(slot));
    list.appendChild(button);
  });

  const availableCount = availableSlots.filter((slot) => !isSlotBooked(slot.id)).length;
  countLabel.textContent = availableCount
    ? `${availableCount} open ${availableCount === 1 ? "time" : "times"} this week`
    : "No open times — check back soon";
}

function getAvailableSlots() {
  const now = new Date();
  const slots = plans.flatMap((plan) =>
    plan.slots.map((slot) => ({
      ...slot,
      planId: plan.id,
      planTitle: plan.title,
    })),
  );
  return slots
    .filter((slot) => new Date(slot.start) >= now)
    .sort((a, b) => new Date(a.start) - new Date(b.start));
}

function isSlotBooked(slotId) {
  return state.bookings.some((booking) => booking.slotId === slotId);
}

function selectSlot(slot) {
  state.selectedSlotId = slot.id;
  state.selectedSlot = slot;
  const slotIdField = document.querySelector("#booking-slot-id");
  const planSelect = document.querySelector("#booking-plan");
  const dateField = document.querySelector("#booking-date");
  const timeField = document.querySelector("#booking-time");
  const focusField = document.querySelector("#booking-focus");

  if (slotIdField) slotIdField.value = slot.id;
  if (planSelect) planSelect.value = slot.planId;
  if (dateField) dateField.value = slot.start.slice(0, 10);
  if (timeField) timeField.value = slot.start.slice(11, 16);
  if (focusField) focusField.value = slot.focus;

  renderAvailableSlots();
}

function selectPlanForBooking(planId) {
  const planSelect = document.querySelector("#booking-plan");
  if (!planSelect) return;
  planSelect.value = planId;
}

function scrollToBookingSection() {
  const bookingSection = document.querySelector("#booking-section");
  if (!bookingSection) return;
  bookingSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderUpcomingLessons() {
  const list = document.querySelector("#upcoming-lessons-list");
  if (!list) return;
  list.innerHTML = "";

  const lessons = getAllLessons();
  if (!lessons.length) {
    const empty = document.createElement("li");
    empty.className = "lesson-card";
    empty.textContent = "No lessons scheduled yet. Book a time to get started.";
    list.appendChild(empty);
    return;
  }

  lessons.slice(0, 5).forEach((lesson) => {
    const item = document.createElement("li");
    item.className = "lesson-card";

    const header = document.createElement("div");
    header.className = "lesson-card__header";
    header.innerHTML = `<span>${lesson.planTitle}</span><span>${formatTimeShort(lesson.date)}</span>`;

    const meta = document.createElement("p");
    meta.className = "lesson-card__meta";
    meta.textContent = `${formatDateLong(lesson.date)} • ${formatFormat(lesson.format)} with Coach ${lesson.trainer}`;

    const status = document.createElement("span");
    status.className = "lesson-card__status";
    status.textContent = `Focus: ${lesson.focusLabel}`;

    const pill = document.createElement("span");
    pill.className = "status-pill";
    pill.dataset.status = lesson.status;
    pill.textContent = formatLessonStatus(lesson.status);

    status.appendChild(pill);

    item.appendChild(header);
    item.appendChild(meta);
    item.appendChild(status);

    list.appendChild(item);
  });
}

function getAllLessons() {
  const now = new Date();
  const lessons = plans.flatMap((plan) =>
    getLessonsForPlan(plan.id).map((lesson) => ({
      ...lesson,
      planTitle: plan.title,
      trainer: lesson.trainer ?? plan.trainer,
      focusLabel: formatFocusLabel(lesson.focus),
    })),
  );

  return lessons
    .filter((lesson) => new Date(lesson.date) >= now - 24 * 60 * 60 * 1000)
    .sort((a, b) => new Date(a.date) - new Date(b.date));
}

function registerEventListeners() {
  const bookingForm = document.querySelector("#booking-form");
  const scrollButton = document.querySelector("#scroll-to-booking");

  if (bookingForm) {
    bookingForm.addEventListener("submit", handleBookingSubmit);
  }

  if (scrollButton) {
    scrollButton.addEventListener("click", scrollToBookingSection);
  }
}

function handleBookingSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const submitButton = document.querySelector("#submit-booking");
  const formData = new FormData(form);

  const planId = formData.get("plan");
  const focus = formData.get("focus");
  const date = formData.get("date");
  const time = formData.get("time");
  const formatValue = formData.get("format") || "in-person";
  const notes = (formData.get("notes") || "").toString().trim();
  const slotId = formData.get("slotId");

  const plan = planLookup.get(planId);
  if (!plan) {
    showBookingStatus("error", "Choose a plan before submitting.");
    return;
  }
  if (!date || !time) {
    showBookingStatus("error", "Pick a date and time to continue.");
    return;
  }

  if (slotId && isSlotBooked(slotId)) {
    showBookingStatus("error", "That time was just taken. Please pick another.");
    renderAvailableSlots();
    return;
  }

  const start = `${date}T${time}`;
  const slot = slotId ? state.selectedSlot : null;
  const duration = slot?.duration ?? 60;
  const trainer = slot?.trainer ?? plan.trainer;

  const booking = {
    id: generateId("booking"),
    planId,
    planTitle: plan.title,
    trainer,
    start,
    duration,
    focus,
    focusLabel: formatFocusLabel(focus),
    format: formatValue,
    status: "pending",
    createdAt: new Date().toISOString(),
    notes,
    slotId: slot?.id ?? null,
  };

  state.bookings.push(booking);
  saveBookings();

  logActivity(`Requested lesson for ${plan.title} on ${formatDateShort(start)} (${formatTimeShort(start)})`, "info");
  saveActivityFeed();

  showBookingStatus("progress", "Checking with your coach…");
  if (submitButton) submitButton.disabled = true;

  renderUpcomingLessons();
  renderActivityFeed();
  renderAvailableSlots();
  renderProgressSummary();

  setTimeout(() => {
    confirmBooking(booking);
    form.reset();
    state.selectedSlotId = null;
    state.selectedSlot = null;
    const slotField = document.querySelector("#booking-slot-id");
    if (slotField) slotField.value = "";
    populatePlanSelect();
    const planSelect = document.querySelector("#booking-plan");
    if (planSelect) planSelect.value = planId;
    const focusField = document.querySelector("#booking-focus");
    if (focusField) focusField.value = focus;
    if (submitButton) submitButton.disabled = false;
  }, 900);
}

function confirmBooking(booking) {
  booking.status = "confirmed";
  saveBookings();
  logActivity(`Lesson confirmed with Coach ${booking.trainer} on ${formatDateLong(booking.start)}.`, "success");
  saveActivityFeed();

  renderUpcomingLessons();
  renderActivityFeed();
  renderAvailableSlots();
  renderProgressSummary();
  updateHeaderMetrics();

  showBookingStatus(
    "success",
    `Lesson confirmed on ${formatDateShort(booking.start)} at ${formatTimeShort(booking.start)} with Coach ${booking.trainer}.`,
  );
}

function showBookingStatus(type, message) {
  const container = document.querySelector("#booking-status");
  if (!container) return;

  container.classList.remove("is-success", "is-error", "is-progress", "is-visible");

  const typeClass =
    type === "success" ? "is-success" : type === "error" ? "is-error" : type === "progress" ? "is-progress" : "";
  if (typeClass) container.classList.add(typeClass);

  if (message) {
    container.textContent = message;
    container.classList.add("is-visible");
  } else {
    container.textContent = "";
  }
}

function logActivity(message, type = "info") {
  state.activity.unshift({
    id: generateId("activity"),
    message,
    type,
    timestamp: new Date().toISOString(),
  });
  state.activity = state.activity.slice(0, 20);
}

function renderActivityFeed() {
  const list = document.querySelector("#booking-activity-list");
  if (!list) return;
  list.innerHTML = "";

  if (!state.activity.length) {
    const empty = document.createElement("li");
    empty.className = "activity-feed__item";
    empty.textContent = "Activity will appear here as you train and book lessons.";
    list.appendChild(empty);
    return;
  }

  state.activity.slice(0, 6).forEach((entry) => {
    const item = document.createElement("li");
    item.className = "activity-feed__item";
    item.textContent = entry.message;

    const time = document.createElement("span");
    time.className = "activity-feed__time";
    time.textContent = formatRelativeTime(entry.timestamp);
    item.appendChild(time);

    list.appendChild(item);
  });
}

function updateHeaderMetrics() {
  const consistencyEl = document.querySelector("#metric-consistency");
  const streakEl = document.querySelector("#metric-streak");
  const nextLessonEl = document.querySelector("#metric-next-lesson");

  if (consistencyEl) {
    consistencyEl.textContent = `${Math.round(athleteProfile.consistency * 100)}%`;
  }
  if (streakEl) {
    streakEl.textContent = `${athleteProfile.trainingStreak} days`;
  }
  if (nextLessonEl) {
    const nextLesson = getNextLesson();
    nextLessonEl.textContent = nextLesson
      ? `${formatDateShort(nextLesson.date)} · ${formatTimeShort(nextLesson.date)}`
      : "No lesson";
  }
}

function getNextLesson() {
  return getAllLessons()[0] || null;
}

function formatPlanStatus(status) {
  switch (status) {
    case "in-progress":
      return "In progress";
    case "completed":
      return "Completed";
    case "upcoming":
      return "Starting soon";
    default:
      return status;
  }
}

function formatLessonStatus(status) {
  switch (status) {
    case "confirmed":
      return "Confirmed";
    case "pending":
      return "Pending";
    case "completed":
      return "Completed";
    default:
      return "Scheduled";
  }
}

function formatTagLabel(type) {
  if (!type) return "Training";
  const mapping = {
    strength: "Strength",
    speed: "Speed",
    power: "Power",
    mobility: "Mobility",
    conditioning: "Conditioning",
  };
  return mapping[type] || type;
}

function formatFocusLabel(focus) {
  const mapping = {
    technique: "Technique tune-up",
    mobility: "Mobility & recovery",
    strategy: "Race strategy",
    conditioning: "Conditioning",
    power: "Power development",
  };
  return mapping[focus] || focus;
}

function formatFormat(format) {
  if (format === "in-person" || format === "in person") {
    return "In person";
  }
  if (format === "virtual") {
    return "Virtual";
  }
  return format || "In person";
}

function formatDateRange(start, end) {
  if (!start || !end) return "";
  const startDate = new Date(start);
  const endDate = new Date(end);
  const formatter = new Intl.DateTimeFormat("en", { month: "short", day: "numeric" });
  return `${formatter.format(startDate)} – ${formatter.format(endDate)}`;
}

function formatDateShort(date) {
  const dt = new Date(date);
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(dt);
}

function formatDateLong(date) {
  const dt = new Date(date);
  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    weekday: "short",
  }).format(dt);
}

function formatTimeShort(date) {
  const dt = new Date(date);
  return new Intl.DateTimeFormat("en", {
    hour: "numeric",
    minute: "2-digit",
  }).format(dt);
}

function formatTimeRange(start, durationMinutes = 60) {
  const startDate = new Date(start);
  const endDate = addMinutes(startDate, durationMinutes);
  const formatter = new Intl.DateTimeFormat("en", { hour: "numeric", minute: "2-digit" });
  return `${formatter.format(startDate)} – ${formatter.format(endDate)}`;
}

function addMinutes(date, minutes) {
  const copy = new Date(date);
  copy.setMinutes(copy.getMinutes() + minutes);
  return copy;
}

function formatRelativeTime(timestamp) {
  const now = Date.now();
  const past = new Date(timestamp).getTime();
  const diff = Math.max(0, now - past);
  const minutes = Math.round(diff / (60 * 1000));
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  return `${days}d ago`;
}

function generateId(prefix) {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

init();
