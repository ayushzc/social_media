document.addEventListener("DOMContentLoaded", function() {
    
    // Animate the profile card on scroll
    const profileCard = document.querySelector('.profile-card-container');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                profileCard.classList.add('visible');
                observer.unobserve(profileCard); // Stop observing after animation
            }
        });
    }, {
        threshold: 0.5 // Trigger when 50% of the element is visible
    });

    if (profileCard) {
        observer.observe(profileCard);
    }

    // Change navbar background on scroll
    const navbar = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.9)';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });

});


document.addEventListener("DOMContentLoaded", function() {
    
    // Select all the feature boxes to be animated
    const featureBoxes = document.querySelectorAll('.feature-box');

    // Set up the Intersection Observer
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // If the element is intersecting (in view)
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Stop observing the element after it has become visible
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1 // Trigger when 10% of the item is visible
    });

    // Observe each feature box
    featureBoxes.forEach(box => {
        observer.observe(box);
    });

});

document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.service-btn');
    const contents = document.querySelectorAll('.service-content');

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            // Update button styles
            buttons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Update content visibility
            const tab = button.getAttribute('data-tab');
            contents.forEach(content => {
                content.classList.remove('active');
                if (content.id === tab) {
                    content.classList.add('active');
                }
            });
        });
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Select all toggle links
    const toggleLinks = document.querySelectorAll('.toggle-link');

    toggleLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            // Prevent the default link behavior
            event.preventDefault();

            // Find the collapsible content associated with this link
            // It's assumed to be the div right before the link
            const content = this.previousElementSibling;
            
            // Get the arrow span
            const arrow = this.querySelector('.arrow');

            // Check if the content is currently hidden
            if (content.style.display === 'none') {
                // If hidden, show it
                content.style.display = 'block';
                this.innerHTML = 'Read Less <span class="arrow">&uarr;</span>';
            } else {
                // If visible, hide it
                content.style.display = 'none';
                this.innerHTML = 'Read More <span class="arrow">&darr;</span>';
            }
        });
    });
});

document.addEventListener('DOMContentLoaded', function() {

    const prevButton = document.getElementById('prevBtn');
    const nextButton = document.getElementById('nextBtn');

    if (prevButton) {
        prevButton.addEventListener('click', () => {
            console.log('Previous button clicked!');
            // You can add slider functionality here in a real project
        });
    }

    if (nextButton) {
        nextButton.addEventListener('click', () => {
            console.log('Next button clicked!');
            // You can add slider functionality here in a real project
        });
    }

});

// This file is included as requested.
// For the current static design, no JavaScript is needed.

// Example: You could add a fade-in animation on scroll in the future.
document.addEventListener('DOMContentLoaded', () => {
    console.log("Premium Value section loaded successfully.");
});

document.addEventListener('DOMContentLoaded', () => {
        // --- DATA ---
        const pricingData = {
            high: {
                // Tiers: [followers, price, originalPrice, discount]
                tiers: [
                    { followers: 100, price: 2.95, original: 5.90, off: 50 },
                    { followers: 200, price: 4.95, original: 10.31, off: 52 },
                    { followers: 500, price: 8.95, original: 19.89, off: 55 },
                    { followers: 1000, price: 12.95, original: 36.99, off: 65 },
                    { followers: 2500, price: 24.95, original: 83.16, off: 70 },
                    { followers: 5000, price: 39.95, original: 159.80, off: 75 },
                ]
            },
            super: {
                 tiers: [
                    { followers: 100, price: 4.95, original: 9.90, off: 50 },
                    { followers: 200, price: 8.95, original: 18.65, off: 52 },
                    { followers: 500, price: 11.95, original: 28.45, off: 58 },
                    { followers: 1000, price: 19.95, original: 55.42, off: 64 },
                    { followers: 2500, price: 49.95, original: 127.28, off: 61 },
                    { followers: 5000, price: 89.95, original: 299.83, off: 70 },
                ]
            }
        };

        // --- STATE ---
        let currentQuality = 'high';
        let currentTierIndex = 4; // Default to 2500 followers

        // --- DOM ELEMENTS ---
        const highQualityBtn = document.getElementById('high-quality-btn');
        const superQualityBtn = document.getElementById('super-quality-btn');
        
        const highQualityCard = document.getElementById('high-quality-card');
        const superQualityCard = document.getElementById('super-quality-card');

        const highQualityFeatures = document.getElementById('high-quality-features');
        const superQualityFeatures = document.getElementById('super-quality-features');

        // --- FUNCTIONS ---
        
        function getCardContentHTML(quality) {
            const data = pricingData[quality].tiers;
            const minFollowers = data[0].followers;
            const maxFollowers = data[data.length - 1].followers;
            
            const quantityButtonsHTML = data.map((tier, index) => `
                <button class="quantity-btn" data-index="${index}">
                    <div class="followers">${tier.followers}</div>
                    <div class="off-badge">${tier.off}% OFF</div>
                </button>
            `).join('');
            
            return `
                <div class="slider-container">
                    <input type="range" min="0" max="${data.length - 1}" value="${currentTierIndex}" step="1" class="range-slider">
                    <div class="slider-labels">
                        <span>${minFollowers}</span>
                        <span>${maxFollowers}</span>
                    </div>
                </div>

                <div class="quantity-buttons">
                    ${quantityButtonsHTML}
                </div>

                <div class="price-section">
                    <div class="price-display">
                        <div class="save-badge"></div>
                        <div>
                            <span class="current-price"></span>
                            <span class="original-price"></span>
                        </div>
                    </div>
                    <button class="buy-now-btn">Buy Now</button>
                </div>
            `;
        }

        function updateUI() {
            const qualityData = pricingData[currentQuality];
            const tierData = qualityData.tiers[currentTierIndex];
            const card = document.querySelector(`#${currentQuality}-quality-card`);
            
            // Update prices and badges
            card.querySelector('.save-badge').textContent = `Save ${tierData.off}%`;
            card.querySelector('.current-price').textContent = `$${tierData.price.toFixed(2)}`;
            card.querySelector('.original-price').textContent = `$${tierData.original.toFixed(2)}`;

            // Update quantity buttons active state
            const quantityButtons = card.querySelectorAll('.quantity-btn');
            quantityButtons.forEach((btn, index) => {
                btn.classList.toggle('active', index === currentTierIndex);
            });
            
            // Update slider
            const slider = card.querySelector('.range-slider');
            const sliderValue = card.querySelector('.slider-value');
            
            slider.value = currentTierIndex;

            // Update slider progress gradient
            const progress = (currentTierIndex / (qualityData.tiers.length - 1)) * 100;
            slider.style.setProperty('--slider-progress', `${progress}%`);
            
            // Update floating value label
            sliderValue.textContent = tierData.followers;
            const sliderRect = slider.getBoundingClientRect();
            const thumbPosition = (slider.value / slider.max) * sliderRect.width;
            sliderValue.style.left = `calc(${thumbPosition}px - ${thumbPosition * 0.05}px)`; // A little adjustment
        }

        function switchQuality(quality) {
            currentQuality = quality;

            // Toggle active buttons
            highQualityBtn.classList.toggle('active', quality === 'high');
            superQualityBtn.classList.toggle('active', quality === 'super');
            
            // Toggle visible cards
            highQualityCard.style.display = quality === 'high' ? 'block' : 'none';
            superQualityCard.style.display = quality === 'super' ? 'block' : 'none';
            
            highQualityCard.classList.toggle('active', quality === 'high');
            superQualityCard.classList.toggle('active', quality === 'super');

            // Toggle feature descriptions
            highQualityFeatures.classList.toggle('active', quality === 'high');
            superQualityFeatures.classList.toggle('active', quality === 'super');

            updateUI();
        }

        function addEventListenersToCard(quality) {
            const card = document.querySelector(`#${quality}-quality-card`);
            
            // Quantity buttons
            card.querySelectorAll('.quantity-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    currentTierIndex = parseInt(btn.dataset.index);
                    updateUI();
                });
            });

            // Slider
            const slider = card.querySelector('.range-slider');
            slider.addEventListener('input', () => {
                currentTierIndex = parseInt(slider.value);
                updateUI();
            });
        }
        
        // --- INITIALIZATION ---
        function init() {
            // Inject HTML content into cards
            highQualityCard.innerHTML = getCardContentHTML('high');
            superQualityCard.innerHTML = getCardContentHTML('super');

            // Set up event listeners for quality toggles
            highQualityBtn.addEventListener('click', () => switchQuality('high'));
            superQualityBtn.addEventListener('click', () => switchQuality('super'));

            // Set up event listeners for injected content
            addEventListenersToCard('high');
            addEventListenersToCard('super');
            
            // Initial render
            switchQuality('high');
        }

        init();
    });


    $(document).ready(function(){
    // Initialize Owl Carousel
    var owl = $('.owl-carousel');
    owl.owlCarousel({
        loop: true,        // Enable looping
        margin: 10,        // Space between items
        nav: false,        // Hide default navigation arrows
        autoplay: true,
        autoplayTimeout: 3000,
        autoplayHoverPause:true,
        dots: false,       // Hide navigation dots
        autoPlay: true,
        responsive:{       // Set number of items per screen size
            0:{
                items:1    // 1 item on mobile
            },
            768:{
                items:2    // 2 items on tablets
            },
            992:{
                items:3    // 3 items on small desktops
            },
            1200:{
                items:4    // 4 items on large desktops
            }
        }
    });

    // Custom Navigation Events
    $("#custom-next-btn").click(function(){
        owl.trigger('next.owl.carousel');
    });

    $("#custom-prev-btn").click(function(){
        owl.trigger('prev.owl.carousel');
    });
});

document.addEventListener('DOMContentLoaded', function () {
            const accordionHeaders = document.querySelectorAll('.custom-accordion-header');

            accordionHeaders.forEach(header => {
                header.addEventListener('click', function () {
                    const item = this.parentElement;
                    const content = this.nextElementSibling;
                    const isActive = item.classList.contains('active');

                    // Close all other items
                    document.querySelectorAll('.custom-accordion-item').forEach(otherItem => {
                        if (otherItem !== item) {
                            otherItem.classList.remove('active');
                            otherItem.querySelector('.custom-accordion-content').style.maxHeight = null;
                        }
                    });

                    // Toggle the clicked item
                    if (isActive) {
                        item.classList.remove('active');
                        content.style.maxHeight = null;
                    } else {
                        item.classList.add('active');
                        content.style.maxHeight = content.scrollHeight + 'px';
                    }
                });
            });
        });


        const testimonials = [
            {
                rating: 5,
                title: "Great service",
                text: "I have been using this service for a few months now and I am very happy with the results. I have seen a significant increase in my followers and engagement. I would highly recommend this service to anyone looking to grow their Instagram account.",
                author: "John Doe",
                purchase: "Verified Purchase"
            },
            {
                rating: 5,
                title: "Exceeded expectations",
                text: "I bought followers for my travel photo diary and couldn't be happier with the results. The process was simple, delivery was even faster than promised, and the quality is excellent. My account looks so much more established now, and I'm getting more organic followers too!",
                author: "James Wilson",
                purchase: "500 Instagram Followers"
            },
            {
                rating: 5,
                title: "Worth every penny",
                text: "After seeing friends struggle to grow their accounts for months, I decided to take a shortcut. Best decision ever! The followers came quickly and my account looks so much more credible now. Even got some nice comments from the new followers. Definitely recommend to anyone starting out.",
                author: "Olivia Garcia",
                purchase: "750 Instagram Followers"
            },
            {
                rating: 5,
                title: "Amazing follower boost",
                text: "So happy with my decision to try this service! My personal account went from barely 200 followers to over 2k in just two weeks. The followers look real and I've noticed more people engaging with my posts too. Definitely worth it for anyone trying to build a personal brand.",
                author: "Aisha Patel",
                purchase: "1000 Instagram Followers"
            },
            {
                rating: 5,
                title: "Fast delivery, great quality",
                text: "I was skeptical at first but decided to give it a try for my new personal account. The followers started coming in within hours of my purchase, and they all seem like genuine accounts. My friends have noticed the difference and keep asking how I grew my account so quickly!",
                author: "Ryan Thompson",
                purchase: "1250 Instagram Followers"
            },
            {
                rating: 5,
                title: "Just what my profile needed",
                text: "I was tired of having only my close friends follow my account. This service gave me the social proof I needed! Now my posts get more attention and feel more motivated to share content. The followers look authentic and even get engagement from some of them. 100% satisfied!",
                author: "Emma Watson",
                purchase: "2000 Instagram Followers"
            }
        ];

        // Function to create a testimonial card element
        function createTestimonialCard(testimonial) {
            const card = document.createElement('div');
            card.className = 'card card-glass p-3 rounded-4 shadow-sm ';
            
            let stars = '';
            for (let i = 0; i < 5; i++) {
                 stars += `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" class="${i < testimonial.rating ? 'text-warning' : 'text-secondary'}" viewBox="0 0 16 16">
                            <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
                          </svg>`;
            }

            card.innerHTML = `
                <div class="card-body">
                    <div class="d-flex mb-2">${stars}</div>
                    <h5 class="card-title fw-bold">"${testimonial.title}"</h5>
                    <p class="card-text text-dark mb-4">${testimonial.text}</p>
                    <div class="border-top border-secondary pt-3">
                        <p class="fw-semibold mb-1">${testimonial.author}</p>
                        <div class="d-flex align-items-center small text-info">
                             <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="me-1" viewBox="0 0 16 16">
                               <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"/>
                             </svg>
                            <span>${testimonial.purchase}</span>
                        </div>
                    </div>
                </div>
            `;
            return card;
        }

        document.addEventListener("DOMContentLoaded", () => {
            const scrollerInners = document.querySelectorAll(".scroller-inner");
            
            // This setup works for 3 columns on large screens
            const columns = [[], [], []];
            testimonials.forEach((testimonial, index) => {
                columns[index % 3].push(testimonial);
            });
            // Add some from the start to the end to make it more varied
            columns[1].push(testimonials[0]);
            columns[2].push(testimonials[1]);


            scrollerInners.forEach((inner, colIndex) => {
                 // Populate original cards
                columns[colIndex].forEach(testimonial => {
                    inner.appendChild(createTestimonialCard(testimonial));
                });

                // Duplicate cards for seamless loop
                const children = Array.from(inner.children);
                children.forEach(child => {
                    const duplicate = child.cloneNode(true);
                    duplicate.setAttribute('aria-hidden', true);
                    inner.appendChild(duplicate);
                });
            });
        });