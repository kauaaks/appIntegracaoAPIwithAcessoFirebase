import axios from "axios";

export const api = axios.create({
  baseURL: "https://apiprodutosnike.webapptech.site/api",
  timeout: 8000
});
