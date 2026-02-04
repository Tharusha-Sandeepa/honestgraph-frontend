// import axios from "axios";

// const API_BASE_URL = "http://localhost:5000/api";

// export const analyzeChart = async (file, chartType) => {
//   const formData = new FormData();
//   formData.append("file", file);
//   formData.append("chart_type", chartType);

//   const response = await axios.post(
//     `${API_BASE_URL}/analyze`,
//     formData,
//     { headers: { "Content-Type": "multipart/form-data" } }
//   );

//   return response.data;
// };

import axios from "axios";

// API Configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000, // 60 second timeout for analysis
  headers: {
    "Content-Type": "multipart/form-data",
  },
});

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === "ECONNABORTED") {
      console.error("Request timeout - analysis took too long");
      throw new Error("Analysis timeout. Please try with a smaller image.");
    }
    if (!error.response) {
      console.error("Network error - server may be offline");
      throw new Error("Unable to connect to server. Please check your connection.");
    }
    throw error;
  }
);

/**
 * Analyze a chart image for visual manipulations
 * @param {File} file - The chart image file to analyze
 * @param {string} chartType - Type of chart ('bar', 'line', 'pie')
 * @returns {Promise<Object>} Analysis results
 */
export const analyzeChart = async (file, chartType) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("chart_type", chartType);

  try {
    const response = await apiClient.post("/analyze", formData);
    return response.data;
  } catch (error) {
    console.error("Chart analysis failed:", error);
    
    // Re-throw with user-friendly message
    if (error.response?.data?.error) {
      throw new Error(error.response.data.error);
    }
    throw error;
  }
};

/**
 * Health check for the API
 * @returns {Promise<boolean>} True if API is healthy
 */
export const checkApiHealth = async () => {
  try {
    const response = await apiClient.get("/health", { timeout: 5000 });
    return response.status === 200;
  } catch {
    return false;
  }
};

export default apiClient;
