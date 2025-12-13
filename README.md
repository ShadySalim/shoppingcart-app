# Shopping-CartApp
🛒 Shopping Cart App  A simple, clean, beginner-friendly Shopping Cart application built with HTML, CSS, and JavaScript. This project focuses on learning core  concepts such as DOM manipulation, state management, localStorage, and UI rendering.

The app allows users to:
	•	Browse products (Men's & Women's clothing and shoes)
	•	Filter products by category (All, Men, Women)
	•	Add items to their shopping cart
	•	Update item quantities with stock validation
	•	Remove items from the cart
	•	View the total price dynamically
	•	Keep their cart saved even after refreshing the page (using localStorage)

## 🚀 Features
	•	Product Listing
Displays 26 available products with images from Unsplash, price, description, and add-to-cart button.
	•	Category Filtering
Filter products by All, Men, or Women categories with active button state.
	•	Cart Management
Add, remove, increase, or decrease item quantities inside the cart with stock validation.
	•	Stock Validation
Prevents adding more items than available in stock with alert notifications.
	•	Dynamic Price Calculation
Automatically updates subtotal and item count.
	•	Event Delegation
Efficient event handling using event delegation pattern.
	•	Clean Project Architecture
Separated into data layer (products.js), logic layer (app.js), and UI layer (index.html, style.css) for easier learning and scalability.

## 📚 What I Learned
	•	How to structure a small frontend project
	•	How to build reusable functions for cart logic
	•	How to update the UI based on state
	•	How to store and retrieve data using localStorage
	•	How to implement event delegation for better performance
	•	How to filter and render dynamic content
	•	How to validate stock availability
	•	How to plan a project using user stories and flow diagrams

## 🛠️ How to Run This Project

### Prerequisites
No special software needed! Just a web browser (Chrome, Firefox, Safari, etc.)

### Installation Steps

1. **Clone the repository**
```bash
git clone https://github.com/ShadySalim/shoppingcart-app.git
```

2. **Navigate to the project folder**
```bash
cd shoppingcart-app
```

3. **Open the project**
Simply open `index.html` in your web browser:
   - **Option 1**: Double-click on `index.html` file
   - **Option 2**: Right-click on `index.html` → Open with → Your Browser
   - **Option 3**: Use Live Server in VS Code (recommended for development)

### Using Live Server (Recommended for Development)

1. **Install Live Server extension in VS Code**
   - Open VS Code
   - Go to Extensions (Ctrl+Shift+X or Cmd+Shift+X)
   - Search for "Live Server"
   - Install it

2. **Run with Live Server**
   - Right-click on `index.html`
   - Select "Open with Live Server"
   - The app will open at `http://localhost:5500`

### Alternative: Using Python HTTP Server

If you have Python installed:

```bash
# For Python 3
python -m http.server 8000

# For Python 2
python -m SimpleHTTPServer 8000
```

Then open your browser and go to: `http://localhost:8000`

## 📂 Project Structure

```
shopping-cart/
├── index.html          # Main HTML file
├── style.css           # Styling and animations
├── app.js             # Cart logic and event handlers
├── products.js        # Product data array
├── icons/             # Icon assets
├── img/               # Image assets
└── README.md          # Project documentation
```

## 🎯 How to Use the App

1. **Browse Products**: Scroll down to see all available products
2. **Filter by Category**: Click "All", "Men", or "Women" buttons in the navigation
3. **Add to Cart**: Click the shopping bag icon on any product
4. **View Cart**: Cart appears on the right side showing your items
5. **Update Quantity**: Use + or - buttons to change item quantity
6. **Remove Items**: Click on the item info to remove it from cart
7. **Check Total**: See the total items and price at the bottom of the cart

## 🌟 Features in Detail

- **26 Products**: Variety of men's and women's clothing and shoes
- **Stock Management**: Each product has limited stock
- **Real Images**: Product images from Unsplash
- **Responsive Design**: Works on different screen sizes
- **Smooth Animations**: Hover effects and transitions
- **Clean Code**: Well-commented and organized code structure

## 🤝 Contributing

Feel free to fork this project and submit pull requests for improvements!

## 📝 License

This project is open source and available for learning purposes.
