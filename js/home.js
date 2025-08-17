const BASE_URL_API = "https://api.jikan.moe/v4"
const output = document.getElementById("output")

async function getAnime() {
    try {
      const response = await fetch (`${BASE_URL_API}/top/anime`);
      const anime = await response.json();
      console.log(anime.data);
      
      renderAnimes(anime.data)
    } catch (error) {
      console.log('Gagal fetch data anime', error);
    }
    
}

getAnime();

function renderAnimes(animes) {
    if (!animes || animes.length === 0) {
        output.innerHTML = "";
        return;
    }

    output.innerHTML = "";
    animes.forEach((anime) => {
        const title = anime.title;
        const images = anime.images.webp.image_url;
        const animeId = anime.mal_id;
        const animeCard = `
        <a class="inline-block bg-black" href="">
          <img class="object-cover w-100 h-auto" src="${images}" alt="${title}" />
          <h3 class="font-semibold text-lime-100 text-2xl tracking-wide">${title}</h3>
        </a>
        `
        output.innerHTML += animeCard;
    })
}