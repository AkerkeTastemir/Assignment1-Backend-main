const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const port = 3000;

app.use(express.static('public'));

app.get('/api', async (req, res) => {
    try {

        const response1 = await fetch('https://randomuser.me/api/');
        const data1 = await response1.json();
        const user = data1.results[0];

        const countryName = user.location.country;

        const response2 = await fetch(`https://restcountries.com/v3.1/name/${countryName}`);
        const data2 = await response2.json();
        const countryInfo = data2[0];

        const currencyCode = Object.keys(countryInfo.currencies)[0];

        const apiKey1 = process.env.EXCHANGE_API_KEY;
        const response3 = await fetch(`https://v6.exchangerate-api.com/v6/${apiKey1}/latest/${currencyCode}`);
        const rateData = await response3.json();

        const apiKey2 = process.env.NEWS_API_KEY;
        const response4 = await fetch(`https://newsapi.org/v2/everything?q=${countryName}&apiKey=${apiKey2}&pageSize=3`);
        const newsData = await response4.json();

        const result = {
            person: {
                name: user.name.first + ' ' + user.name.last,
                city: user.location.city,
                country: countryName,
                img: user.picture.large,
                age: user.dob.age
            },
            country: {
                capital: countryInfo.capital ? countryInfo.capital[0] : 'Нет столицы',
                flag: countryInfo.flags.svg,
                population: countryInfo.population,
                currency: currencyCode
            },
            rates: {
                base: currencyCode,
                usd: rateData.conversion_rates.USD,
                kzt: rateData.conversion_rates.KZT
            },
            news: newsData.articles
        };

        res.json(result);

    } catch (error) {
        res.status(500).send('Что-то пошло не так');
    }
});

app.listen(port, () => {
    console.log(`Сервер запущен тут: http://localhost:${port}`);
});