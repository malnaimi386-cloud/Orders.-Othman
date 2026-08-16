const mealsContainer = document.getElementById("mealsContainer");

function renderMeals() {

    mealsContainer.innerHTML = "";

    meals.forEach((meal) => {

        mealsContainer.innerHTML += `
        
        <div class="meal-card">

            <div class="meal-image">

                <img src="${meal.image}" alt="${meal.name}">

                <button class="favorite-btn">
                    <i class="fa-regular fa-heart"></i>
                </button>

            </div>

            <div class="meal-info">

                <h3>${meal.name}</h3>

                <p>${meal.description}</p>

                <div class="meal-rating">

                    ⭐⭐⭐⭐⭐
                </div>

                <div class="meal-footer">

                    <span>${meal.price} JD</span>

                 <button class="add-btn" onclick="addToCart(${meal.id})">
    أضف للسلة
</button>

                </div>

            </div>

        </div>

        `;

    });

}

renderMeals();