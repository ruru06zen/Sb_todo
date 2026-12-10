const $ = selector => document.querySelector(selector);
const titleInput = $('#title');
const dateInput = $('#date');
const tasks = [
  {title:'整理本周的学习计划', date:'', done:false},
  {title:'复习 Git 分支与合并', date:'', done:false},
  {title:'创建我的第一份待办清单', date:'', done:true}
];
let direction = 0;

function draw() {
  const list = $('ul');
  list.replaceChildren();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (const task of tasks) {
    const row = document.createElement('li');
    row.innerHTML = '<label><input type="checkbox"><span></span></label><small></small><button type="button">删除</button>';
    const check = row.querySelector('input');
    check.checked = task.done;
    check.onchange = () => { task.done = check.checked; draw(); };
    row.querySelector('span').textContent = task.title;
    const overdue = task.date && !task.done && new Date(task.date + 'T00:00:00') < today;
    const date = row.querySelector('small');
    date.textContent = (overdue ? '已逾期 · ' : '') + task.date;
    if (overdue) date.className = 'late';
    row.querySelector('button').onclick = () => { tasks.splice(tasks.indexOf(task), 1); draw(); };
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

$('form').onsubmit = event => {
  event.preventDefault();
  const title = titleInput.value.trim();
  if (!title) { titleInput.value = ''; titleInput.reportValidity(); return; }
  tasks.push({title, date:dateInput.value, done:false});
  if (direction) sortTasks();
  event.target.reset();
  titleInput.focus();
  draw();
};
$('#sort').onclick = () => {
  direction = direction === 1 ? -1 : 1;
  sortTasks();
  $('#sort').textContent = '截止日期 ' + (direction === 1 ? '↑' : '↓');
  draw();
};
$('#finish').onclick = () => { tasks.forEach(task => task.done = true); draw(); };

function updateClearButton(done) {
  $('#clear').disabled = done === 0;
}
$('#clear').onclick = () => {
  for (let i = tasks.length - 1; i >= 0; i--) {
    if (tasks[i].done) tasks.splice(i, 1);
  }
  draw();
};
draw();

