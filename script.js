/**
 * ============================================================================
 * KAPAI COFFEE HOUSE & BISTRO - JAVASCRIPT LOGIC
 * Curriculum Alignment:
 * - Module 6: Variables, Data Types, Objects, Arrays, Functions, Control Flow
 * - Module 7: DOM Manipulation, Element Selection, Attribute/Content Updates,
 *             Event Listeners & Form Validation
 * ============================================================================
 */

// Strict Mode for cleaner code execution
'use strict';

/* --------------------------------------------------------------------------
   MODULE 6: DATA STRUCTURES (Arrays of Objects)
   Storing menu data cleanly in JavaScript objects
   -------------------------------------------------------------------------- */
const menuItems = [
    // Coffee & Cold Brews
    {
        id: 1,
        name: "Iced Cappuccino",
        category: "coffee",
        price: "₹169 / ₹209",
        description: "Double shot of espresso shaken with ice, poured with equal parts cold milk, topped with velvety foam.",
        badge: "Strong",
        badgeType: "badge-strong",
        image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "Classic Iced Latte",
        category: "coffee",
        price: "₹179 / ₹219",
        description: "Chilled milk poured over ice with a rich double espresso pulled fresh directly on top.",
        badge: "Medium Strong",
        badgeType: "badge-mild",
        image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Vietnamese Iced Coffee",
        category: "coffee",
        price: "₹189",
        description: "Authentic condensed milk base poured with 60ml milk and slow-dripped intense dark espresso.",
        badge: "Sweet & Strong",
        badgeType: "badge-sweet",
        image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: 4,
        name: "Signature 18-Hour Cold Brew",
        category: "coffee",
        price: "₹179",
        description: "Coarsely ground 100% Arabica steeped cold for 18 hours. Ultra-smooth with zero bitterness.",
        badge: "Barista Pick",
        badgeType: "badge-strong",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: 5,
        name: "Cranberry Cold Brew",
        category: "coffee",
        price: "₹219",
        description: "Signature cold brew infused with tart natural cranberry juice and citrus peel over crystal ice.",
        badge: "Signature",
        badgeType: "badge-sweet",
        image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: 6,
        name: "Mint Iced Americano",
        category: "coffee",
        price: "₹159",
        description: "Muddled garden mint and fresh lemon zest shaken with espresso and chilled spring water.",
        badge: "Refreshing",
        badgeType: "badge-mild",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=400&auto=format&fit=crop"
    },

    // Bowls & Mains (No Sar-Kapai Specials)
    {
        id: 7,
        name: "Classic Fried Rice Bowl",
        category: "mains",
        price: "₹249 / ₹299 / ₹349",
        description: "Wok-tossed jasmine rice with seasonal veggies, chili scallion oil, and your choice of Veg, Egg, or Chicken.",
        badge: "Chef's Special",
        badgeType: "badge-strong",
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: 8,
        name: "Chili Oil Garlic Noodle Bowl",
        category: "mains",
        price: "₹299 / ₹349",
        description: "Hand-tossed noodles in house-made spicy garlic chili crisp, bok choy, and toasted sesame seeds.",
        badge: "Spicy",
        badgeType: "badge-strong",
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: 9,
        name: "Green Thai Curry Rice Bowl",
        category: "mains",
        price: "₹379 / ₹439",
        description: "Aromatic coconut milk broth infused with kaffir lime, galangal, bamboo shoots, and served with steamed rice.",
        badge: "Hearty Comfort",
        badgeType: "badge-mild",
        image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: 10,
        name: "Peri Peri Grilled Paneer Rice Bowl",
        category: "mains",
        price: "₹419",
        description: "Herb-marinated grilled cottage cheese cubes tossed in spicy peri peri sauce over seasoned pilaf.",
        badge: "Popular",
        badgeType: "badge-strong",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400&auto=format&fit=crop"
    },

    // Desserts & Bakes
    {
        id: 11,
        name: "Artisanal Blueberry Cheesecake",
        category: "desserts",
        price: "₹249",
        description: "Silky Philadelphia cream cheese on a buttery graham crust, crowned with wild blueberry compote.",
        badge: "Best Seller",
        badgeType: "badge-sweet",
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: 12,
        name: "Dark Belgian Chocolate Cake",
        category: "desserts",
        price: "₹229",
        description: "Layered sponge cake soaked in rich chocolate ganache crafted with 70% Belgian dark cocoa.",
        badge: "Decadent",
        badgeType: "badge-sweet",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=400&auto=format&fit=crop"
    }
];

/* --------------------------------------------------------------------------
   MODULE 7: DOM ELEMENT SELECTIONS
   Using document.getElementById & document.querySelector
   -------------------------------------------------------------------------- */
const siteHeader = document.getElementById('header');
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileDrawer = document.getElementById('mobileDrawer');
const closeDrawerBtn = document.getElementById('closeDrawerBtn');
const drawerBackdrop = document.getElementById('drawerBackdrop');
const mobileLinks = document.querySelectorAll('.mobile-link');

const menuTabsContainer = document.getElementById('menuTabs');
const menuTabBtns = document.querySelectorAll('.menu-tab-btn');
const menuSearchInput = document.getElementById('menuSearchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const menuGrid = document.getElementById('menuGrid');
const menuEmptyState = document.getElementById('menuEmptyState');
const resetMenuBtn = document.getElementById('resetMenuBtn');

const reservationForm = document.getElementById('reservationForm');
const formSuccessBanner = document.getElementById('formSuccessBanner');
const successSummaryText = document.getElementById('successSummaryText');
const newReservationBtn = document.getElementById('newReservationBtn');
const backToTopBtn = document.getElementById('backToTopBtn');

// Active filter state (Module 6: Variables)
let activeCategory = 'all';
let currentSearchQuery = '';

/* --------------------------------------------------------------------------
   FEATURE 1: STICKY HEADER & BACK-TO-TOP ON SCROLL (Module 7: Events)
   -------------------------------------------------------------------------- */
window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;

    // Toggle header glassmorphism
    if (scrollPosition > 60) {
        siteHeader.classList.add('scrolled');
    } else {
        siteHeader.classList.remove('scrolled');
    }

    // Toggle Back-To-Top button visibility
    if (scrollPosition > 400) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

// Smooth scroll to top when clicked
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

/* --------------------------------------------------------------------------
   FEATURE 2: MOBILE DRAWER NAVIGATION (Module 7: Class Manipulation)
   -------------------------------------------------------------------------- */
function openMobileDrawer() {
    mobileDrawer.classList.add('open');
    drawerBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeMobileDrawer() {
    mobileDrawer.classList.remove('open');
    drawerBackdrop.classList.remove('active');
    document.body.style.overflow = '';
}

// Event Listeners for Mobile Menu
hamburgerBtn.addEventListener('click', openMobileDrawer);
closeDrawerBtn.addEventListener('click', closeMobileDrawer);
drawerBackdrop.addEventListener('click', closeMobileDrawer);

// Close drawer automatically when clicking any link inside it
mobileLinks.forEach(link => {
    link.addEventListener('click', closeMobileDrawer);
});

/* --------------------------------------------------------------------------
   FEATURE 3: DYNAMIC MENU RENDERING & FILTERING
   (Module 6: Arrays, Filter, Loops + Module 7: innerHTML & createElement)
   -------------------------------------------------------------------------- */
function renderMenu() {
    // 1. Filter items based on activeCategory and currentSearchQuery (Module 6)
    const filteredItems = menuItems.filter(item => {
        const matchesCategory = (activeCategory === 'all') || (item.category === activeCategory);
        
        const query = currentSearchQuery.toLowerCase().trim();
        const matchesSearch = query === '' || 
            item.name.toLowerCase().includes(query) || 
            item.description.toLowerCase().includes(query) ||
            item.badge.toLowerCase().includes(query);

        return matchesCategory && matchesSearch;
    });

    // 2. Clear current grid content (Module 7: innerHTML)
    menuGrid.innerHTML = '';

    // 3. Handle Empty State
    if (filteredItems.length === 0) {
        menuEmptyState.style.display = 'block';
    } else {
        menuEmptyState.style.display = 'none';

        // 4. Populate grid with filtered dish cards
        filteredItems.forEach(dish => {
            const card = document.createElement('article');
            card.className = 'menu-dish-card';
            card.innerHTML = `
                <div class="dish-image-box">
                    <img src="${dish.image}" alt="${dish.name}" loading="lazy">
                </div>
                <div class="dish-info">
                    <div class="dish-header">
                        <h3 class="dish-title">${dish.name}</h3>
                        <span class="dish-price">${dish.price}</span>
                    </div>
                    <p class="dish-desc">${dish.description}</p>
                    <span class="dish-badge ${dish.badgeType}">${dish.badge}</span>
                </div>
            `;
            menuGrid.appendChild(card);
        });
    }
}

// Filter Tab Click Handling (Module 7: Event Listeners & Attributes)
menuTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        menuTabBtns.forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-selected', 'false');
        });

        // Add active class to clicked button
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        // Update active category and re-render
        activeCategory = btn.getAttribute('data-category');
        renderMenu();
    });
});

// Live Search Input (Module 7: input event)
menuSearchInput.addEventListener('input', (event) => {
    currentSearchQuery = event.target.value;
    
    // Toggle clear search button visibility
    if (currentSearchQuery.length > 0) {
        clearSearchBtn.style.display = 'block';
    } else {
        clearSearchBtn.style.display = 'none';
    }

    renderMenu();
});

// Clear Search Button
clearSearchBtn.addEventListener('click', () => {
    menuSearchInput.value = '';
    currentSearchQuery = '';
    clearSearchBtn.style.display = 'none';
    menuSearchInput.focus();
    renderMenu();
});

// Reset Menu Button on Empty State
resetMenuBtn.addEventListener('click', () => {
    menuSearchInput.value = '';
    currentSearchQuery = '';
    clearSearchBtn.style.display = 'none';
    activeCategory = 'all';

    menuTabBtns.forEach(b => {
        if (b.getAttribute('data-category') === 'all') {
            b.classList.add('active');
            b.setAttribute('aria-selected', 'true');
        } else {
            b.classList.remove('active');
            b.setAttribute('aria-selected', 'false');
        }
    });

    renderMenu();
});

/* --------------------------------------------------------------------------
   FEATURE 4: INTERACTIVE TABLE RESERVATION FORM
   (Module 3: Forms, Inputs, Buttons & Module 7: Submit Event & Validation)
   -------------------------------------------------------------------------- */
// Default date input to tomorrow's date for convenience
const bookingDateInput = document.getElementById('bookingDate');
const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
const formattedDate = tomorrow.toISOString().split('T')[0];
bookingDateInput.value = formattedDate;
bookingDateInput.min = new Date().toISOString().split('T')[0]; // Can't book in the past

// Form Validation and Submission (Module 7: addEventListener submit)
reservationForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent page reload (Module 7: Event default behavior)

    // Form Field References
    const nameInput = document.getElementById('guestName');
    const phoneInput = document.getElementById('guestPhone');
    const timeSelect = document.getElementById('bookingTime');
    const guestSelect = document.getElementById('guestCount');
    const seatingSelect = document.getElementById('seatingPref');

    const nameError = document.getElementById('nameError');
    const phoneError = document.getElementById('phoneError');
    const dateError = document.getElementById('dateError');
    const timeError = document.getElementById('timeError');

    // Reset error messages and borders
    nameError.textContent = '';
    phoneError.textContent = '';
    dateError.textContent = '';
    timeError.textContent = '';

    nameInput.classList.remove('input-error');
    phoneInput.classList.remove('input-error');
    bookingDateInput.classList.remove('input-error');
    timeSelect.classList.remove('input-error');

    let isValid = true;

    // Validate Full Name (Module 6: Control flow & Strings)
    if (nameInput.value.trim().length < 3) {
        nameError.textContent = 'Please enter your full name (minimum 3 characters).';
        nameInput.classList.add('input-error');
        isValid = false;
    }

    // Validate Phone Number (must be at least 10 digits)
    const phoneCleaned = phoneInput.value.replace(/\D/g, '');
    if (phoneCleaned.length < 10) {
        phoneError.textContent = 'Please enter a valid 10-digit mobile number.';
        phoneInput.classList.add('input-error');
        isValid = false;
    }

    // Validate Date
    if (!bookingDateInput.value) {
        dateError.textContent = 'Please select a reservation date.';
        bookingDateInput.classList.add('input-error');
        isValid = false;
    }

    // Validate Time Slot
    if (!timeSelect.value) {
        timeError.textContent = 'Please select a preferred dining time.';
        timeSelect.classList.add('input-error');
        isValid = false;
    }

    // If validation passes, show confirmation
    if (isValid) {
        const guestName = nameInput.value.trim();
        const partySize = guestSelect.value;
        const selectedDate = bookingDateInput.value;
        const selectedTime = timeSelect.value;
        const seatingArea = seatingSelect.value;

        // Custom summary message (Module 7: textContent update)
        successSummaryText.innerHTML = `
            Dear <strong>${guestName}</strong>, your table for <strong>${partySize}</strong> 
            (${seatingArea}) on <strong>${selectedDate}</strong> at <strong>${selectedTime}</strong> 
            has been successfully requested. A confirmation SMS has been dispatched to 
            <strong>${phoneInput.value.trim()}</strong>.
        `;

        // Switch form visibility (Module 7: Style display manipulation)
        reservationForm.style.display = 'none';
        formSuccessBanner.style.display = 'block';
    }
});

// "Book Another Table" Button Reset
newReservationBtn.addEventListener('click', () => {
    reservationForm.reset();
    bookingDateInput.value = formattedDate;
    formSuccessBanner.style.display = 'none';
    reservationForm.style.display = 'block';
});

/* --------------------------------------------------------------------------
   INITIALIZE ON PAGE LOAD
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
    // Initial menu render
    renderMenu();
});
