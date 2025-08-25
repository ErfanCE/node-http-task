const addTaskBtn = document.getElementById('add-task-btn');

addTaskBtn.addEventListener('click', async (e) => {
  e.preventDefault();

  const data = {
    id: document.getElementById('id').value,
    title: document.getElementById('title').value,
    status: document.getElementById('status').value
  };

  const response = await fetch('http://localhost:8000/tasks/add-task', {
    method: 'POST',
    body: JSON.stringify(data),
    headers: {
      'content-type': 'application/json'
    }
  });

  const responseAsJson = await response.json();

  console.log(responseAsJson);

  document.getElementById('p').textContent = responseAsJson.message;
});
