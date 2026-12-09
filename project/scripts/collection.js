
// Select the category buttons and product cards
const categoryButtons = document.querySelectorAll(".category-btn");
const productCards = document.querySelectorAll(".product-card");
const filterStatus = document.querySelector("#filter-status");

// Create an array of product objects
const products = [];

productCards.forEach(card => {
    const product = {
        element: card,
        category: card.dataset.category,
        name: card.querySelector("h3").textContent,
        description: card.dataset.description
    };

    products.push(product);
});

// Filter products by category
function filterProducts(category) {

    const visibleProducts = products.filter(product => {
        if (category === "all") {
            return true;
            
        }

        return product.category === category;
        
    });
   filterStatus.textContent = `${visibleProducts.length} products found`;

    // Show or hide products
    products.forEach(product => {

    if (visibleProducts.includes(product)) {
        product.element.classList.remove("hide");
    } else {
        product.element.classList.add("hide");
    }

});

    // Save the selected category
    localStorage.setItem("selectedCategory", category);

    // Update the active category button
    categoryButtons.forEach(button => {
        button.classList.remove("active");

        if (button.dataset.filter === category) {
            button.classList.add("active");
        }
    });
}

// Listen for category button clicks
categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        const selectedCategory = button.dataset.filter;

        filterProducts(selectedCategory);
    });
});

// Select all View Details buttons
const detailButtons = document.querySelectorAll(".view-details");

// Display product details when clicked
    function toggleProductDetails(button) {
    const card = button.closest(".product-card");

    card.classList.toggle("show-details");

    if (card.classList.contains("show-details")) {
        button.textContent = "Show Less";
    } else {
        button.textContent = "View Details";
    }
}

detailButtons.forEach(button => {
    button.addEventListener("click", () => {
        toggleProductDetails(button);
    });
});

// Restore the previously selected category
const savedCategory = localStorage.getItem("selectedCategory") || "all";

filterProducts(savedCategory);



