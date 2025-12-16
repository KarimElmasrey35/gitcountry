document.getElementById("search").addEventListener('click', () => {

    let inputValue = document.getElementsByClassName("input-value")[0].value.trim();
    let cardContainer = document.getElementsByClassName("cards-container")[0];

    // فضي الكروت القديمة
    cardContainer.innerHTML = "<h3 style='color:white'>جاري البحث...</h3>";

    fetch(`https://restcountries.com/v3.1/name/${inputValue}?fields=name,capital,region,currencies,languages,population,flags`)
        .then(res => res.json())
        .then(data => {

            // لو مفيش بيانات
            if (!Array.isArray(data)) {
                cardContainer.innerHTML = "<h3 style='color:red'>لا توجد دولة بهذا الاسم</h3>";
                return;
            }

            cardContainer.innerHTML = ""; // فضي بعد ما اتأكد إنه في بيانات

            data.forEach(country => {

                let language = Object.values(country.languages || { "": "غير متوفر" })[0];
                let currencyObj = Object.values(country.currencies || { "": { name: "غير متوفر", symbol: "" } })[0];

                let capital = country.capital?.[0] || "غير متوفر";

                cardContainer.innerHTML += `
                    <div class="country-card">
                        <img src="${country.flags.png}" class="flag-img" alt="${country.flags.alt}">
                        <h3>${country.name.common}</h3>
                        <h5>العاصمة: ${capital}</h5>
                        <h5>المنطقة: ${country.region}</h5>
                        <h5>اللغة: ${language}</h5>
                        <h5>العملة: ${currencyObj.symbol} - ${currencyObj.name}</h5>
                        <h5>عدد السكان: ${country.population.toLocaleString()}</h5>
                    </div>
                `;
            });
        })

        // لو حدث خطاء
        .catch(err => {
            cardContainer.innerHTML = "<h3 style='color:red'>حدث خطأ أثناء جلب البيانات</h3>";
        });
});