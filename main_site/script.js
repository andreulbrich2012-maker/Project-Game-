document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.game-card');

    // Adiciona um pequeno efeito de zoom ao passar o mouse
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.classList.add('hovered');
        });
        
        card.addEventListener('mouseleave', () => {
            card.classList.remove('hovered');
        });

        // Esta lógica pode ser usada para desabilitar cards que não estão prontos
        if (!card.classList.contains('active')) {
             card.addEventListener('click', (e) => {
                 // Previne a navegação se o jogo não estiver ativo
                 e.preventDefault(); 
                 alert('Este jogo ainda está em construção! Tente outro.');
             });
        }
    });

    console.log("Menu Principal Arcade DEV carregado com sucesso!");
});