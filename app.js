const { createServer } = require('node:http');

const {
  requestHandler,
  parseFormRequest,
  renderHtmlPage,
  renderJsFile
} = require('./modules/request-handler');
const {
  readTasks,
  readTaskById,
  writeTasks
} = require('./modules/task-data-manager');

const server = createServer(async (req, res) => {
  const { method, url } = req;

  // Read all tasks Route
  if (method === 'GET' && url === '/form') {
    renderHtmlPage(res, 'add-task-form.html');
  } else if (method === 'GET' && url === '/ajax') {
    renderHtmlPage(res, 'add-task-ajax.html');
  } else if (method === 'GET' && url === '/add-task.js') {
    renderJsFile(res, 'add-task.js');
  } else if (method === 'GET' && url === '/tasks') {
    // import data
    const tasks = await readTasks();

    // send response
    requestHandler(res, 200, tasks);
  } else if (method === 'GET' && url.startsWith('/tasks/')) {
    // Read task by id
    const taskId = Number(url.slice(7));

    // task id validation
    if (isNaN(taskId)) {
      return requestHandler(res, 400, {
        message: 'use number for task id'
      });
    }

    const task = await readTaskById(taskId);
    if (!task) {
      return requestHandler(res, 404, {
        message: `task id: ${taskId} not found`
      });
    }

    requestHandler(res, 200, task);
  } else if (method === 'POST' && url === '/tasks/add-task') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });

    req.on('end', async () => {
      let requestBody = null;
      try {
        // JSON
        requestBody = JSON.parse(body);
      } catch (err) {
        // Form Request
        requestBody = parseFormRequest(body);
      }

      const tasks = await readTasks();
      const task = tasks.find((task) => task.id === requestBody.id);
      if (!!task) {
        return requestHandler(res, 409, {
          message: `task id: ${requestBody.id} is duplicated.`
        });
      }

      tasks.push(requestBody);

      await writeTasks(tasks);

      requestHandler(res, 201, {
        message: `task id: ${requestBody.id} added successfully.`
      });
    });
  } else {
    requestHandler(res, 404, {
      message: `url: ${url} not Found!`
    });
  }
});

server.listen(8000, '127.0.0.1', () => {
  console.log('Listening on :8000...');
});
