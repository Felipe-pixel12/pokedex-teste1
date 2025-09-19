function searchPokemon() {
    const searchTerm = document.getElementById('pokemon-search').value.toLowerCase();
    const pokemonDetails = document.getElementById('pokemon-details');
  
    if (searchTerm) {
      fetch(`/pokemon/${searchTerm}`)
        .then(response => response.json())
        .then(data => {
          if (data.error) {
            pokemonDetails.innerHTML = `<p>Pokémon não encontrado!</p>`;
          } else {
            pokemonDetails.innerHTML = `
              <h2>${data.name.toUpperCase()}</h2>
              <img src="${data.image}" alt="${data.name}">
              <p><strong>Tipos:</strong> ${data.types.join(', ')}</p>
              <p><strong>Estatísticas:</strong></p>
              <ul>
                ${Object.entries(data.stats).map(([stat, value]) => `<li>${stat}: ${value}</li>`).join('')}
              </ul>
            `;
          }
        })
        .catch(error => {
          pokemonDetails.innerHTML = `<p>Erro ao buscar Pokémon.</p>`;
        });
    } else {
      pokemonDetails.innerHTML = '';
    }
  }
  