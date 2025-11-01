const API_URL = "https://crudcrud.com/api/375c30d9d1704fb8b29833b35aa44c2f/newNote";

// DOM elements
const form = document.getElementById("noteForm");
const titleInput = document.getElementById("title");
const descInput = document.getElementById("description");
const noteList = document.getElementById("noteList");
const filterInput = document.getElementById("filter");
const totalCount = document.getElementById("totalCount");
const filteredCount = document.getElementById("filteredCount");

// Load existing notes when the page loads
window.addEventListener("DOMContentLoaded", getNotes);

// Handle form submission
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const newNote = {
    title: titleInput.value.trim(),
    description: descInput.value.trim(),
  };

  if (!newNote.title || !newNote.description) {
    alert("Please enter both title and description");
    return;
  }

  try {
    const response = await axios.post(API_URL, newNote);
    displayNote(response.data);
    updateCounters();
  } catch (error) {
    console.error("Error adding note:", error);
  }

  // Clear form
  titleInput.value = "";
  descInput.value = "";
});

// Fetch all notes from CRUDCRUD
async function getNotes() {
  try {
    const response = await axios.get(API_URL);
    noteList.innerHTML = "";
    response.data.forEach((note) => displayNote(note));
    updateCounters();
  } catch (error) {
    console.error("Error fetching notes:", error);
  }
}

// Display a note on the screen
function displayNote(note) {
  const li = document.createElement("li");
  li.className = "list-group-item d-flex justify-content-between align-items-start mb-2";

  const content = document.createElement("div");
  content.innerHTML = `<strong>${note.title}</strong><br>${note.description}`;

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "btn btn-sm btn-danger";
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", () => deleteNote(note._id, li));

  li.appendChild(content);
  li.appendChild(deleteBtn);
  noteList.appendChild(li);
  updateCounters();
}

// Delete note
async function deleteNote(id, liElement) {
  try {
    await axios.delete(`${API_URL}/${id}`);
    liElement.remove();
    updateCounters();
  } catch (error) {
    console.error("Error deleting note:", error);
  }
}

// Filter functionality
filterInput.addEventListener("input", () => {
  const search = filterInput.value.toLowerCase();
  const notes = noteList.getElementsByTagName("li");
  let visibleCount = 0;

  Array.from(notes).forEach((note) => {
    const title = note.textContent.toLowerCase();
    if (title.includes(search)) {
      note.style.display = "flex";
      visibleCount++;
    } else {
      note.style.display = "none";
    }
  });

  filteredCount.textContent = visibleCount;
});

// Update counters
function updateCounters() {
  const total = noteList.getElementsByTagName("li").length;
  totalCount.textContent = total;

  const visible = Array.from(noteList.children).filter(
    (li) => li.style.display !== "none"
  ).length;
  filteredCount.textContent = visible;
}