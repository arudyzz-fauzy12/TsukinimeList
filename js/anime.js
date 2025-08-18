let currentSearch = '';
let currentGenre = '';
let page = 1;

const BASE_URL_API = "https://api.jikan.moe/v4"
const output = document.getElementById("output")
const genreSelect = document.getElementById("genreSelect")

async function getAnime() {
  try {
    currentGenre = '';
    const response = await fetch(`${BASE_URL_API}/top/anime`);
    const anime = await response.json();
    console.log(anime.data);

    renderAnimes(anime.data)
  } catch (error) {
    console.log('GAGAL FETCH DATA ANIME', error);
  }

}
async function handleSearch() {
  const inputEl = document.getElementById("searchInput");
  if (!inputEl) return;

  const q = inputEl.value.trim();
  if (!q) return;

  output.innerHTML = '';
  page = 1;
  currentGenre = '';
  currentSearch = q;

  // pake param yang benar: q & page
  const url = `${BASE_URL_API}/anime?q=${encodeURIComponent(q)}&page=${page}&sfw=true`;
  try {
    const res = await fetch(url);
    const searchRes = await res.json();

    const onlyStartsWith =
      q.length === 1
        ? searchRes.data.filter(a => a.title?.toLowerCase().startsWith(q.toLowerCase()))
        : searchRes.data;

    renderAnimes(onlyStartsWith);
    page++;
  } catch (err) {
    console.log("GAGAL MENCARI ANIME", err);
  }
}

async function getAnimeGenres() {
  try {
    const response = await fetch(`${BASE_URL_API}/genres/anime`);
    const genresRes = await response.json();
    console.log(genresRes)

    genreSelect.innerHTML = '<option value="">Genre</option>'
    genresRes.data.forEach((genres) => {
      const opt = document.createElement("option");
      opt.value = genres.mal_id
      opt.textContent = genres.name
      genreSelect.appendChild(opt)
    })
  } catch (error) {
    console.log("GAGAL FETCH DATA GENRE ANIME", error)
  }
}

async function filterByGenresAnime(pagenumber = 1) {
  const genreId = genreSelect.value || currentGenre;
  if (!genreId) return;

  try {
    output.innerHTML = "";
    page = pagenumber
    currentGenre = genreId;
    currentSearch = '';

    const res = await fetch(`${BASE_URL_API}/anime?genres=${genreId}`)
    const genresRes = await res.json();
    console.log(genresRes);

    renderAnimes(genresRes.data)
  } catch (err) {
    console.log("GAGAL FILTERING ANIME BY GENRE", err)
  }
}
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
    const score = anime.score;
    const animeCard = `
            <div class="anime-container">
            <a class="anime-card" href="/structure/detail/detail-anime.html/${animeId}">
              <img class="anime-poster" src="${images}" alt="${title}" />
              <h3 class="anime-title">${title}</h3>
              <p class="anime-rating">${getStars(score)} ${score.toFixed(1)}</p>
            </a>
            </div>
        `
    output.innerHTML += animeCard;
  })
}

function getStars(voteAverage) {
  const rating = Math.round(voteAverage / 2)
  let stars = '';
  for (let i = 0; i <= 5; i++) {
    stars += i <= rating 
      ? '<i class="fas fa-star" style="color: gold;"></i>'
      : '<i class="far fa-star" style="color: gold;"></i>';
  }
  return stars;
}
function renderPagination(totalPages) {

}
document.addEventListener("DOMContentLoaded", function () {
  getAnime();
  getAnimeGenres();
})