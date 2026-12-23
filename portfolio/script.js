// Your hand-coded projects. To add one, copy a { ... } block and edit it.
const handCoded = [
  {
    name: "To-do app",
    text: "Add and manage daily tasks, built with plain HTML, CSS and JavaScript.",
    link: "https://github.com/popodev24/todo-app"
  }
];

const totalBoxes = 4;
const grid = document.getElementById("hand-grid");

handCoded.forEach(function (project) {
  grid.innerHTML += `
    <article class="card">
      <h3>${project.name}</h3>
      <p>${project.text}</p>
      <p><a href="${project.link}">View code</a></p>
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
