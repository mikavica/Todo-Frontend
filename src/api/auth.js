import api from "./api"

export async function login(username,password) {
    const res = await api.post("/auth/login", { username,password });
    const data = res.data;
    localStorage.setItem("token", data.token);
    return data;
}