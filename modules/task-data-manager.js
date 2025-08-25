const { readFile, writeFile } = require('node:fs/promises');
const { join } = require('path');

const readTasks = async () => {
  const tasksAsJson = await readFile(
    join(__dirname, '../tasks-data.json'),
    'utf-8'
  );

  const tasks = JSON.parse(tasksAsJson);

  return tasks;
};

const readTaskById = async (taskId) => {
  const tasks = await readTasks();

  const task = tasks.find((task) => task.id === taskId);

  return task;
};

const writeTasks = async (tasks) => {
  await writeFile(join(__dirname, '../tasks-data.json'), JSON.stringify(tasks));
};

module.exports = { readTasks, readTaskById, writeTasks };
