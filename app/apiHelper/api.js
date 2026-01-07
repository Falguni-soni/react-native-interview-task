const BASE_URL = 'http://3.7.81.243/projects/plie-api/public/api';

const DEFAULT_TIMEOUT = 15000;

const requestWithTimeout = (promise, timeout) =>
  Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Request timeout')), timeout),
    ),
  ]);

const buildFormData = data => {
  const formData = new FormData();
  Object.keys(data).forEach(key => {
    formData.append(key, data[key]);
  });
  return formData;
};

export const api = async ({
  endpoint,
  method = 'POST',
  data = null,
  token = null,
  isJson = false,
}) => {
  const headers = {
    Accept: 'application/json',
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const options = {
    method,
    headers,
  };

  if (data) {
    if (isJson) {
      headers['Content-Type'] = 'application/json';
      options.body = JSON.stringify(data);
    } else {
      options.body = buildFormData(data);
    }
  }

  try {
    const response = await requestWithTimeout(
      fetch(`${BASE_URL}/${endpoint}`, options),
      DEFAULT_TIMEOUT,
    );

    const result = await response.json();

    if (!response.ok) {
      throw result;
    }

    return result;
  } catch (error) {
    throw error;
  }
};
