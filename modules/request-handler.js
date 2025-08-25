const { readFile } = require('node:fs/promises');
const { join } = require('node:path');

const requestHandler = (
  res,
  statusCode = 200,
  content = { content: 'ok' },
  contentType = 'application/json'
) => {
  res.writeHead(statusCode, {
    'content-type': contentType
  });

  if (contentType === 'application/json') {
    res.write(JSON.stringify(content));
  } else {
    res.write(content);
  }
  res.end();
};

const renderHtmlPage = async (res, htmlPagePath) => {
  const html = await readFile(
    join(__dirname, `../views/${htmlPagePath}`),
    'utf8'
  );

  requestHandler(res, 200, html, 'text/html');
};

const renderJsFile = async (res, jsFilePath) => {
  const jsFile = await readFile(
    join(__dirname, `../public/${jsFilePath}`),
    'utf8'
  );

  requestHandler(res, 200, jsFile, 'application/javascript');
};

const parseFormRequest = (body) => {
  const properties = body.split('&');

  const parsedBody = {};
  for (const property of properties) {
    const [key, value] = property.split('=');
    if (key === 'id') {
      parsedBody[key] = Number(value);
    } else if (key === 'title') {
      parsedBody[key] = value.replaceAll('+', ' ');
    } else {
      parsedBody[key] = value;
    }
  }

  return parsedBody;
};

module.exports = {
  requestHandler,
  renderHtmlPage,
  renderJsFile,
  parseFormRequest
};
