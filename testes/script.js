function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Digite uma tarefa!");
    return;
  }

  const taskList = document.getElementById("taskList");

  // Cria o item da lista
  const li = document.createElement("li");

  // Cria o texto da tarefa
  const span = document.createElement("span");
  span.textContent = taskText;

  // Adiciona funcionalidade de marcar como concluída
  span.addEventListener("click", () => {
    span.classList.toggle("completed");
  });

  // Cria o botão de remover
  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remover";
  removeBtn.style.marginLeft = "10px";
  removeBtn.addEventListener("click", () => {
    taskList.removeChild(li);
  });

  // Adiciona o texto e botão ao item da lista
  li.appendChild(span);
  li.appendChild(removeBtn);

  // Adiciona o item à lista
  taskList.appendChild(li);

  // Limpa o campo de entrada
  taskInput.value = "";
}
