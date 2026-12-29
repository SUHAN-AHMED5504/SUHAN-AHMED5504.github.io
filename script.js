// Update copyright year automatically

document.addEventListener("DOMContentLoaded", function () {

    const footer = document.querySelector("footer");

    if (footer) {
        footer.innerHTML =
            `<p>© ${new Date().getFullYear()} Suhan Ahmed | Data Analyst Portfolio</p>`;
    }

});
