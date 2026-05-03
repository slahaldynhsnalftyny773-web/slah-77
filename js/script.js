document.addEventListener('DOMContentLoaded', () => {
    // Top Nav Icons Functionality
    const searchBtn = document.getElementById('search-btn');
    const userBtn = document.getElementById('user-btn');

    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            let searchTerm = prompt("ما الذي تبحث عنه؟");
            if (searchTerm) {
                alert("جاري البحث عن: " + searchTerm);
            }
        });
    }

    if (userBtn) {
        userBtn.addEventListener('click', () => {
            alert("مرحباً بك! يرجى تسجيل الدخول للوصول إلى حسابك.");
        });
    }

    // 1. Render Products
    const productsGrid = document.getElementById('products-grid');
    
    function renderProducts(productsToRender) {
        if (!productsGrid) return;
        productsGrid.innerHTML = '';
        productsToRender.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <img src="${product.image}" alt="${product.title}" class="product-img">
                <div class="product-info">
                    <h3 class="product-title">${product.title}</h3>
                    <div class="product-price">${product.price.toFixed(2)} ر.س</div>
                    <button class="btn btn-outline btn-add-cart w-100" style="color:var(--bg-dark); border-color:var(--border-color);" data-id="${product.id}">
                        <i class="fa-solid fa-cart-plus"></i> أضف للسلة
                    </button>
                </div>
            `;
            productsGrid.appendChild(card);
        });
        
        // Add event listeners to new buttons
        document.querySelectorAll('.btn-add-cart').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'));
                addToCart(id);
            });
        });
    }
    
    renderProducts(products); // Assuming products array is available from products.js

    // 2. Filters
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
            
            const filter = e.currentTarget.getAttribute('data-filter');
            if (filter === 'all') {
                renderProducts(products);
            } else {
                const filtered = products.filter(p => p.category === filter);
                renderProducts(filtered);
            }
        });
    });

    // 3. Cart Logic
    let cart = [];
    const cartIcon = document.getElementById('cart-icon');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    const closeCartBtn = document.getElementById('close-cart');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const cartCount = document.querySelector('.cart-count');

    function toggleCart() {
        cartSidebar.classList.toggle('active');
        cartOverlay.classList.toggle('active');
    }

    if (cartIcon) cartIcon.addEventListener('click', toggleCart);
    if (closeCartBtn) closeCartBtn.addEventListener('click', toggleCart);
    if (cartOverlay) cartOverlay.addEventListener('click', toggleCart);

    function addToCart(id) {
        const product = products.find(p => p.id === id);
        const existingItem = cart.find(item => item.id === id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        
        updateCart();
        
        // Open cart
        if (!cartSidebar.classList.contains('active')) {
            toggleCart();
        }
    }

    function removeFromCart(id) {
        cart = cart.filter(item => item.id !== id);
        updateCart();
    }

    function updateCart() {
        // Update count
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        if (cartCount) cartCount.textContent = totalItems;
        
        // Update items display
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<div class="empty-cart-msg">السلة فارغة حالياً</div>';
            cartTotalPrice.textContent = '0.00 ر.س';
            return;
        }
        
        cartItemsContainer.innerHTML = '';
        let total = 0;
        
        cart.forEach(item => {
            total += item.price * item.quantity;
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.title}" class="cart-item-img">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">${item.price.toFixed(2)} ر.س x ${item.quantity}</div>
                </div>
                <button class="remove-item" data-id="${item.id}"><i class="fa-solid fa-trash"></i></button>
            `;
            cartItemsContainer.appendChild(cartItem);
        });
        
        cartTotalPrice.textContent = total.toFixed(2) + ' ر.س';
        
        // Bind remove buttons
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'));
                removeFromCart(id);
            });
        });
    }

    // 4. Cookie Box
    const cookieBox = document.getElementById('cookie-box');
    const acceptCookies = document.getElementById('accept-cookies');
    
    if (acceptCookies) {
        acceptCookies.addEventListener('click', () => {
            cookieBox.style.display = 'none';
        });
    }

    // 5. 10 Second Ad Banner
    const adBanner = document.getElementById('video-ad-banner');
    const closeAdBtn = document.getElementById('close-ad-btn');
    const timerDisplay = document.getElementById('ad-timer-count');
    
    // Show ad after 2 seconds
    setTimeout(() => {
        if (adBanner) {
            adBanner.classList.add('show');
            let secondsLeft = 10;
            
            const timerInterval = setInterval(() => {
                secondsLeft--;
                if (timerDisplay) timerDisplay.textContent = secondsLeft;
                
                if (secondsLeft <= 0) {
                    clearInterval(timerInterval);
                    adBanner.classList.remove('show');
                }
            }, 1000);
            
            if (closeAdBtn) {
                closeAdBtn.addEventListener('click', () => {
                    clearInterval(timerInterval);
                    adBanner.classList.remove('show');
                });
            }
        }
    }, 2000);
});
