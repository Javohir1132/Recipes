let recipes = JSON.parse(localStorage.getItem('recipes')) || [];

const recipeList = document.getElementById('recipeList');
const addRecipeBtn = document.getElementById('addRecipeBtn');

function displayRecipes() {
  recipeList.innerHTML = '';

  recipes.forEach((recipe, index) => {
    const card = document.createElement('div');
    card.classList.add('recipe-card');

    card.innerHTML = `
      <h3>${recipe.name} (${recipe.category})</h3>
      <p>${recipe.desc}</p>
      <button class="deleteBtn" data-index="${index}">🗑</button>
    `;

    recipeList.appendChild(card);
  });

  document.querySelectorAll('.deleteBtn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = e.target.getAttribute('data-index');
      recipes.splice(idx, 1);
      localStorage.setItem('recipes', JSON.stringify(recipes));
      displayRecipes();
    });
  });
}

addRecipeBtn.addEventListener('click', () => {
  const name = document.getElementById('recipeName').value.trim();
  const desc = document.getElementById('recipeDesc').value.trim();
  const category = document.getElementById('recipeCategory').value;

  if (name && desc) {
    recipes.push({ name, desc, category });
    localStorage.setItem('recipes', JSON.stringify(recipes));
    displayRecipes();
    document.getElementById('recipeName').value = '';
    document.getElementById('recipeDesc').value = '';
  } else {
    alert("Iltimos, retsept nomi va ta'rifini kiriting!");
  }
});

displayRecipes();
