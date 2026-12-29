// Smooth scroll from Hero button
document.getElementById('explore-btn').addEventListener('click', () => {
    document.getElementById('destinations').scrollIntoView({ behavior: 'smooth' });
});

// Category Filter Logic
const filterButtons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Update active button style
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const category = button.getAttribute('data-category');

        cards.forEach(card => {
            if (category === 'all' || card.getAttribute('data-category') === category) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Quick Trip Estimator Logic
document.getElementById('trip-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const destination = document.getElementById('dest-select').value;
    const days = parseInt(document.getElementById('days-input').value);
    const output = document.getElementById('planner-output');

    let tip = "";
    if (destination === "Munnar") tip = "Don't miss Eravikulam National Park and tea tasting!";
    if (destination === "Alappuzha") tip = "Book an overnight houseboat stay and try local Karimeen Pollichattu.";
    if (destination === "Fort Kochi") tip = "Walk through Jew Town, visit Mattancherry Palace, and watch a Kathakali show.";
    if (destination === "Wayanad") tip = "Visit Banasura Sagar Dam and trek to Chembra Peak.";

    output.textContent = `A ${days}-day trip to ${destination} sounds great! Tip: ${tip}`;
});
