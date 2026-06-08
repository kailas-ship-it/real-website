// Dark Mode Toggle
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme') || 'light';
document.body.classList.toggle('dark-mode', savedTheme === 'dark');
updateThemeIcon();

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    updateThemeIcon();
});

function updateThemeIcon() {
    const icon = themeToggle.querySelector('i');
    if (document.body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// Hamburger Menu
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close menu when link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Species Grid Rendering
function renderSpeciesGrid(species = speciesData) {
    const container = document.getElementById('speciesContainer');
    container.innerHTML = '';

    if (species.length === 0) {
        container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #666;">No species found matching your criteria.</p>';
        return;
    }

    species.forEach(sp => {
        const statusClass = `status-${sp.status.toLowerCase().replace(' ', '-')}`;
        const card = document.createElement('div');
        card.className = 'species-card';
        card.innerHTML = `
            <img src="${sp.image}" alt="${sp.name}" class="card-image">
            <div class="card-content">
                <span class="card-status ${statusClass}">${sp.status}</span>
                <h3>${sp.name}</h3>
                <p class="scientific-name">${sp.scientificName}</p>
                <div class="card-info">
                    <p><strong>Type:</strong> ${sp.type}</p>
                    <p><strong>Status:</strong> ${sp.status}</p>
                </div>
                <button class="card-btn" onclick="openModal(${sp.id})">Learn More</button>
            </div>
        `;
        container.appendChild(card);
    });
}

// Search Functionality
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', filterSpecies);

// Filter Functionality
const statusFilter = document.getElementById('statusFilter');
const typeFilter = document.getElementById('typeFilter');

statusFilter.addEventListener('change', filterSpecies);
typeFilter.addEventListener('change', filterSpecies);

function filterSpecies() {
    const searchTerm = searchInput.value.toLowerCase();
    const statusValue = statusFilter.value;
    const typeValue = typeFilter.value;

    const filtered = speciesData.filter(sp => {
        const matchesSearch = sp.name.toLowerCase().includes(searchTerm) || 
                              sp.scientificName.toLowerCase().includes(searchTerm);
        const matchesStatus = !statusValue || sp.status === statusValue;
        const matchesType = !typeValue || sp.type === typeValue;

        return matchesSearch && matchesStatus && matchesType;
    });

    renderSpeciesGrid(filtered);
}

// Modal Functionality
const modal = document.getElementById('speciesModal');
const closeBtn = document.querySelector('.close');

closeBtn.addEventListener('click', closeModal);

window.addEventListener('click', (event) => {
    if (event.target === modal) {
        closeModal();
    }
});

function openModal(speciesId) {
    const species = speciesData.find(s => s.id === speciesId);
    if (!species) return;

    const statusClass = `status-${species.status.toLowerCase().replace(' ', '-')}`;
    let content = `
        <div class="modal-detail">
            <span class="close">&times;</span>
            <h2>${species.name}</h2>
            <p class="scientific-name">${species.scientificName}</p>
            <span class="modal-status ${statusClass}">${species.status}</span>
            
            <img src="${species.image}" alt="${species.name}" class="modal-image">
            
            <div class="detail-section">
                <h3>Biology & Physical Characteristics</h3>
                <div class="info-grid">
                    <div class="info-item">
                        <strong>Length/Height</strong>
                        <p>${species.biology.length}</p>
                    </div>
                    <div class="info-item">
                        <strong>Weight</strong>
                        <p>${species.biology.weight}</p>
                    </div>
                    <div class="info-item">
                        <strong>Diet</strong>
                        <p>${species.biology.diet}</p>
                    </div>
                    <div class="info-item">
                        <strong>Lifespan</strong>
                        <p>${species.biology.lifespan}</p>
                    </div>
                </div>
                <p style="margin-top: 15px;"><strong>Reproduction:</strong> ${species.biology.reproduction}</p>
            </div>
            
            <div class="detail-section">
                <h3>Ecosystem Role</h3>
                <ul class="list-items">
                    ${species.ecosystemRole.map(role => `<li>${role}</li>`).join('')}
                </ul>
            </div>
            
            <div class="detail-section">
                <h3>Habitat in the Amazon</h3>
                <p>${species.habitatAmazon}</p>
            </div>
            
            <div class="detail-section">
                <h3>Main Causes of Population Decline</h3>
                <ul class="list-items">
                    ${species.causesOfDecline.map(cause => `<li>${cause}</li>`).join('')}
                </ul>
            </div>
            
            <div class="detail-section">
                <h3>Conservation Efforts</h3>
                <ul class="list-items">
                    ${species.conservationEfforts.map(effort => `<li>${effort}</li>`).join('')}
                </ul>
            </div>
            
            <div class="detail-section">
                <h3>Scientific References</h3>
                <ul class="list-items">
                    ${species.scientificSources.map(source => `<li>${source}</li>`).join('')}
                </ul>
            </div>
        </div>
    `;

    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = content;

    // Add close button functionality for modal close
    const newCloseBtn = modalBody.querySelector('.close');
    newCloseBtn.addEventListener('click', closeModal);

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderSpeciesGrid();
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll animation for cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe species cards when rendered
function setupCardObserver() {
    document.querySelectorAll('.species-card').forEach(card => {
        observer.observe(card);
    });
}

// Update observer after filtering
const originalFilter = filterSpecies;
window.filterSpecies = function() {
    originalFilter();
    setTimeout(setupCardObserver, 0);
};

// Initial setup
setTimeout(setupCardObserver, 0);