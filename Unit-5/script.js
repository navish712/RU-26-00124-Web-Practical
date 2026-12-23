function fillList(id, items) {
  const list = document.getElementById(id);
  items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

fetch("student.json")
  .then(response => response.json())
  .then(data => {
    document.getElementById("about-text").textContent = data.about;
    fillList("education-list", data.education);
    fillList("skills-list", data.skills);
    fillList("contact-list", data.contact);
  })
  .catch(() => {
    document.getElementById("about-text").textContent =
      "Could not load student.json. Open this page with Live Server or GitHub Pages.";
  });
