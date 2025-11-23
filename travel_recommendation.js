// ----------------------------
// Navigation functionality
// ----------------------------

const sections = {
    home: document.querySelector('.home-section'),
    about: document.querySelector('.about-section'),
    contact: document.querySelector('.contact-section')
};

// Ensure Home is visible on first load
sections.home.classList.remove('hidden');

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const target = this.getAttribute('href').substring(1);

        // Hide search results if open
        clearResults();

        // Hide all sections
        Object.values(sections).forEach(sec => sec.classList.add('hidden'));

        // Show target section
        if (sections[target]) {
            sections[target].classList.remove('hidden');
        }

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});


// ----------------------------
// Search recommendations function
// ----------------------------
function searchRecommendations() {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    const resultsSection = document.getElementById('results');
    const resultsContent = document.getElementById('resultsContent');

    if (!query) {
        resultsContent.innerHTML = `<p class="error-message">Please enter a valid search query</p>`;
        resultsSection.classList.remove('hidden');
        return;
    }

    fetch('travel_recommendation_api.json')
        .then(res => res.json())
        .then(data => {
            let results = [];

            // Category matching
            if (query.includes("beach")) {
                results = data.beaches || [];
            } else if (query.includes("temple")) {
                results = data.temples || [];
            } else if (query.includes("country") || query.includes("countries")) {
                if (data.countries) {
                    data.countries.forEach(c => {
                        if (c.cities) results.push(...c.cities);
                    });
                }
            } else {
                // Search in countries and cities
                if (data.countries) {
                    data.countries.forEach(country => {
                        if (country.name.toLowerCase().includes(query)) {
                            if (country.cities) results.push(...country.cities);
                        } else if (country.cities) {
                            country.cities.forEach(city => {
                                if (city.name.toLowerCase().includes(query)) {
                                    results.push(city);
                                }
                            });
                        }
                    });
                }

                // Search in beaches
                (data.beaches || []).forEach(b => {
                    if (b.name.toLowerCase().includes(query)) results.push(b);
                });

                // Search in temples
                (data.temples || []).forEach(t => {
                    if (t.name.toLowerCase().includes(query)) results.push(t);
                });
            }

            results.length
                ? displayResults(results)
                : showNoResults();
        })
        .catch(err => {
            console.error("Error:", err);
            resultsContent.innerHTML = `<p class="error-message">Unable to load recommendations.</p>`;
            resultsSection.classList.remove('hidden');
        });
}

function showNoResults() {
    const resultsSection = document.getElementById('results');
    const resultsContent = document.getElementById('resultsContent');
    resultsContent.innerHTML = `<p class="error-message">No recommendations found for your search.</p>`;
    resultsSection.classList.remove('hidden');
}


// ----------------------------
// Display results
// ----------------------------
function displayResults(results) {
    const resultsSection = document.getElementById('results');
    const resultsContent = document.getElementById('resultsContent');

    resultsContent.innerHTML = results.map(item => `
        <div class="recommendation-card">
            <img src="${item.imageUrl || 'https://via.placeholder.com/200x150'}" alt="${item.name}">
            <div class="recommendation-info">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
            </div>
        </div>
    `).join('');

    resultsSection.classList.remove('hidden');
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}


// ----------------------------
// Clear results
// ----------------------------
function clearResults() {
    document.getElementById('searchInput').value = '';
    document.getElementById('results').classList.add('hidden');
    document.getElementById('resultsContent').innerHTML = '';
}


// ----------------------------
// Contact form submission
// ----------------------------
function handleSubmit(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    console.log("Form submitted:", { name, email, message });

    alert("Thank you for your message! We will get back to you soon.");

    event.target.reset();
}


// ----------------------------
// Press Enter to search
// ----------------------------
document.getElementById('searchInput').addEventListener('keypress', e => {
    if (e.key === 'Enter') searchRecommendations();
});
