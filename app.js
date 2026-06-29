// Amrivya - Interactive Application Logic (100% Accurate Product Images & Price-Hidden Inquiry)

const products = [
    // --- ACHAR (PICKLES) ---
    {
        id: 'ach_aam',
        name: 'Ghar Ka Aam Ka Achar (आम का अचार)',
        category: 'achar',
        categoryName: 'Ghar Ka Achar',
        image: 'assets/mango_pickle.png',
        desc: 'Ghar par dadi-nani ke traditional tarike se taiyar kacchi keri ka chuskidaar aam ka achar, shuddh sarson ke tel aur khade masalo ke saath.',
        badges: ['organic', 'bestseller'],
        weights: ['250g', '500g', '1kg'],
        ingredients: 'Kacchi Keri, Pure Sarson Tel, Saunf, Methi, Kalonji, Haldi, Namak, Mirch.',
        shelfLife: '12 Months'
    },
    {
        id: 'ach_nimbu',
        name: 'Khatta Meetha Nimbu Ka Achar (नींबू का अचार)',
        category: 'achar',
        categoryName: 'Ghar Ka Achar',
        image: 'assets/lemon_pickle.png',
        desc: 'Pacheuye rasile nimbuo se ghar par taiyar swadist aur digest-friendly khatta-meetha nimbu ka achar.',
        badges: ['organic'],
        weights: ['250g', '500g', '1kg'],
        ingredients: 'Juicy Lemons, Rock Salt, Black Salt, Ajwain, Roasted Cumin, Spices.',
        shelfLife: '12 Months'
    },
    {
        id: 'ach_haldi',
        name: 'Shuddh Kacchi Haldi Ka Achar (कच्ची हल्दी का अचार)',
        category: 'achar',
        categoryName: 'Ghar Ka Achar',
        image: 'assets/raw_turmeric_pickle.png',
        desc: 'Sehat se bharpoor kacchi haldi aur adrak ka ghar ka bana swadist aur immunity boosting achar.',
        badges: ['organic', 'bestseller'],
        weights: ['250g', '500g', '1kg'],
        ingredients: 'Raw Organic Turmeric Root, Ginger, Rai, Cold Pressed Oil, Salt, Spices.',
        shelfLife: '6 Months'
    },

    // --- MASALE (SPICES) ---
    {
        id: 'mas_haldi',
        name: 'Ghar Pe Pisi Haldi Powder (हल्दी पाउडर)',
        category: 'masale',
        categoryName: 'Ghar Pe Pise Masale',
        image: 'assets/turmeric.png',
        desc: 'Bina kisi milaawat aur artificial color ke, ghar par pisi hui shuddh aur sugandhit lakadong haldi.',
        badges: ['organic', 'bestseller'],
        weights: ['100g', '250g', '500g'],
        ingredients: '100% Pure Natural Turmeric Root (Haldi).',
        shelfLife: '18 Months'
    },
    {
        id: 'mas_hing',
        name: 'Shuddh Asli Hing (शुद्ध हींग)',
        category: 'masale',
        categoryName: 'Ghar Pe Pise Masale',
        image: 'assets/hing.png',
        desc: 'Zabardast khushboo aur swad wali shuddh asli hing. Chutki bhar me khane me bemisaal zaayqa aaye.',
        badges: ['organic', 'bestseller'],
        weights: ['25g', '50g', '100g'],
        ingredients: '100% Pure Premium Asafoetida (Hing).',
        shelfLife: '24 Months'
    },
    {
        id: 'mas_mirchi',
        name: 'Kutthi Hui Lal Mirchi (लाल मिर्च पाउडर)',
        category: 'masale',
        categoryName: 'Ghar Pe Pise Masale',
        image: 'assets/chilli_powder.png',
        desc: 'Desi saboot lal mirch se ghar par pisi hui teekhi aur praakrtik laal rang wali mirch.',
        badges: ['spicy'],
        weights: ['100g', '250g', '500g'],
        ingredients: 'Pure Dried Whole Red Chillies.',
        shelfLife: '12 Months'
    },
    {
        id: 'mas_dhaniya',
        name: 'Sugandhit Dhaniya Powder (धनिया पाउडर)',
        category: 'masale',
        categoryName: 'Ghar Pe Pise Masale',
        image: 'assets/coriander_powder.png',
        desc: 'Taza saboot dhaniya beejon ko ghar par pees kar taiyar swadisht aur sugandhit dhaniya powder.',
        badges: ['organic'],
        weights: ['100g', '250g', '500g'],
        ingredients: '100% Roasted Coriander Seeds.',
        shelfLife: '12 Months'
    },

    // --- TEL (OILS) ---
    {
        id: 'tel_sarson',
        name: 'Kacchi Ghani Sarson Tel (सरसों का तेल)',
        category: 'tel',
        categoryName: 'Kacchi Ghani Tel',
        image: 'assets/mustard_oil.png',
        desc: 'Paramparik lakdi ki ghani (wood pressed) se nikala gaya 100% shuddh aur teekhi jhalak wala sarson ka tel.',
        badges: ['organic', 'bestseller'],
        weights: ['500ml', '1L', '5L'],
        ingredients: '100% Cold Pressed Mustard Seeds.',
        shelfLife: '12 Months'
    },
    {
        id: 'tel_til',
        name: 'Shuddh Til Ka Tel (तिल का तेल)',
        category: 'tel',
        categoryName: 'Kacchi Ghani Tel',
        image: 'assets/sesame_oil.png',
        desc: 'Sehat aur malish dono ke liye faydemand, kacchi ghani se nikala gaya natural sesame oil.',
        badges: ['organic'],
        weights: ['500ml', '1L'],
        ingredients: '100% Cold Pressed Sesame Seeds.',
        shelfLife: '12 Months'
    },
    {
        id: 'tel_moongfali',
        name: 'Shuddh Moongfali Tel (मूंगफली का तेल)',
        category: 'tel',
        categoryName: 'Kacchi Ghani Tel',
        image: 'assets/groundnut_oil.png',
        desc: 'Rasoighar ke rozana khane ke liye swasthkar aur light cold-pressed groundnut oil.',
        badges: ['organic'],
        weights: ['1L', '5L'],
        ingredients: '100% Cold Pressed Groundnuts.',
        shelfLife: '12 Months'
    },
    {
        id: 'tel_nariyal',
        name: 'Kacchi Ghani Nariyal Tel (नारियल का तेल)',
        category: 'tel',
        categoryName: 'Kacchi Ghani Tel',
        image: 'assets/coconut_oil.png',
        desc: 'Sukhe nariyal (Copra) se lakdi ki ghani dwara nikala gaya 100% virgin cold-pressed coconut oil.',
        badges: ['organic', 'bestseller'],
        weights: ['250ml', '500ml', '1L'],
        ingredients: '100% Pure Cold Pressed Coconut.',
        shelfLife: '12 Months'
    }
];

// State
let currentCategory = 'all';
let searchQuery = '';
let cart = [];
let selectedWeights = {}; // product_id -> index

// Initialize selected weights
products.forEach(p => {
    selectedWeights[p.id] = 0;
});

// DOM Elements
const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const categoryTabs = document.querySelectorAll('.tab-btn');
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const drawerOverlay = document.getElementById('drawerOverlay');
const closeDrawerBtn = document.getElementById('closeDrawerBtn');
const cartItemsContainer = document.getElementById('cartItems');
const sendWhatsappBtn = document.getElementById('sendWhatsappBtn');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalBody = document.getElementById('modalBody');

// Render Products
function renderProducts() {
    productGrid.innerHTML = '';
    
    const filtered = products.filter(product => {
        const matchesCategory = currentCategory === 'all' || product.category === currentCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              product.desc.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        productGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px 0; color: #78716C;">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 16px; opacity: 0.4;"></i>
                <h3>Koi product nahi mila!</h3>
                <p>Kripya search term ya category badal kar dekhein.</p>
            </div>
        `;
        return;
    }

    filtered.forEach(product => {
        const weightIdx = selectedWeights[product.id] || 0;
        const currentSize = product.weights[weightIdx];
        
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-img-wrapper" onclick="openModal('${product.id}')">
                <img src="${product.image}" alt="${product.name}" class="product-img">
                <div class="product-badges">
                    ${product.badges.includes('organic') ? '<span class="badge badge-organic"><i class="fas fa-leaf"></i> 100% Shuddh</span>' : ''}
                    ${product.badges.includes('bestseller') ? '<span class="badge badge-bestseller"><i class="fas fa-fire"></i> Ghar Ka Swad</span>' : ''}
                    ${product.badges.includes('spicy') ? '<span class="badge badge-spicy"><i class="fas fa-pepper-hot"></i> Teekha</span>' : ''}
                </div>
            </div>
            <div class="product-content">
                <span class="product-category">${product.categoryName}</span>
                <h3 class="product-title" onclick="openModal('${product.id}')">${product.name}</h3>
                <p class="product-desc">${product.desc}</p>
                
                <div class="weight-selector">
                    ${product.weights.map((w, idx) => `
                        <button class="weight-btn ${idx === weightIdx ? 'active' : ''}" onclick="changeWeight('${product.id}', ${idx}, event)">
                            ${w}
                        </button>
                    `).join('')}
                </div>
                
                <div class="product-footer">
                    <div class="price-box">
                        <span class="current-price" style="font-size: 0.9rem; color: var(--primary); font-weight:700;"><i class="fab fa-whatsapp"></i> Price on Request</span>
                    </div>
                    <div class="card-actions">
                        <button class="btn-icon btn-outline" title="View Details" onclick="openModal('${product.id}')">
                            <i class="fas fa-info-circle"></i>
                        </button>
                        <button class="btn btn-sm btn-whatsapp" title="Inquire via WhatsApp" onclick="quickBuyWhatsapp('${product.id}')">
                            <i class="fab fa-whatsapp"></i> Inquire
                        </button>
                        <button class="btn-icon btn-primary" title="Add to Inquiry List" onclick="addToCart('${product.id}')">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

// Change Product Weight Option
window.changeWeight = function(productId, weightIdx, event) {
    event.stopPropagation();
    selectedWeights[productId] = weightIdx;
    renderProducts();
};

// Filter Tabs Event Listeners
categoryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        categoryTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        currentCategory = tab.dataset.category;
        renderProducts();
    });
});

// Search Listener
searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderProducts();
});

// Modal Logic
window.openModal = function(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const weightIdx = selectedWeights[product.id] || 0;
    const currentSize = product.weights[weightIdx];

    modalBody.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="modal-img">
        <div class="modal-content">
            <span class="product-category">${product.categoryName}</span>
            <h2 style="font-family: var(--font-heading); font-size: 1.8rem; margin-bottom: 12px;">${product.name}</h2>
            <p style="color: var(--dark-muted); margin-bottom: 20px;">${product.desc}</p>
            
            <div style="margin-bottom: 20px; background: var(--light-bg); padding: 16px; border-radius: var(--radius-sm);">
                <h4 style="font-size: 0.9rem; margin-bottom: 6px; color: var(--dark);"><i class="fas fa-mortar-pestle" style="color:var(--primary);"></i> Incredients:</h4>
                <p style="font-size: 0.85rem; color: var(--dark-muted);">${product.ingredients}</p>
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 24px;">
                <div>
                    <span style="font-size:0.85rem; color:var(--dark-muted);">Selected Pack: <strong>${currentSize}</strong></span>
                    <div style="font-size: 1.1rem; font-weight: 700; color: var(--primary);"><i class="fab fa-whatsapp"></i> Rate On WhatsApp</div>
                </div>
                <div>
                    <span style="font-size:0.85rem; color:var(--dark-muted);">Shelf Life: <strong>${product.shelfLife}</strong></span>
                </div>
            </div>

            <div style="display:flex; gap: 12px; margin-top: auto;">
                <button class="btn btn-whatsapp" style="flex: 1;" onclick="quickBuyWhatsapp('${product.id}')">
                    <i class="fab fa-whatsapp"></i> Inquire on WhatsApp
                </button>
                <button class="btn btn-outline" style="flex: 1;" onclick="addToCart('${product.id}'); closeModal();">
                    <i class="fas fa-cart-plus"></i> Add to List
                </button>
            </div>

            <div style="margin-top: 20px; padding-top: 16px; border-top: 1px solid var(--border-color); text-align: center;">
                <span style="font-size: 0.8rem; font-weight: 700; color: var(--dark-muted); display: block; margin-bottom: 10px;">AVAILABLE ON E-COMMERCE</span>
                <div style="display: flex; justify-content: center; gap: 16px; font-size: 0.9rem; font-weight: 600;">
                    <span style="color: #F7C600;"><i class="fas fa-bolt"></i> Blinkit</span>
                    <span style="color: #2874F0;"><i class="fas fa-shopping-bag"></i> Flipkart</span>
                    <span style="color: #FF9900;"><i class="fab fa-amazon"></i> Amazon</span>
                </div>
            </div>
        </div>
    `;

    modalOverlay.classList.add('active');
};

window.closeModal = function() {
    modalOverlay.classList.remove('active');
};

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
});

// Cart & WhatsApp Inquiry Drawer Logic
window.addToCart = function(productId) {
    const product = products.find(p => p.id === productId);
    const weightIdx = selectedWeights[productId] || 0;
    const selectedSize = product.weights[weightIdx];

    const existingIndex = cart.findIndex(item => item.id === productId && item.size === selectedSize);
    if (existingIndex > -1) {
        cart[existingIndex].qty += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            size: selectedSize,
            image: product.image,
            qty: 1
        });
    }

    updateCartUI();
    openDrawer();
};

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = totalItems;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div style="text-align: center; padding: 40px 0; color: #78716C;">
                <i class="fas fa-shopping-basket" style="font-size: 2.5rem; margin-bottom: 12px; opacity: 0.4;"></i>
                <p>Aapki inquiry list khali hai.</p>
            </div>
        `;
        sendWhatsappBtn.disabled = true;
        sendWhatsappBtn.style.opacity = 0.6;
        return;
    }

    sendWhatsappBtn.disabled = false;
    sendWhatsappBtn.style.opacity = 1;

    cartItemsContainer.innerHTML = '';

    cart.forEach((item, index) => {
        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        itemEl.innerHTML = `
            <img src="${item.image}" class="cart-item-img">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-meta">Pack Size: ${item.size}</div>
                <div class="cart-item-qty">
                    <button class="qty-btn" onclick="updateQty(${index}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="updateQty(${index}, 1)">+</button>
                </div>
            </div>
        `;
        cartItemsContainer.appendChild(itemEl);
    });
}

window.updateQty = function(index, change) {
    cart[index].qty += change;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    updateCartUI();
};

function openDrawer() {
    drawerOverlay.classList.add('active');
}

function closeDrawer() {
    drawerOverlay.classList.remove('active');
}

cartBtn.addEventListener('click', openDrawer);
closeDrawerBtn.addEventListener('click', closeDrawer);
drawerOverlay.addEventListener('click', (e) => {
    if (e.target === drawerOverlay) closeDrawer();
});

// Quick WhatsApp Direct Buy for Single Item
window.quickBuyWhatsapp = function(productId) {
    const product = products.find(p => p.id === productId);
    const weightIdx = selectedWeights[productId] || 0;
    const selectedSize = product.weights[weightIdx];

    const message = `Namaste Amrivya Team! 🙏\n\nMujhe is product ki price aur details chahiye:\n- *${product.name}*\n- Size: *${selectedSize}*\n\nKripya rate aur delivery ki jankari dein. Dhanyawad!`;
    
    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
};

// Send Full Cart Inquiry via WhatsApp
sendWhatsappBtn.addEventListener('click', () => {
    if (cart.length === 0) return;

    let message = `Namaste Amrivya Team! 🙏\n\nMujhe niche diye gaye products ki price aur order detail chahiye:\n\n`;

    cart.forEach((item, idx) => {
        message += `${idx + 1}. *${item.name}* (${item.size}) - Qty: ${item.qty}\n`;
    });

    message += `\nKripya kul keemat (rate) aur delivery process ki jankari dein. Dhanyawad!`;

    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
});

// FAQ Accordion
document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
        const item = q.parentElement;
        item.classList.toggle('active');
    });
});

// Initial Render
renderProducts();
updateCartUI();
