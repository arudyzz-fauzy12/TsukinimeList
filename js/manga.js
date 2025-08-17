const BASE_URL_API = "https://api.jikan.moe/v4"
const output = document.getElementById("output")

async function getManga() {
    try {
      const response = await fetch(`${BASE_URL_API}/top/manga`)
      const manga = await response.json();
      console.log(manga.data);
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
    manga.forEach((item) => {
        const title = manga.title;
        const mangaId = manga.mal_id;
        const images = manga.images.webp.small_image_url;
        const mangaCard = `
        <div></div>
        `
    })
}