let data = [];
let counter = 1;

function addRow() {
  const name = document.getElementById('name').value.trim();
  const gender = document.getElementById('gender').value;
  const age = document.getElementById('age').value.trim();
  const birth = document.getElementById('birth').value;

  if (!name || !gender || !age || !birth) {
    alert("Please fill all fields.");
    return;
  }

  data.push({ id: counter++, name, gender, age, birth });
  renderTable();
  clearInputs();
}

function clearInputs() {
  document.getElementById('name').value = '';
  document.getElementById('gender').value = '';
  document.getElementById('age').value = '';
  document.getElementById('birth').value = '';
}

function renderTable() {
  const tbody = document.getElementById('tableBody');
  tbody.innerHTML = '';

  data.forEach((item, index) => {
    const row = document.createElement('tr');
    row.classList.add("fade-in");
    row.setAttribute("data-id", item.id); // store id
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${item.name}</td>
      <td>${item.gender}</td>
      <td>${item.age}</td>
      <td>${item.birth}</td>
      <td>
        <button onclick="editRow(${item.id})">Edit</button>
        <button onclick="deleteRow(${item.id})">Delete</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

function editRow(id) {
  const row = [...document.querySelectorAll('#tableBody tr')].find(r => r.dataset.id == id);
  const item = data.find(d => d.id === id);

  row.innerHTML = `
    <td>${[...row.parentNode.children].indexOf(row) + 1}</td>
    <td><input type="text" value="${item.name}" class="fade-in"></td>
    <td>
      <select class="fade-in">
        <option value="Male" ${item.gender==="Male"?"selected":""}>Male</option>
        <option value="Female" ${item.gender==="Female"?"selected":""}>Female</option>
      </select>
    </td>
    <td><input type="number" value="${item.age}" class="fade-in"></td>
    <td><input type="date" value="${item.birth}" class="fade-in"></td>
    <td>
      <button onclick="saveRow(${id}, this)">Save</button>
      <button onclick="deleteRow(${id})">Delete</button>
    </td>
  `;
}

function saveRow(id, btn) {
  const row = btn.closest('tr');
  const inputs = row.querySelectorAll('input, select');
  const updated = {
    id,
    name: inputs[0].value.trim(),
    gender: inputs[1].value,
    age: inputs[2].value.trim(),
    birth: inputs[3].value
  };

  data = data.map(item => item.id === id ? updated : item);
  renderTable();

  const newRow = [...document.querySelectorAll('#tableBody tr')].find(r => r.dataset.id == id);
  newRow.classList.add("highlight");
  setTimeout(() => newRow.classList.remove("highlight"), 800);
}

function deleteRow(id) {
  data = data.filter(item => item.id !== id);
  renderTable();
}

function searchTable() {
  const filter = document.getElementById('search').value.toLowerCase();
  const rows = document.querySelectorAll('#tableBody tr');
  rows.forEach(row => {
    const text = row.innerText.toLowerCase();
    row.style.display = text.includes(filter) ? '' : 'none';
  });
}
