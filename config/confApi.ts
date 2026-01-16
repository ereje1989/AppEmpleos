import axios from "axios";

export const confApi = axios.create({
    baseURL: "https://remotive.com/api",
});
