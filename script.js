/* =========================================
   MENU MOBILE
========================================= */
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

document.addEventListener("click", (event) => {
    if (!navMenu.contains(event.target) && !menuToggle.contains(event.target)) {
        navMenu.classList.remove("active");
    }
});

/* Fecha o menu ao clicar em um link */
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });
});

/* =========================================
   SCROLL SUAVE
========================================= */
function scrollToSection(id) {
    const section = document.getElementById(id);
    if (section) {
        window.scrollTo({
            top: section.offsetTop - 70,
            behavior: "smooth"
        });
    }
}

/* =========================================
   FORMULÁRIO DE CONTATO
========================================= */
function handleSubmit(event) {
    event.preventDefault();

    const form = document.getElementById("contactForm");

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Por favor, preencha todos os campos obrigatórios.");
        return;
    }

    alert("Mensagem enviada com sucesso! Obrigado por entrar em contato.");

    form.reset();
}
