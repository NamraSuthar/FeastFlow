const mealGrid = document.getElementById('meal-grid');
const loader = document.getElementById('loader');
const error = document.getElementById('error');

function createMealCard(meal) {
  const card = document.createElement('div');
  card.className = 'rounded-2xl overflow-hidden shadow-lg flex flex-col transition-transform duration-200 hover:scale-105 cursor-pointer';
  card.style.backgroundColor = '#242424';

  card.innerHTML = `
    <div class="relative">
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}"
        class="w-full object-cover" style="height: 200px;"/>
      <div class="absolute top-3 left-3">
        <span class="text-xs font-semibold px-3 py-1 rounded-full"
          style="background-color: #c8a951; color: #1a1a1a;">
          ${meal.strCategory || 'Meal'}
        </span>
      </div>
    </div>
    <div class="p-5 flex flex-col gap-3 flex-1">
      <h3 class="font-semibold text-base leading-snug" style="color: #f0f0f0;">${meal.strMeal}</h3>
      <div class="flex items-center justify-between">
        <span class="text-xs font-light" style="color: #666666;">
          ${meal.strArea ? meal.strArea + ' Cuisine' : 'International'}
        </span>
        ${meal.strTags ? `
          <span class="text-xs px-2 py-0.5 rounded-full"
            style="background-color: #2e2e2e; color: #c8a951;">
            ${meal.strTags.split(',')[0]}
          </span>` : ''}
      </div>
      <div class="mt-auto pt-3 border-t" style="border-color: #333333;">
        <a href="${meal.strYoutube}" target="_blank"
          class="text-xs font-semibold tracking-widest uppercase"
          style="color: #c8a951;">
          Watch Recipe
        </a>
      </div>
    </div>
  `;

  return card;
}

async function fetchMeals() {
  try {
    const res = await fetch('https://api.freeapi.app/api/v1/public/meals?page=1&limit=20');
    const data = await res.json();

    if (!res.ok) throw new Error(data.message || 'Failed to fetch meals');

    console.log(data);

    const meals = data.data.data;

    loader.classList.add('hidden');
    mealGrid.classList.remove('hidden');
    mealGrid.classList.add('grid');

    meals.forEach(meal => {
      mealGrid.appendChild(createMealCard(meal));
    });

  } catch (err) {
    loader.classList.add('hidden');
    error.classList.remove('hidden');
    error.textContent = err.message || 'Something went wrong.';
  }
}

fetchMeals();