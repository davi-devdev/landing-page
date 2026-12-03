function addToCatalog(imageId = '', name, description) {
    // catalog element
    let catalogEl = document.querySelector('#catalog-content');
    let html = `
        <div class="card">
            <div class="cover">
                <img src="src/pets/${imageId}.jpg">
            </div>
            <div class="card-info">
                <h3>${name}</h3>
                <div class="sep"></div>
                <p class="card-text">${description}</p>
            </div>
        </div>
    `;

    catalogEl.innerHTML += html;
}

addToCatalog('1', 'Rust', 'Todos gostam de brincar com ele.');
addToCatalog('2', 'Haskell', 'Meio feio e difícil de lidar, mas todos que convivem com ele, o amam.');
addToCatalog('3', 'Java', 'Gordinho e rexonchudo, mas aceita qualquer passeio.');
addToCatalog('4', 'Python', 'Bonitinho e comportado, os únicos que não gostam, apenas não gostam de cachorros.');
addToCatalog('5', 'Javascript', 'Faz o que não deve, bagunça e causa prejuízo, mas é um bem querido.');
addToCatalog('12', 'PHP', 'De idade bastante avançada, em todos os almoços de familia seu nome só aparece em profecias e apostas sobre sua inevitavel morte, mas ano atrás de ano ainda está aqui pra nos trazer alegria.');
