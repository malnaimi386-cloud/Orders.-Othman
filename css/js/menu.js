document.addEventListener("DOMContentLoaded", function () {

    const menuMeals = document.getElementById("menuMeals");

    if (!menuMeals) {
        alert("menuMeals غير موجود");
        return;
    }

    menuMeals.innerHTML = `
        <div class="meal-card">

            <img
                src="images/broasted.png"
                alt="بروستد"
            >

            <div class="meal-info">

                <h2>وجبة بروستد</h2>

                <p>4 قطع بروستد مع بطاطا</p>

                <h3>3.50 د.أ</h3>

                <button
                    class="add-btn"
                    type="button"
                    onclick="addToCart({
                        id: 999,
                        name: 'وجبة بروستد',
                        description: '4 قطع بروستد مع بطاطا',
                        price: 3.50,
                        image: 'images/broasted.png'
                    })"
                >
                    أضف للسلة 🛒
                </button>

            </div>

        </div>
    `;

    console.log("MENU JS WORKING");

});