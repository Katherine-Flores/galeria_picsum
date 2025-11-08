export async function getPhotos() {
  const res = await fetch(`https://picsum.photos/v2/list`);
  const data = await res.json();

  console.log("Respuesta completa de la API:", data);

  return data;
}

getPhotos();
