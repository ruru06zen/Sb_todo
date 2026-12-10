const $ = selector => document.querySelector(selector);
const titleInput = $('#title');
const dateInput = $('#date');
const pageTitle = $('#page-title');
const editDialog = $('#edit-dialog');
const editTitle = $('#edit-title');
const editDate = $('#edit-date');
let editedTask;
let tasks = [
  {title:'整理本周的学习计划', date:'', done:false},
  {title:'复习 Git 分支与合并', date:'', done:false},
  {title:'创建我的第一份待办清单', date:'', done:true}
];
let direction = 0;

function draw() {
  $('#sort').textContent = direction === 0 ? '按截止日期排序' : '截止日期 ' + (direction === 1 ? '↑' : '↓');
  const list = $('ul');
  list.replaceChildren();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (const task of tasks) {
    const row = document.createElement('li');
    row.innerHTML = '<label><input type="checkbox"><span></span></label><small></small><div class="actions"><button class="edit" type="button">编辑</button><button class="delete" type="button">删除</button></div>';
    const check = row.querySelector('input');
    check.checked = task.done;
    check.onchange = () => { task.done = check.checked; saveAndDraw(); };
    row.querySelector('span').textContent = task.title;
    const overdue = task.date && !task.done && new Date(task.date + 'T00:00:00') < today;
    const date = row.querySelector('small');
    date.textContent = (overdue ? '已逾期 · ' : '') + task.date;
    if (overdue) date.className = 'late';
    row.querySelector('.edit').onclick = () => {
      editedTask = task;
      editTitle.value = task.title;
      editDate.value = task.date;
      editDialog.showModal();
      editTitle.select();
    };
    row.querySelector('.delete').onclick = () => { tasks.splice(tasks.indexOf(task), 1); saveAndDraw(); };
    list.append(row);
  }
  if (!tasks.length) list.textContent = '清单为空，可以添加第一项待办。';
  const done = tasks.filter(task => task.done).length;
  $('output').textContent = '共 ' + tasks.length + ' 项 · 待完成 ' + (tasks.length - done) + ' 项 · 已完成 ' + done + ' 项';
  $('#finish').disabled = done === tasks.length;
  $('#sort').disabled = tasks.length < 2;
  updateClearButton(done);
}

function sortTasks() {
  tasks.sort((a, b) => {
    if (!a.date || !b.date) return Number(!a.date) - Number(!b.date);
    return direction * a.date.localeCompare(b.date);
  });
}

$('#edit-cancel').onclick = () => editDialog.close();
$('#edit-form').onsubmit = event => {
  event.preventDefault();
  const title = editTitle.value.trim();
  if (!title) {
    editTitle.value = '';
    editTitle.reportValidity();
    return;
  }
  editedTask.title = title;
  editedTask.date = editDate.value;
  if (direction) sortTasks();
  editDialog.close();
  saveAndDraw();
  document.querySelectorAll('li .edit')[tasks.indexOf(editedTask)].focus();
};

$('main form').onsubmit = event => {
  event.preventDefault();
  const title = titleInput.value.trim();
  if (!title) { titleInput.value = ''; titleInput.reportValidity(); return; }
  tasks.push({title, date:dateInput.value, done:false});
  if (direction) sortTasks();
  event.target.reset();
  titleInput.focus();
  saveAndDraw();
};
$('#sort').onclick = () => {
  direction = direction === 1 ? -1 : 1;
  sortTasks();

  saveAndDraw();
};
$('#finish').onclick = () => { tasks.forEach(task => task.done = true); saveAndDraw(); };

function updateClearButton(done) {
  $('#clear').disabled = done === 0;
}
$('#clear').onclick = () => {
  for (let i = tasks.length - 1; i >= 0; i--) {
    if (tasks[i].done) tasks.splice(i, 1);
  }
  saveAndDraw();
};
const storageKey = 'xuan-todo:v1:' + location.pathname.replace(/index\.html$/, '');

function saveAndDraw() {
  draw();
  try {
    localStorage.setItem(storageKey, JSON.stringify({tasks, direction, pageTitle: pageTitle.value.trim() || '我的待办'}));
  } catch {
    $('output').textContent += ' · 本次修改未能保存到浏览器';
  }
}

function restore() {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved === null) return;
  if (!Array.isArray(saved.tasks) || !saved.tasks.every(task =>
    task && typeof task.title === 'string' && typeof task.date === 'string' &&
    typeof task.done === 'boolean')) throw new Error('清单格式异常');
  tasks = saved.tasks;
  direction = [-1, 1].includes(saved.direction) ? saved.direction : 0;
  if (typeof saved.pageTitle === 'string' && saved.pageTitle.trim()) {
    pageTitle.value = saved.pageTitle.trim();
    document.title = pageTitle.value;
  }
}

pageTitle.addEventListener('change', () => {
  pageTitle.value = pageTitle.value.trim() || '我的待办';
  document.title = pageTitle.value;
  saveAndDraw();
});
pageTitle.addEventListener('keydown', event => {
  if (event.key === 'Enter' && !event.isComposing) {
    event.preventDefault();
    pageTitle.blur();
  }
});

try {
  restore();
  draw();
} catch {
  draw();
  $('output').textContent += ' · 无法读取本地清单';
}
