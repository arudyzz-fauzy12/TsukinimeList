const BASE_URL_API = "https://api.jikan.moe/v4"
const output = document.getElementById("output")

async function getManga() {
    try {
        const response = await fetch(`${BASE_URL_API}/top/manga`)
        const manga = await response.json();
        console.log(manga.data);

        renderManga(manga.data)
    } catch (err) {
        console.log("GAGAL FETCHING DATA MANGA:", err)
    }
}

getManga();

function renderManga(manga) {
    if (!manga || manga.length === 0) {
        output.innerHTML = "";
        return;
    }

    output.innerHTML = "";
    manga.forEach((manga) => {
        const title = manga.title;
        const mangaId = manga.mal_id;
        const images = manga.images.webp.image_url;
        const mangaCard = `
<a href="/detail/${mangaId}">
  <div>
    <img src="${images}" alt="${title}" />
    <div>
      <h3>${title}</h3>
    </div>
  </div>
</a>
`
        output.innerHTML += mangaCard;
    })
}