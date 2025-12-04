function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}
const form = document.getElementById('contactForm');
const message = document.getElementById('formMessage');
form.addEventListener('submit', function (e) {
    e.preventDefault();
    message.classList.remove('hidden');
    setTimeout(() => { message.classList.add('hidden'); }, 4000);
    form.reset();
});
