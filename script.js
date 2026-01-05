// Get the Modal element
var productModal = document.getElementById('productModal');

// Listen for click events on all "View Details" buttons
var viewButtons = document.querySelectorAll('[data-bs-target="#productModal"]');

viewButtons.forEach(function(button) {
    button.addEventListener('click', function() {
        // Get data from the button attributes
        var name = this.getAttribute('data-name');
        var price = this.getAttribute('data-price');
        var img = this.getAttribute('data-img');
        var desc = this.getAttribute('data-desc');

        // Update Modal Content
        document.getElementById('modalTitle').innerText = name;
        document.getElementById('modalPrice').innerText = price;
        document.getElementById('modalImg').src = img;
        document.getElementById('modalDesc').innerText = desc;
    });
});