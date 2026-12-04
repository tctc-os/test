// Update these three values before publishing.
const PROFILE = {
  email: "your.email@example.com",
  github: "https://github.com/YOUR_USERNAME",
  linkedin: "https://www.linkedin.com/in/YOUR_PROFILE"
};

const list = document.getElementById("project-list");
const dialog = document.getElementById("project-dialog");
const closeButton = document.getElementById("dialog-close");

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  })[char]);
}

function renderProjects() {
  const projects = window.PORTFOLIO_PROJECTS || [];
  document.getElementById("project-total").textContent = `${projects.length} projects`;
  list.innerHTML = projects.map((project) => `
    <li class="project-row">
      <button class="project-button" type="button" data-project-id="${escapeHTML(project.id)}">
        <span class="project-title">${escapeHTML(project.title)}</span>
        <span class="project-type">${escapeHTML(project.type)}</span>
        <span class="project-arrow" aria-hidden="true">↗</span>
      </button>
    </li>`).join("");
}

function openProject(id) {
  const project = (window.PORTFOLIO_PROJECTS || []).find((item) => item.id === id);
  if (!project) return;
  document.getElementById("dialog-type").textContent = project.type;
  document.getElementById("dialog-title").textContent = project.title;
  document.getElementById("dialog-keywords").innerHTML = project.keywords
    .map((word) => `<span class="keyword">${escapeHTML(word)}</span>`).join("");
  document.getElementById("dialog-summary").textContent = project.summary;
  dialog.showModal();
  closeButton.focus();
}

list.addEventListener("click", (event) => {
  const button = event.target.closest("[data-project-id]");
  if (button) openProject(button.dataset.projectId);
});
closeButton.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && dialog.open) dialog.close();
});

document.getElementById("email-link").href = `mailto:${PROFILE.email}`;
document.getElementById("github-link").href = PROFILE.github;
document.getElementById("linkedin-link").href = PROFILE.linkedin;
renderProjects();
