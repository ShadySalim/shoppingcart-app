/* app.js */
'use strict'

let cart = [];

// elements 
const elements = {
    productList: document.querySelector('.products'),
    cartContainer:document.querySelector('.cart-items'),
    cartItems:document.querySelector('.cart-items'),
    cartItemsEl:document.querySelector('.item-info'),
    cartTotalBadget: document.querySelector('.total-items-in-cart')
    
}

// render Product to ui
const renderProducts = function(){
    products.forEach((el,index) => {
        elements.productList.innerHTML += 
        `
          <div class="item" data-product-id="${el.id || index}">
                <div class="item-container">
                    <div class="item-img">
                        <img src="${el.imgSrc}" alt="${el.name}">
                    </div>
                    <div class="desc">
                        <h2>${el.name}</h2>
                        <h2><small>$</small>${el.price}</h2>
                        <p>
                            ${el.description}
                        </p>
                    </div>
                    <div class="add-to-wishlist">
                        <img src="./icons/heart.png" alt="add to wish list">
                    </div>
                    <div class="add-to-cart">
                        <img src="./icons/bag-plus.png" alt="add to cart">
                    </div>
                </div>
            </div>
        `
        
    })

}


// EVENT DELEGATION 
const initEventListeners = function(){
    elements.productList.addEventListener('click',function (e) {

        const target = e.target.closest('.add-to-cart');
        if(!target) return;

        const itemContainer = target.closest('.item');
        const productId = Number(itemContainer.dataset.productId);

        // render productid to addToCart
        addToCart(productId);
        });

        // cart actions increamn, decreament,remove
        elements.cartContainer.addEventListener('click',function(e){
            const target = e.target;

            const minus = target.closest('.minus');
            const plus = target.closest('.plus');
            const remove = target.closest('.item-info');

            if(!minus && !plus && !remove) return;

            const cartItem = target.closest('.cart-item');
            const id = Number(cartItem.dataset.cartId);

            if(minus) decreaseQty(id);
            if(plus) increaseQty(id);
            if(remove) removeItem(id);
        })

}

// add to cart
const addToCart = function(productId){
    // check if the passed in product exists in the database
    const product = products.find(p => p.id === productId);
    if(!product) return;

    // check if product already add to cart if not
    const existingItem = cart.find(item => item.id === productId);

    if(existingItem) {
        //  CHECK STOCK BEFORE INCREASING
        if(product.instock && existingItem.quantity < product.instock){
            existingItem.quantity += 1;
        }else{
            alert(`Only ${product.instock} items available in stock!`);
            console.log('Cannot add more: Stock limit reached');
            return;
        }
    }else{
        // Adding new item - always allowed (quantity = 1)
        cart.push({...product,quantity:1});
    }
    console.log(cart.length)

    updateCartDisplay();
    updateCartFooter();
    // saveToLocalStorage();
}

// update cart display
const updateCartDisplay = function(){
    elements.cartItems.innerHTML = '';

    cart.forEach(item => {
        console.log('Product quantitu:',item.id)
        elements.cartItems.innerHTML += 
        ` <div class="cart-item" data-cart-id="${item.id}">
                    <div class="item-info">
                        <img src="${item.imgSrc}" alt="t-shirt 1">
                        <h4>${item.name}</h4>
                    </div>
                    <div class="unit-price">
                        <small>$</small>${item.price}
                    </div>
                    <div class="units">
                        <div class="btn minus">-</div>
                        <div class="number">${item.quantity}</div>
                        <div class="btn plus">+</div>           
                    </div>
                </div>`

    })
}

// render total cart

const updateCartFooter = function(){
    const totals = calculateTotal();

    const subtotalEl = document.querySelector('.cart-footer .subtotal');
    if(subtotalEl) {
        subtotalEl.textContent = `Subtotal (${totals.totalItems} items): ${totals.subtotal.toFixed(2)}`
    }

    // update header cart badge
    updateCartBadge(totals.totalItems);
}

const updateCartBadge = function(totalItems){
    const badge = elements.cartTotalBadget;
    if(badge){
        badge.textContent = totalItems
        // badge.classList.toggle('has-items',totalItems > 0)
    }
}

// remove from cart
const removeItem = function(productId){
    cart = cart.filter(item => item.id !== productId)
    updateCartDisplay();
    // saveToLocalStorage();
    updateCartFooter()
}


// chekc for the instock item and then increase and dreac the qty stock.
const increaseQty = function(productId){
    // find item in cart
    const item = cart.find(item => item.id === productId);
    if(!item) return;

    // get orginal product data to chekc for instock
    const product = products.find(item => item.id === productId);
    if(!product) return;

    // chekc stock availabitlity

    if(product.instock && item.quantity < product.instock ){
        item.quantity += 1
        updateCartDisplay()
        // saveToLocalStorage()
        updateCartFooter()
    }else{
        console.log('Cannot increase: Sock limit reached')
    }
}

const decreaseQty = function(productId){
    const item = cart.find(item => item.id === productId);
    if(!item) return;

    // get orginal product data to chekc for instock
    const product = products.find(item => item.id === productId);
    if(!product) return;

    // chekc stock availabitlity
    if(item.quantity === 1){
        removeItem(productId);
        return
    }
    
    // otherwise, decrease quantity
    item.quantity -= 1;
    updateCartDisplay();
    updateCartFooter();

}

// calc total
const calculateTotal = function(){
    const totalItems = cart.reduce((sum,item) => sum + item.quantity,0);
    const subtotal = cart.reduce((sum,item) => sum + (item.price * item.quantity),0)
    
    return {
        totalItems,
        subtotal
    }
}

// save to local storage 
const saveToLocalStorage = function(){}

// load from local storage 

const loadFromLocalStorage = function(){}

// Initialize everything
const init = function(){
    initEventListeners();
    renderProducts();
}

// Start the app
init()