const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8000";

export const checkHealth = () =>
  fetch(`${BASE_URL}/health`).then(r => r.json());

export const validateChart = (file) => {
  const form = new FormData();
  form.append("file", file);
  return fetch(`${BASE_URL}/validate`, { method: "POST", body: form }).then(r => r.json());
};

export const analyseChart = (file) => {
  const form = new FormData();
  form.append("file", file);
  return fetch(`${BASE_URL}/analyse`, { method: "POST", body: form }).then(r => r.json());
};

export const getReportUrl = (pdfUrl) => `${BASE_URL}${pdfUrl}`;
