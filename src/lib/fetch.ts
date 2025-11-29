export const fetchAPI = async<T>(query: string): Promise<T> => {
  const res = await fetch(import.meta.env.WP_GRAPHQL_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Host': 'munayruray.local',  // ← Añade esto
    },
    body: JSON.stringify({ query }),
  });

  const text = await res.text();
  console.log('Status:', res.status);
  console.log('Response:', text.substring(0, 200));

  try {
    const json = JSON.parse(text);
    if (json.errors) throw new Error(json.errors[0].message);
    return json.data;
  } catch (e) {
    console.error('No es JSON válido');
    throw new Error('Respuesta inválida de WordPress');
  }
};