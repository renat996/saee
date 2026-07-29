const API_URL = 'https://2ae61cde2e21f8bf.mokky.dev/products';

export async function fetchProducts() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error('Не удалось загрузить товары');
  return res.json();
}

export async function createProduct(product) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product),
  });
  if (!res.ok) throw new Error('Не удалось создать товар');
  return res.json();
}

export async function deleteProduct(id) {
  const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Не удалось удалить товар');
  return id;
} 