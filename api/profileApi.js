import axios from "axios";
import { getEnvVariables } from "../helpers/getEnvVariables";

const { REACT_APP_API_URL } = getEnvVariables();

const profileApi = axios.create({
  baseURL: REACT_APP_API_URL,
});

// Todo: configurar interceptores
profileApi.interceptors.request.use((config) => {
  config.headers = {
    ...config.headers,
    // "x-token": localStorage.getItem("token"),
  };

  return config;
});

export default profileApi;
