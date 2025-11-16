const BASE_URL = "https://animals-api-45hf.onrender.com/api";

export const login = async (username, password) => {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  return await res.json();
};

export const getAnimals = async (token) => {
  const res = await fetch(`${BASE_URL}/animals`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return await res.json();
};

export const getAnimalById = async (token, id) => {
  const res = await fetch(`${BASE_URL}/animals/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  return await res.json();
};

export const createAnimal = async (token, data) => {
  const res = await fetch(`${BASE_URL}/animals`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  return await res.json();
};

export const updateAnimal = async (token, id, data) => {
  const res = await fetch(`${BASE_URL}/animals/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  return await res.json();
};

export const deleteAnimal = async (token, id) => {
  const res = await fetch(`${BASE_URL}/animals/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  return await res.json();
};
