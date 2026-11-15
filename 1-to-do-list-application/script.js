const listContainer = document.getElementById('list-container');
const inputBox = document.getElementById('input-box');

function addTask() {
  if (inputBox.value === '') {
    alert('Enter some data.');
  } else {
    const li = document.createElement('li');
    li.innerHTML = inputBox.value;
    listContainer.appendChild(li);

    const span = document.createElement('span');
    span.innerHTML = '\u00d7';
    li.appendChild(span);
  }
  inputBox.value = '';
  saveTask();
}

listContainer.addEventListener('click', function (event) {
  if (event.target.tagName === 'LI') {
    event.target.classList.toggle('checked');
    saveTask();
  } else if (event.target.tagName === 'SPAN') {
    event.target.parentElement.remove();
    saveTask();
  }
});

const localStorageId = 'TODO_LIST_DATA';

function saveTask() {
  localStorage.setItem(localStorageId, listContainer.innerHTML);
}

function showTask() {
  listContainer.innerHTML = localStorage.getItem(localStorageId);
}

showTask();
