// App Todo dòng lệnh theo HOP_DONG.md: add, list, done.
// Bản dựng lại cố định của Lần 0 (người soạn viết, qua 8/8 test lần 0), dùng khi không còn repo buổi 2.
const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function load() {
  if (!fs.existsSync(DATA_FILE)) return { nextId: 1, tasks: [] };
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function save(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function isValidDate(text) {
  if (typeof text !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(text)) {
    return false;
  }
  const [y, m, d] = text.split('-').map(Number);
  if (m < 1 || m > 12 || d < 1 || d > 31) {
    return false;
  }
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() + 1 === m &&
    dt.getUTCDate() === d
  );
}

function add(args) {
  const hanIdx = args.indexOf('--han');
  let titleArgs = args;
  let due = null;

  if (hanIdx !== -1) {
    if (hanIdx === args.length - 1) {
      fail('Thiếu ngày sau --han (dạng YYYY-MM-DD).');
    }
    if (hanIdx !== args.length - 2) {
      fail('Tùy chọn --han <YYYY-MM-DD> phải nằm ở cuối lệnh.');
    }
    due = args[hanIdx + 1];
    if (!isValidDate(due)) {
      fail(`Ngày hạn không hợp lệ: "${due}".`);
    }
    titleArgs = args.slice(0, hanIdx);
  }

  const title = titleArgs.join(' ').trim();
  if (title === '') fail('Tên việc không được rỗng.');
  const data = load();
  const task = { id: data.nextId, title, done: false };
  if (due !== null) {
    task.due = due;
  }
  data.tasks.push(task);
  data.nextId += 1;
  save(data);
  if (due !== null) {
    console.log(`Đã thêm #${task.id}: ${task.title} (hạn ${task.due})`);
  } else {
    console.log(`Đã thêm #${task.id}: ${task.title}`);
  }
}

function list() {
  const data = load();
  if (data.tasks.length === 0) {
    console.log('Chưa có việc nào.');
    return;
  }
  for (const t of [...data.tasks].sort((a, b) => a.id - b.id)) {
    const dueSuffix = t.due ? ` (hạn ${t.due})` : '';
    console.log(`#${t.id} [${t.done ? 'x' : ' '}] ${t.title}${dueSuffix}`);
  }
}

function done(args) {
  const text = args[0] || '';
  if (!/^\d+$/.test(text)) fail(`Số việc không hợp lệ: "${text}".`);
  const data = load();
  const task = data.tasks.find(t => t.id === Number(text));
  if (!task) fail(`Không có việc #${text}.`);
  task.done = true;
  save(data);
  console.log(`Đã xong #${task.id}: ${task.title}`);
}

const [command, ...args] = process.argv.slice(2);
const commands = { add, list, done };
if (!commands[command]) {
  fail('Cách dùng: node todo.js add "<tên việc>" | list | done <số>');
}
commands[command](args);
