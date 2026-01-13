export function login({ email, password, role }) {
  // fake auth (replace with API later)
  if (!email || !password) return null;

  const user = {
    email,
    role, // "student" | "admin"
  };

  localStorage.setItem("user", JSON.stringify(user));
  localStorage.setItem("isLoggedIn", "true");
  return user;
}

export function logout() {
  localStorage.removeItem("user");
  localStorage.removeItem("isLoggedIn");
}

export function getUser() {
  const raw = localStorage.getItem("user");
  return raw ? JSON.parse(raw) : null;
}

export function isLoggedIn() {
  return localStorage.getItem("isLoggedIn") === "true";
}
