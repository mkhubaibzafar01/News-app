const searchBox = document.getElementById('search-box');
const searchBtn = document.getElementById('search-btn');
const card = document.getElementById('card-container');
const categoryLinks = document.querySelectorAll('#category p');

const apiKey = "1105afde2ea247be8eca2e0cbc9188f4";

async function fetchNews(query = "Pakistan") {
    try {
        const response = await fetch(`https://newsapi.org/v2/everything?q=${query}&apiKey=${apiKey}`);
        const data = await response.json();

        data.articles.forEach((article) => {
            if (!article.urlToImage) return;

            card.innerHTML += `
                <div class="news-card">
                    <img src="${article.urlToImage}" alt="news">
                    <h3>${article.title}</h3>
                    <p>${article.description ? article.description.slice(0, 100) + "..." : ""}</p>
                    <a href="${article.url}" target="_blank">مزید پڑھیں</a>
                </div>
            `;
        });
    } catch (error) {
        card.innerHTML = "<p>خبریں لوڈ کرنے میں ناکامی، دوبارہ کوشش کریں۔</p>";
    }
}

fetchNews();

searchBtn.addEventListener('click', () => {
    const query = searchBox.value;
    if (query) {
        card.innerHTML = "";
        fetchNews(query);
    }
});

categoryLinks.forEach(link => {
    link.addEventListener('click', () => {
        const query = link.innerText;
        card.innerHTML = "";
        fetchNews(query);
    });
});