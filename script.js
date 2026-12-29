// Automatically update copyright year

document.addEventListener("DOMContentLoaded", function () {

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Smooth navigation

    document.querySelectorAll('.nav-links a').forEach(link => {

        link.addEventListener('click', function () {

            document.querySelectorAll('.nav-links a').forEach(item => {
                item.classList.remove('active');
            });

            this.classList.add('active');

        });

    });

});
