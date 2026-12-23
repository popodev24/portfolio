// Your hand-coded projects. To add one, copy a { ... } block and edit it.
const handCoded = [
  {
    name: "Moatikgomo Mining",
    text: "A company website for a mining business, covering services, fleet, safety and contact details.",
    live: "https://moatikgomo-mining-site.vercel.app/",
    code: "https://github.com/popodev24/moatikgomo-mining-site"
  },
  {
    name: "DriveGuard",
    text: "A concept demo for a vehicle anti-theft system, with a dashboard and a simulated decoy mode.",
    live: "https://driveguard-demo.vercel.app/",
    code: "https://github.com/popodev24/driveguard-demo"
  },
  {
    name: "Coffee Shop",
    text: "A coffee shop site with menu filters, favourites, a demo cart and animations.",
    live: "https://mycoffeeshop-dusky.vercel.app/",
    code: "https://github.com/popodev24/mycoffeeshop",
    note: "Upgraded with AI help"
  },
  {
    name: "To-do app",
    text: "Add and manage daily tasks, built with plain HTML, CSS and JavaScript.",
    live: "https://todo-app-eta-ochre-77.vercel.app/",
    code: "https://github.com/popodev24/todo-app"
  }
];

const totalBoxes = 4;
const grid = document.getElementById("hand-grid");

handCoded.forEach(function (project) {
  grid.innerHTML += `
    <article class="card">
      <h3>${project.name}</h3>
      <p>${project.text}</p>
      ${project.note ? `<p class="tech">${project.note}</p>` : ""}
      <p><a href="${project.live}">Open app</a><a href="${project.code}">View code</a></p>
    </article>`;
});

// Fill the remaining spaces with empty boxes
for (let i = handCoded.length; i < totalBoxes; i++) {
  grid.innerHTML += `
    <article class="card empty">
      <h3>Coming soon</h3>
      <p>This project is being polished.</p>
    </article>`;
}

// Fade sections and cards in as you scroll to them
const watcher = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.remove("hidden");
      watcher.unobserve(entry.target);
    }
  });
});

document.querySelectorAll(".reveal, .card").forEach(function (item) {
  item.classList.add("reveal", "hidden");
  watcher.observe(item);
});
