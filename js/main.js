const html = document.documentElement;
const toggle = document.getElementById('toggle')

const savedMode = localStorage.getItem('theme') || 'light';
html.setAttribute('data-bs-theme', savedMode);
toggle.className = savedMode === 'dark' ? 'fa-solid fa-sun fs-3' : 'fa-solid fa-moon fs-3';


toggle.addEventListener('click', () => {
    toggleTheme()
})

function toggleTheme() {
    const isDark = html.getAttribute("data-bs-theme") === "dark";
    html.setAttribute(
        "data-bs-theme",
        isDark ? "light" : "dark"
    );
    toggle.className = isDark ? 'fa-solid fa-moon fs-3' : 'fa-solid fa-sun fs-3';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}