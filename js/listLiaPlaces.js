export function listLiaPlaces(list) {
  return list.map(({ title, company, description, technologies }) => /*html*/`
    <article class="lia-place">
      <h3>${title}</h3>
      <p><b>${company}</b></p>
      <p>${description}</p>
      <p>Kompetenser: ${technologies.join(', ')}
    </article>
  `).join('');
}