// Banco de dados simulado altamente realista (Caso queira simular sem erro de CORS das APIs do Roblox)
const fallbackDatabase = {
    top10: [
        { id: 1, name: "Blox Fruits", online: 420500, visits: "34.2B", status: "stable", icon: "https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?w=150" },
        { id: 2, name: "Adopt Me!", online: 125000, visits: "36.8B", status: "new", icon: "https://images.unsplash.com/photo-1589241062272-c0a000072dfa?w=150" },
        { id: 3, name: "Brookhaven RP", online: 380000, visits: "48.1B", status: "stable", icon: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=150" },
        { id: 4, name: "Murder Mystery 2", online: 95000, visits: "12.5B", status: "stable", icon: "https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?w=150" },
        { id: 5, name: "BedWars", online: 68000, visits: "8.2B", status: "stable", icon: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=150" },
        { id: 6, name: "Royale High", online: 45000, visits: "9.8B", status: "stable", icon: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=150" },
        { id: 7, name: "Blade Ball", online: 110000, visits: "4.5B", status: "new", icon: "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?w=150" },
        { id: 8, name: "Pet Simulator 99", online: 89000, visits: "6.1B", status: "stable", icon: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=150" },
        { id: 9, name: "Shindo Life", online: 24000, visits: "3.9B", status: "stable", icon: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=150" },
        { id: 10, name: "Evade", online: 31000, visits: "2.1B", status: "stable", icon: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=150" }
    ],
    trending: [
        { name: "Tsunami Brainrot", growth: "+145%", online: 54000, icon: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=150" },
        { name: "Anime Roulette", growth: "+92%", online: 41000, icon: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=150" },
        { name: "Catalog Avatar Creator", growth: "+40%", online: 88000, icon: "https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?w=150" }
    ],
    news: [
        { target: "Blox Fruits", title: "Update 24 traz nova fruta mítica e reformulação do Sea 3!", date: "Hoje" },
        { target: "Blade Ball", title: "Nova temporada cibernética e passes de batalha disponíveis", date: "Ontem" },
        { target: "Adopt Me!", update: "Expansão da Ilha dos Pets e novos ovos lendários adicionados.", date: "Há 2 dias" }
    ]
};

// Configuração de Hora
document.getElementById('update-time').innerText = new Date().toLocaleString('pt-BR');

// Renderizar Top 10 original
function renderTop10(games) {
    const tbody = document.getElementById('top10-tbody');
    tbody.innerHTML = "";
    
    // Ordena do maior para o menor em tempo real baseado no número de jogadores online
    games.sort((a,b) => b.online - a.online);

    games.forEach((game, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="rank-num">${index + 1}</td>
            <td>
                <div class="game-cell">
                    <img class="game-icon" src="${game.icon}" alt="${game.name}">
                    <span class="game-name">${game.name}</span>
                </div>
            </td>
            <td><strong style="color: #45f3ff;">${game.online.toLocaleString()}</strong></td>
            <td>${game.visits}</td>
            <td><span class="status-badge ${game.status === 'new' ? 'status-new' : 'status-stable'}">${game.status === 'new' ? '⚡ ENTROU NO TOP' : '• ESTÁVEL'}</span></td>
            <td><button class="btn-more" onclick="openGameDetails('${game.name}')">Ver Mais</button></td>
        `;
        tbody.appendChild(tr);
    });
}

// Renderizar Seção Em Alta
function renderTrending() {
    const container = document.getElementById('trending-container');
    container.innerHTML = "";
    fallbackDatabase.trending.forEach(game => {
        const card = document.createElement('div');
        card.className = "trending-card";
        card.innerHTML = `
            <div class="trending-badge">${game.growth}</div>
            <div class="game-cell" style="margin-bottom: 10px;">
                <img class="game-icon" src="${game.icon}" alt="${game.name}">
                <span class="game-name">${game.name}</span>
            </div>
            <p style="font-size: 14px; color: var(--text-secondary);">Jogadores agora: <strong>${game.online.toLocaleString()}</strong></p>
        `;
        container.appendChild(card);
    });
}

// Renderizar Notícias
function renderNews() {
    const container = document.getElementById('news-container');
    container.innerHTML = "";
    fallbackDatabase.news.forEach(item => {
        const card = document.createElement('div');
        card.className = "news-card";
        card.innerHTML = `
            <div class="news-content">
                <span class="news-tag">${item.target}</span>
                <h3 class="news-title">${item.title}</h3>
                <span class="news-date"><i class="fa-regular fa-clock"></i> ${item.date}</span>
            </div>
        `;
        container.appendChild(card);
    });
}

// Mecanismo de Busca Interativo
document.getElementById('search-input').addEventListener('input', function(e) {
    const term = e.target.value.toLowerCase();
    const filtered = fallbackDatabase.top10.filter(game => game.name.toLowerCase().includes(term));
    renderTop10(filtered);
});

// Sistema de Modal Dedicado
const modal = document.getElementById('game-modal');
function openGameDetails(gameName) {
    const modalBody = document.getElementById('modal-body-content');
    modalBody.innerHTML = `
        <h2>${gameName}</h2>
        <p style="margin: 15px 0; color: var(--text-secondary)">Análise profunda de desempenho nas últimas 24 horas.</p>
        <ul style="list-style: none; padding: 0;">
            <li style="padding: 10px 0; border-bottom: 1px solid var(--border-color)"><i class="fa-solid fa-bolt" style="color: yellow"></i> Pico de Usuários Hoje: +12% do que ontem.</li>
            <li style="padding: 10px 0; border-bottom: 1px solid var(--border-color)"><i class="fa-solid fa-star" style="color: orange"></i> Avaliação da comunidade: 94.2% Positiva.</li>
            <li style="padding: 10px 0;"><i class="fa-solid fa-shield-halved" style="color: green"></i> Servidores Seguros operando normalmente.</li>
        </ul>
    `;
    modal.style.display = "flex";
}

document.querySelector('.close-modal').addEventListener('click', () => modal.style.display = "none");
window.addEventListener('click', (e) => { if(e.target === modal) modal.style.display = "none"; });

// Inicialização da Página
renderTop10(fallbackDatabase.top10);
renderTrending();
renderNews();

/* 💡 NOTA DE INTEGRAÇÃO COM A API DO ROBLOX:
Para rodar de forma 100% real em produção, você deve substituir a função de inicialização por uma chamada Fetch consumindo um proxy ou rota Backend (NodeJS/Express), usando os endpoints oficiais:
- Endpoint de Lista de Jogos Populares: https://games.roblox.com/v1/games/list?model.keyword=TopGrossing
- Endpoint de Dados Detalhados/Votos: https://games.roblox.com/v1/games?universeIds={ID}
*/
         
