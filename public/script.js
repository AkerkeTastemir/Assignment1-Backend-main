const btn = document.getElementById('generateBtn');
const resultDiv = document.getElementById('result');
const errorMsg = document.getElementById('errorMsg');

btn.addEventListener('click', async () => {
    btn.disabled = true;
    btn.textContent = 'Загрузка... (ждите)';
    errorMsg.style.display = 'none';
    resultDiv.style.display = 'none';

    try {
        const response = await fetch('/api');

        if (!response.ok) {
            throw new Error('Сервер ответил ошибкой');
        }

        const data = await response.json();

        document.getElementById('userImg').src = data.person.img;
        document.getElementById('userName').textContent = data.person.name;
        document.getElementById('userAge').textContent = data.person.age;
        document.getElementById('userCity').textContent = data.person.city;

        document.getElementById('countryName').textContent = data.person.country;
        document.getElementById('countryFlag').src = data.country.flag;
        document.getElementById('capital').textContent = data.country.capital;
        document.getElementById('population').textContent = data.country.population.toLocaleString();

        document.getElementById('currencyCode').textContent = data.rates.base;
        document.querySelectorAll('.base-curr').forEach(el => el.textContent = data.rates.base);
        document.getElementById('rateUsd').textContent = data.rates.usd;
        document.getElementById('rateKzt').textContent = data.rates.kzt;

        const newsList = document.getElementById('newsList');
        newsList.innerHTML = '';

        if (data.news && data.news.length > 0) {
            data.news.forEach(article => {
                const div = document.createElement('div');
                div.className = 'news-item';
                const title = article.title || 'Без названия';
                div.innerHTML = `<a href="${article.url}" target="_blank">${title}</a>`;
                newsList.appendChild(div);
            });
        } else {
            newsList.innerHTML = '<p>Новостей не найдено :(</p>';
        }

        resultDiv.style.display = 'block';

    } catch (err) {
        console.error(err);
        errorMsg.style.display = 'block';
    } finally {
        btn.disabled = false;
        btn.textContent = 'Получить новую личность';
    }
});