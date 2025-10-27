// main.js
console.log("Campus Classifieds Frontend Loaded");

// Example: dynamically load product list (later connect to backend API)
document.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("product-list");
  if (list) {
    list.innerHTML += `
      <div class="product-card">
        <img src="images/sample2.jpg" alt="Book">
        <h3>Java Programming Book</h3>
        <p>₹450</p>
        <a href="item-details.html" class="btn accent">View Details</a>
      </div>`;
  }
});
