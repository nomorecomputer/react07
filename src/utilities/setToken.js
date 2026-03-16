import axios from "axios";
export const API_PATH = import.meta.env.VITE_API_PATH;
export const COOKIE_NAME = import.meta.env.VITE_COOKIE_NAME;
export const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE });

export const setApiToken = (token) => {
  axios.create({
    baseURL: import.meta.env.VITE_API_BASE,
  }).defaults.headers.common["Authorization"] = token;
};
