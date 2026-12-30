let categoriaAtual = 'todas';

function abrirAba(aba) {
    const viewComandos = document.getElementById('view-comandos');
    const viewChangelog = document.getElementById('view-changelog');
    const btnComandos = document.getElementById('btn-comandos');
    const btnChangelog = document.getElementById('btn-changelog');

    if (aba === 'changelog') {
        viewComandos.classList.remove('active');
        viewChangelog.classList.add('active');
        btnComandos.classList.remove('active');
        btnChangelog.classList.add('active');
    } else {
        viewChangelog.classList.remove('active');
        viewComandos.classList.add('active');
        btnChangelog.classList.remove('active');
        btnComandos.classList.add('active');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function selecionarCategoria(categoria, elementoBotao) {
    categoriaAtual = categoria;

    const botoes = document.querySelectorAll('.cat-btn');
    botoes.forEach(btn => btn.classList.remove('active'));
    elementoBotao.classList.add('active');

    filtrarComandos();
}

function filtrarComandos() {
    const inputBusca = document.getElementById('searchInput').value.toLowerCase().trim();
    const cards = document.querySelectorAll('.command-card');
    const emptyState = document.getElementById('emptyState');
    const visibleCountEl = document.getElementById('visibleCommandsCount');

    let visiveis = 0;

    cards.forEach(card => {
        const categoriaCard = card.getAttribute('data-category');
        const nomeComando = card.querySelector('.cmd-name').innerText.toLowerCase();
        const descricao = card.querySelector('.cmd-desc').innerText.toLowerCase();

        const pertenceCategoria = (categoriaAtual === 'todas' || categoriaCard === categoriaAtual);
        const atendeBusca = (nomeComando.includes(inputBusca) || descricao.includes(inputBusca));

        if (pertenceCategoria && atendeBusca) {
            card.style.display = '';
            visiveis++;
        } else {
            card.style.display = 'none';
        }
    });

    if (emptyState) {
        emptyState.style.display = visiveis === 0 ? 'block' : 'none';
    }

    if (visibleCountEl) {
        visibleCountEl.innerText = visiveis === 1
            ? 'Exibindo 1 comando'
            : `Exibindo ${visiveis} comandos`;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const totalCards = document.querySelectorAll('.command-card').length;
    const totalEl = document.getElementById('totalCommandsCount');
    if (totalEl) {
        totalEl.innerText = totalCards;
    }
    filtrarComandos();
});
