document.getElementById("addBtn").addEventListener("click", addTodo);

function addTodo() {
  const name = document.getElementById("todoName").value.trim();
  const desc = document.getElementById("todoDesc").value.trim();
  const list = document.getElementById("todoList");

  if (name === "" || desc === "") {
    alert("Harap isi nama dan deskripsi todo!");
    return;
  }

  const li = document.createElement("li");
  li.classList.add("todo-item");

  const content = document.createElement("div");
  content.classList.add("todo-content");
  content.innerHTML = `<h3>${name}</h3><p>${desc}</p>`;

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.classList.add("todo-checkbox");

  checkbox.addEventListener("change", () => {
    if (checkbox.checked) {
      li.classList.add("completed");
      setTimeout(() => li.remove(), 600); 
    }
  });

  li.appendChild(content);
  li.appendChild(checkbox);
  list.appendChild(li);

  document.getElementById("todoName").value = "";
  document.getElementById("todoDesc").value = "";
}
