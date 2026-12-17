"use strict";

/* =========================================
   CareerPath - script.js
   ========================================= */

/* ---------- career data ---------- */

// Each milestone is written in this order:
// [skill name, estimated learning hours, practical task, learning resource link]

var paths = {
  frontend: {
    name: "Frontend Developer",
    icon: "</>",
    tag: "Build beautiful interfaces",
    items: [
      [
        "HTML",
        12,
        "Create a semantic multi-page website.",
        "https://developer.mozilla.org/en-US/docs/Learn_web_development",
      ],
      [
        "CSS",
        20,
        "Build responsive layouts with Flexbox and Grid.",
        "https://developer.mozilla.org/en-US/docs/Web/CSS",
      ],
      [
        "JavaScript",
        36,
        "Make forms, filters and interactive components.",
        "https://javascript.info/",
      ],
      [
        "Git & GitHub",
        8,
        "Track changes and publish your code.",
        "https://git-scm.com/book/en/v2",
      ],
      [
        "React",
        36,
        "Build a component-based web application.",
        "https://react.dev/learn",
      ],
      [
        "Web APIs",
        18,
        "Fetch data and handle loading and errors.",
        "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
      ],
      [
        "Testing & Accessibility",
        14,
        "Check keyboard navigation and test interactions.",
        "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility",
      ],
      [
        "Frontend Portfolio",
        20,
        "Publish a portfolio and two working projects.",
        "https://docs.github.com/en/pages",
      ],
    ],
  },

  fullstack: {
    name: "Full Stack Developer",
    icon: "▣",
    tag: "From interface to database",
    items: [
      [
        "HTML",
        12,
        "Build semantic forms and pages.",
        "https://developer.mozilla.org/en-US/docs/Learn_web_development",
      ],
      [
        "CSS",
        20,
        "Create a responsive dashboard.",
        "https://developer.mozilla.org/en-US/docs/Web/CSS",
      ],
      [
        "JavaScript",
        36,
        "Build interactive frontend features.",
        "https://javascript.info/",
      ],
      [
        "Git & GitHub",
        8,
        "Manage your repository and branches.",
        "https://git-scm.com/book/en/v2",
      ],
      [
        "React",
        36,
        "Create a reusable component interface.",
        "https://react.dev/learn",
      ],
      [
        "Node.js",
        30,
        "Build a simple HTTP server.",
        "https://nodejs.org/en/learn",
      ],
      [
        "SQL",
        24,
        "Design tables and query related data.",
        "https://sqlbolt.com/",
      ],
      [
        "REST APIs",
        24,
        "Create CRUD endpoints and validate inputs.",
        "https://expressjs.com/",
      ],
      [
        "Authentication",
        18,
        "Learn sessions, password hashing and access control.",
        "https://owasp.org/www-project-cheat-sheets/",
      ],
      [
        "Full Stack Project",
        32,
        "Build a campus portal with a database.",
        "https://docs.github.com/en",
      ],
    ],
  },

  data: {
    name: "Data Scientist",
    icon: "▥",
    tag: "Find insights in data",
    items: [
      [
        "Python",
        30,
        "Write functions and process collections.",
        "https://docs.python.org/3/tutorial/",
      ],
      [
        "Statistics",
        24,
        "Explore probability and descriptive statistics.",
        "https://www.khanacademy.org/math/statistics-probability",
      ],
      ["SQL", 24, "Query and summarize a dataset.", "https://sqlbolt.com/"],
      [
        "Pandas & NumPy",
        30,
        "Clean and transform a dataset.",
        "https://pandas.pydata.org/docs/getting_started/index.html",
      ],
      [
        "Data Visualization",
        18,
        "Create charts and explain key patterns.",
        "https://matplotlib.org/stable/tutorials/index.html",
      ],
      [
        "Machine Learning",
        40,
        "Train and evaluate simple predictive models.",
        "https://scikit-learn.org/stable/tutorial/index.html",
      ],
      [
        "Data Science Portfolio",
        24,
        "Publish a reproducible analysis notebook.",
        "https://jupyter.org/",
      ],
    ],
  },

  ai: {
    name: "AI / ML Engineer",
    icon: "✳",
    tag: "Build intelligent systems",
    items: [
      [
        "Python",
        30,
        "Write Python functions and modules.",
        "https://docs.python.org/3/tutorial/",
      ],
      [
        "Statistics",
        24,
        "Understand distributions and probability.",
        "https://www.khanacademy.org/math/statistics-probability",
      ],
      [
        "Linear Algebra",
        24,
        "Practice vectors, matrices and transformations.",
        "https://www.khanacademy.org/math/linear-algebra",
      ],
      [
        "Pandas & NumPy",
        30,
        "Prepare and explore training data.",
        "https://numpy.org/learn/",
      ],
      [
        "Machine Learning",
        40,
        "Train models and evaluate them on unseen data.",
        "https://scikit-learn.org/stable/tutorial/index.html",
      ],
      [
        "Deep Learning",
        44,
        "Train a small neural network.",
        "https://pytorch.org/tutorials/",
      ],
      [
        "Model Deployment",
        22,
        "Serve a trained model with an API.",
        "https://flask.palletsprojects.com/",
      ],
      [
        "AI Portfolio",
        30,
        "Build and document an end-to-end ML project.",
        "https://www.kaggle.com/learn",
      ],
    ],
  },

  java: {
    name: "Java Developer",
    icon: "{ }",
    tag: "Create reliable applications",
    items: [
      [
        "Java",
        36,
        "Practice classes, collections and exceptions.",
        "https://dev.java/learn/",
      ],
      [
        "Data Structures",
        30,
        "Implement lists, stacks, queues and maps.",
        "https://www.open.edu/openlearn/",
      ],
      [
        "Git & GitHub",
        8,
        "Track your Java projects.",
        "https://git-scm.com/book/en/v2",
      ],
      ["SQL", 24, "Design a relational database.", "https://sqlbolt.com/"],
      [
        "Spring Boot",
        40,
        "Build a Java backend service.",
        "https://spring.io/guides",
      ],
      [
        "REST APIs",
        24,
        "Create and test CRUD endpoints.",
        "https://spring.io/guides",
      ],
      [
        "Testing",
        18,
        "Write unit and integration tests.",
        "https://junit.org/",
      ],
      [
        "Java Portfolio",
        24,
        "Build a student management application.",
        "https://dev.java/learn/",
      ],
    ],
  },

  design: {
    name: "UI / UX Designer",
    icon: "◇",
    tag: "Design for real people",
    items: [
      [
        "Design Principles",
        16,
        "Practice hierarchy, spacing and contrast.",
        "https://www.nngroup.com/articles/",
      ],
      [
        "User Research",
        18,
        "Interview volunteers with consent and summarize needs.",
        "https://www.nngroup.com/articles/",
      ],
      [
        "Wireframing",
        18,
        "Sketch user flows and low-fidelity screens.",
        "https://help.figma.com/",
      ],
      [
        "Figma",
        28,
        "Create reusable components and prototypes.",
        "https://help.figma.com/",
      ],
      [
        "Accessibility",
        16,
        "Design with contrast and keyboard access in mind.",
        "https://www.w3.org/WAI/fundamentals/",
      ],
      [
        "Usability Testing",
        16,
        "Test a prototype and improve it.",
        "https://www.nngroup.com/articles/",
      ],
      [
        "Design Portfolio",
        24,
        "Write two case studies showing your process.",
        "https://www.behance.net/",
      ],
    ],
  },
};

/* ---------- helper functions ---------- */

// shortcut for document.getElementById
function $(id) {
  return document.getElementById(id);
}

// the starting data (used for a fresh start and for reset)
function blank() {
  return {
    career: "frontend",
    hours: 8,
    known: [],
    completed: {},
    plan: {
      career: "frontend",
      hours: 8,
      known: [],
    },
  };
}

// makes a new html element with a class and some text
function make(tag, cls, txt) {
  var el = document.createElement(tag);

  if (cls) {
    el.className = cls;
  }

  if (txt !== undefined) {
    el.textContent = txt;
  }

  return el;
}

// changes hours into weeks, like "3 weeks"
function weeks(hours, perWeek) {
  if (hours === 0) {
    return "0 weeks";
  }

  var w = Math.ceil(hours / perWeek);

  if (w === 1) {
    return "1 week";
  }

  return w + " weeks";
}

// small message at the bottom of the screen
function toast(msg) {
  $("toast").textContent = msg;
  $("toast").classList.add("show");

  clearTimeout(timer);
  timer = setTimeout(function () {
    $("toast").classList.remove("show");
  }, 2700);
}

/* ---------- saved data (state) ---------- */

var KEY = "careerpath-v1";
var state = blank();
var filter = "all";
var timer;

// try to load old data from the browser
try {
  var saved = JSON.parse(localStorage.getItem(KEY) || "null");

  // only use the saved data if it looks correct
  if (
    saved &&
    paths[saved.career] &&
    saved.plan &&
    paths[saved.plan.career] &&
    Array.isArray(saved.known) &&
    Array.isArray(saved.plan.known) &&
    saved.completed &&
    typeof saved.completed === "object"
  ) {
    state = saved;

    // hours must be between 2 and 20
    state.hours = Math.min(20, Math.max(2, Number(saved.hours) || 8));
    state.plan.hours = Math.min(20, Math.max(2, Number(saved.plan.hours) || 8));
  }
} catch (e) {
  // if loading fails we just start fresh
}

// save data to the browser
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (e) {
    toast("Browser storage unavailable; progress may not persist.");
  }
}

// list of skills that are done (known skills + ticked milestones)
function completed() {
  var plan = state.plan;
  var list = [];

  for (var i = 0; i < plan.known.length; i++) {
    list.push(plan.known[i]);
  }

  var ticked = state.completed[plan.career];

  if (Array.isArray(ticked)) {
    for (var j = 0; j < ticked.length; j++) {
      list.push(ticked[j]);
    }
  }

  return list;
}

/* =========================================
   BUILDER SECTION
   (career buttons, skill buttons, summary)
   ========================================= */

// makes one career button
function makeCareerButton(id, p) {
  var selected = state.career === id;

  var cls = "career";
  if (selected) {
    cls += " selected";
  }

  var b = make("button", cls);
  b.type = "button";
  b.setAttribute("aria-pressed", String(selected));

  b.appendChild(make("span", "symbol", p.icon));
  b.appendChild(make("strong", "", p.name));
  b.appendChild(make("small", "", p.tag));

  b.onclick = function () {
    state.career = id;
    renderBuilder();
    save();
  };

  return b;
}

// makes one skill button
function makeSkillButton(skill) {
  var b = make("button", "chip", skill);
  b.type = "button";
  b.setAttribute("aria-pressed", String(state.known.includes(skill)));

  b.onclick = function () {
    var index = state.known.indexOf(skill);

    // add or remove the skill
    if (index === -1) {
      state.known.push(skill);
    } else {
      state.known.splice(index, 1);
    }

    b.setAttribute("aria-pressed", String(state.known.includes(skill)));
    summary();
    save();
  };

  return b;
}

// draws the career buttons and the skill buttons
function renderBuilder() {
  // career buttons
  var careersBox = $("careers");
  careersBox.innerHTML = "";

  for (var id in paths) {
    careersBox.appendChild(makeCareerButton(id, paths[id]));
  }

  // skill buttons (for the selected career)
  var skillsBox = $("skills");
  skillsBox.innerHTML = "";

  var items = paths[state.career].items;

  for (var i = 0; i < items.length; i++) {
    skillsBox.appendChild(makeSkillButton(items[i][0]));
  }

  $("hours").value = state.hours;
  summary();
}

// updates the summary box (career, skills, study time)
function summary() {
  var p = paths[state.career];

  // find the skills that are still missing
  var missingCount = 0;
  var missingHours = 0;

  for (var i = 0; i < p.items.length; i++) {
    if (!state.known.includes(p.items[i][0])) {
      missingCount++;
      missingHours += p.items[i][1];
    }
  }

  $("hoursText").textContent = state.hours;
  $("chosenCareer").textContent = p.name;
  $("knownCount").textContent =
    p.items.length - missingCount + " of " + p.items.length;
  $("gapCount").textContent = missingCount;
  $("duration").textContent = weeks(missingHours, state.hours);
}

/* =========================================
   ROADMAP SECTION
   ========================================= */

// makes one milestone row
function makeMilestone(item, plan, done) {
  var name = item[0];
  var hours = item[1];
  var task = item[2];
  var url = item[3];

  var isDone = done.includes(name);
  var known = plan.known.includes(name);

  var row = make("div", "milestone");

  // the tick box
  var checkClass = "check";
  var checkText = "";
  var label = "Mark complete: " + name;

  if (isDone) {
    checkClass += " done";
    checkText = "✓";
    label = "Mark incomplete: " + name;
  }

  var check = make("button", checkClass, checkText);
  check.type = "button";
  check.setAttribute("aria-label", label);
  check.setAttribute("aria-pressed", String(isDone));

  // skills the user already knew can't be changed here
  check.disabled = known;

  if (known) {
    check.title =
      "Already known — change your skill selections and regenerate to edit.";
  }

  check.onclick = function () {
    var oldList = state.completed[plan.career] || [];
    var newList = [];

    // copy the old list without this skill
    for (var i = 0; i < oldList.length; i++) {
      if (oldList[i] !== name) {
        newList.push(oldList[i]);
      }
    }

    // if it was not done before, add it now
    if (!isDone) {
      newList.push(name);
    }

    state.completed[plan.career] = newList;

    save();
    renderPlan();

    if (isDone) {
      toast("Milestone marked incomplete.");
    } else {
      toast("Milestone completed!");
    }
  };

  // the middle part (name, task and link)
  var content = make("div");

  var link = make("a", "resource", "Learning resource ↗");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  content.appendChild(make("h4", "", name));
  content.appendChild(make("p", "", task));
  content.appendChild(link);

  // the small label on the right
  var metaText = hours + "h";

  if (known) {
    metaText = "Already known";
  } else if (isDone) {
    metaText = "Completed";
  }

  row.appendChild(check);
  row.appendChild(content);
  row.appendChild(make("span", "meta", metaText));

  return row;
}

// draws the whole roadmap (numbers, milestones and skill gaps)
function renderPlan() {
  var plan = state.plan;
  var p = paths[plan.career];
  var done = completed();

  // find the milestones that are not done yet
  var remaining = [];
  var remainingHours = 0;

  for (var i = 0; i < p.items.length; i++) {
    if (!done.includes(p.items[i][0])) {
      remaining.push(p.items[i]);
      remainingHours += p.items[i][1];
    }
  }

  var doneCount = p.items.length - remaining.length;
  var percent = Math.round((doneCount / p.items.length) * 100);

  // text and numbers at the top
  $("roadmapTitle").textContent = p.name + " roadmap.";
  $("roadmapSubtitle").textContent =
    "Your personalized plan · " +
    plan.hours +
    " hours per week · " +
    p.items.length +
    " milestones";
  $("percent").textContent = percent + "%";
  $("progressBar").style.width = percent + "%";
  $("mastered").textContent = doneCount + " / " + p.items.length;
  $("remaining").textContent = weeks(remainingHours, plan.hours);

  // highlight the active filter button
  var filterButtons = document.querySelectorAll("#filters button");

  for (var f = 0; f < filterButtons.length; f++) {
    var isActive = filterButtons[f].dataset.filter === filter;

    filterButtons[f].classList.toggle("active", isActive);
    filterButtons[f].setAttribute("aria-pressed", String(isActive));
  }

  // milestones list
  var list = $("milestones");
  list.innerHTML = "";

  for (var m = 0; m < p.items.length; m++) {
    var itemDone = done.includes(p.items[m][0]);

    // skip the ones that don't match the filter
    if (filter === "todo" && itemDone) {
      continue;
    }

    if (filter === "done" && !itemDone) {
      continue;
    }

    list.appendChild(makeMilestone(p.items[m], plan, done));
  }

  // message if the list is empty
  if (list.children.length === 0) {
    if (filter === "done") {
      list.appendChild(make("p", "empty", "No completed milestones yet."));
    } else {
      list.appendChild(
        make("p", "empty", "No remaining milestones in this view."),
      );
    }
  }

  // skill gap box (what is left to learn)
  var gaps = $("gaps");
  gaps.innerHTML = "";

  for (var g = 0; g < remaining.length; g++) {
    var gapRow = make("div", "gap-item");
    var gapLabel = remaining[g][1] + "h";

    // the first one is the next thing to learn
    if (g === 0) {
      gapLabel = "NEXT UP";
    }

    gapRow.appendChild(make("span", "", remaining[g][0]));
    gapRow.appendChild(make("b", "", gapLabel));
    gaps.appendChild(gapRow);
  }

  if (remaining.length === 0) {
    gaps.appendChild(
      make(
        "p",
        "empty",
        "All milestones completed! Time to practice your skills.",
      ),
    );
  }
}

/* =========================================
   BUTTONS AND EVENTS
   ========================================= */

// study hours slider
$("hours").oninput = function (e) {
  state.hours = Number(e.target.value);
  summary();
  save();
};

// generate roadmap button
$("generate").onclick = function () {
  var items = paths[state.career].items;
  var knownSkills = [];

  // only keep the known skills that belong to this career
  for (var i = 0; i < items.length; i++) {
    if (state.known.includes(items[i][0])) {
      knownSkills.push(items[i][0]);
    }
  }

  state.plan = {
    career: state.career,
    hours: state.hours,
    known: knownSkills,
  };

  filter = "all";

  save();
  renderPlan();
  $("roadmap").scrollIntoView({ behavior: "smooth" });
  toast("Your personalized roadmap is ready.");
};

// filter buttons (all / to learn / completed)
$("filters").onclick = function (e) {
  var b = e.target.closest("button[data-filter]");

  if (b) {
    filter = b.dataset.filter;
    renderPlan();
  }
};

// reset button in the top bar
$("reset").onclick = function () {
  if (confirm("Reset all skill selections, saved roadmaps and progress?")) {
    state = blank();
    filter = "all";

    save();
    renderBuilder();
    renderPlan();
    toast("Progress reset.");
  }
};

// export button (downloads the roadmap as a text file)
$("export").onclick = function () {
  var plan = state.plan;
  var path = paths[plan.career];
  var done = completed();

  // write the text line by line
  var lines = [];

  lines.push("CareerPath — " + path.name);
  lines.push("Study pace: " + plan.hours + " hours/week");
  lines.push("");
  lines.push("Learning roadmap:");

  for (var i = 0; i < path.items.length; i++) {
    var item = path.items[i];
    var mark = " ";

    if (done.includes(item[0])) {
      mark = "x";
    }

    lines.push(i + 1 + ". [" + mark + "] " + item[0] + " (" + item[1] + "h)");
    lines.push("   " + item[2]);
    lines.push("   " + item[3]);
  }

  lines.push("");
  lines.push("Hours are illustrative estimates; learning needs vary.");

  // make a file and download it
  var blob = new Blob([lines.join("\n")], { type: "text/plain" });
  var fileUrl = URL.createObjectURL(blob);

  var a = document.createElement("a");
  a.href = fileUrl;
  a.download = "careerpath-" + plan.career + ".txt";
  a.click();

  setTimeout(function () {
    URL.revokeObjectURL(fileUrl);
  }, 1000);

  toast("Roadmap export created.");
};

/* =========================================
   START THE APP
   ========================================= */

renderBuilder();
renderPlan();
