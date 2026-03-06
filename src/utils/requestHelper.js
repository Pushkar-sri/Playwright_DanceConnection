// Lightweight wrapper for Playwright APIRequestContext usage in tests

async function get(request, url, options = {}) {
  return await request.get(url, options);
}

async function post(request, url, data = {}, options = {}) {
  return await request.post(url, { data, ...options });
}

module.exports = { get, post };
