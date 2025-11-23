// Navigation functionality
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = this.getAttribute('href').substring(1);
        
        // Hide all sections
        document.querySelectorAll('.home-section, .about-section, .contact-section').forEach(section => {
            section.classList.add('hidden');
        });
        
        // Show target section
        if (target === 'home') {
            document.querySelector('.home-section').classList.remove('hidden');
        } else if (target === 'about') {
            document.querySelector('.about-section').classList.remove('hidden');
        } else if (target === 'contact') {
            document.querySelector('.contact-section').classList.remove('hidden');
        }
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

// Search recommendations function
function searchRecommendations() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase().trim();
    const resultsSection = document.getElementById('results');
    const resultsContent = document.getElementById('resultsContent');
    
    if (!searchInput) {
        resultsContent.innerHTML = '<p class="error-message">Please enter a valid search query</p>';
        resultsSection.classList.remove('hidden');
        return;
    }
    
    // Fetch data from JSON file
    fetch('travel_recommendation_api.json')
        .then(response => response.json())
        .then(data => {
            let results = [];
            
            // Search for beaches
            if (searchInput.includes('beach') || searchInput.includes('beaches')) {
                results = data.beaches || [];
            }
            // Search for temples
            else if (searchInput.includes('temple') || searchInput.includes('temples')) {
                results = data.temples || [];
            }
            // Search for countries
            else if (searchInput.includes('country') || searchInput.includes('countries')) {
                // Flatten all cities from all countries
                if (data.countries) {
                    data.countries.forEach(country => {
                        if (country.cities) {
                            results = results.concat(country.cities);
                        }
                    });
                }
            }
            // Search by specific country or city name
            else {
                // Search in countries
                if (data.countries) {
                    data.countries.forEach(country => {
                        if (country.name.toLowerCase().includes(searchInput)) {
                            if (country.cities) {
                                results = results.concat(country.cities);
                            }
                        }
                    });
                }
                
                // Search in beaches
                if (data.beaches) {
                    data.beaches.forEach(beach => {
                        if (beach.name.toLowerCase().includes(searchInput)) {
                            results.push(beach);
                        }
                    });
                }
                
                // Search in temples
                if (data.temples) {
                    data.temples.forEach(temple => {
                        if (temple.name.toLowerCase().includes(searchInput)) {
                            results.push(temple);
                        }
                    });
                }
            }
            
            // Display results
            if (results.length > 0) {
                displayResults(results);
            } else {
                resultsContent.innerHTML = '<p class="error-message">No recommendations found for your search.</p>';
                resultsSection.classList.remove('hidden');
            }
        })
        .catch(error => {
            console.error('Error fetching data:', error);
            resultsContent.innerHTML = '<p class="error-message">Error loading recommendations. Please try again.</p>';
            resultsSection.classList.remove('hidden');
        });
}

// Display results function
function displayResults(results) {
    const resultsSection = document.getElementById('results');
    const resultsContent = document.getElementById('resultsContent');
    
    let html = '';
    
    results.forEach(item => {
        html += `
            <div class="recommendation-card">
                <img src="${item.imageUrl}" alt="${item.name}">
                <div class="recommendation-info">
                    <h3>${item.name}</h3>
                    <p>${item.description}</p>
                </div>
            </div>
        `;
    });
    
    resultsContent.innerHTML = html;
    resultsSection.classList.remove('hidden');
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Clear results function
function clearResults() {
    document.getElementById('searchInput').value = '';
    document.getElementById('results').classList.add('hidden');
    document.getElementById('resultsContent').innerHTML = '';
}

// Handle form submission
function handleSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Here you would typically send this data to a server
    console.log('Form submitted:', { name, email, message });
    
    alert('Thank you for your message! We will get back to you soon.');
    
    // Clear form
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('message').value = '';
}

// Allow Enter key to trigger search
document.getElementById('searchInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        searchRecommendations();
    }
});
