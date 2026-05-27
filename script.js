const form = document.getElementById("entryForm");
const list = document.getElementById("entriesList");

let entries = JSON.parse(localStorage.getItem("entries")) || [];

function saveEntries() {
localStorage.setItem("entries", JSON.stringify(entries));
}

function renderEntries() {

list.innerHTML = "";

entries.forEach((entry, index) => {

const li = document.createElement("li");

li.innerHTML = `
<div>
<strong>${entry.title}</strong><br>
${entry.description}<br>
<small>${entry.date}</small>
</div>

<button
  class="delete"
  aria-label="Excluir entrada"
  onclick="deleteEntry(${index})"
>
Excluir
</button>
`;

list.appendChild(li);

});

}

form.addEventListener("submit", function(e) {

e.preventDefault();

const title = document.getElementById("title").value;
const description = document.getElementById("description").value;
const date = document.getElementById("date").value;

entries.push({ title, description, date });

saveEntries();
renderEntries();

form.reset();

});

function deleteEntry(index) {

entries.splice(index, 1);

saveEntries();
renderEntries();

}

renderEntries();

if ("serviceWorker" in navigator) {
navigator.serviceWorker.register("service-worker.js")
.then(() => console.log("Service Worker registrado"));
}