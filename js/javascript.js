// Rolagem suave para qualquer link que use "#"
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        const destino = document.querySelector(this.getAttribute('href'));
        if (destino) {
            destino.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


// Animação nos itens do menu ao passar o mouse
document.querySelectorAll('#menu a').forEach(link => {

    // Quando passa o mouse por cima
    link.addEventListener('mouseenter', () => {
        link.style.backgroundColor = 'gold';
        link.style.color = 'black';
        link.style.transition = '0.3s';
        link.style.padding = '7px 10px';
        link.style.borderRadius = '5px';
    });

    // Quando tira o mouse de cima
    link.addEventListener('mouseleave', () => {
        link.style.backgroundColor = 'transparent';
        link.style.color = 'black';
        link.style.padding = '5px';
    });
});

