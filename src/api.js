const BASE_URL = "http://localhost:3000"; // json-server URL

export const fetchProducts = async () => {
  const res = await fetch(`${BASE_URL}/coffee`);
  return res.json();
};

export const addProduct = async (product) => {
  const res = await fetch(`${BASE_URL}/coffee`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });
  return res.json();
};

export const updateProduct = async (id, updatedFields) => {
  const res = await fetch(`${BASE_URL}/coffee/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedFields),
  });
  return res.json();
};

export const deleteProduct = async (id) => {
  return fetch(`${BASE_URL}/coffee/${id}`, {
    method: "DELETE",
  });
};
