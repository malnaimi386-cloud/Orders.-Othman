document.addEventListener("DOMContentLoaded", function () {

    const menuMeals = document.getElementById("menuMeals");

    if (!menuMeals) {
        console.error("menuMeals غير موجود");
        return;
    }

    /*
    ================================
    بيانات أقسام المنيو
    ================================
    */

    const categories = [

        {
            id: "grills",
            name: "قسم المشاوي",
            image: "images/menu1.jpeg"
        },

        {
            id: "crispy",
            name: "قسم الكريسبي",
            image: "images/menu2.jpeg"
        },

        {
            id: "broasted",
            name: "قسم البروستد",
            image: "images/menu3.jpeg"
        },

        {
            id: "rice",
            name: "قسم الأرز ودجاج الشواية",
            image: "images/menu4.jpeg"
        },

        {
            id: "mix",
            name: "وجبات المكس",
            image: "images/menu5.jpeg"
        },

        {
            id: "shawarma",
            name: "قسم الشاورما",
            image: "images/menu6.jpeg"
        },

        {
            id: "mansaf",
            name: "قسم منسف اللحم",
            image: "images/menu7.jpeg"
        }

    ];


    /*
    ================================
    الوجبات
    ================================
    */

    const meals = {

        shawarma: [

            {
                id: 101,
                name: "ساندويش شاورما صغير",
                description: "ساندويش شاورما دجاج",
                price: 0.60,
                image: "images/menu6.jpeg"
            },

            {
                id: 102,
                name: "ساندويش شاورما كبير",
                description: "ساندويش شاورما دجاج كبير",
                price: 1.10,
                image: "images/menu6.jpeg"
            },

            {
                id: 103,
                name: "وجبة شاورما عادي",
                description: "وجبة شاورما",
                price: 2.00,
                image: "images/menu6.jpeg"
            },

            {
                id: 104,
                name: "وجبة شاورما سوبر",
                description: "وجبة شاورما سوبر",
                price: 2.50,
                image: "images/menu6.jpeg"
            },

            {
                id: 105,
                name: "وجبة شاورما دبل",
                description: "وجبة شاورما دبل",
                price: 3.00,
                image: "images/menu6.jpeg"
            },

            {
                id: 106,
                name: "وجبة شاورما تريبل",
                description: "وجبة شاورما تريبل",
                price: 4.00,
                image: "images/menu6.jpeg"
            },

            {
                id: 107,
                name: "وجبة شاورما حليبي",
                description: "وجبة شاورما حليبي",
                price: 4.00,
                image: "images/menu6.jpeg"
            },

            {
                id: 108,
                name: "وجبة شاورما إيطالي",
                description: "وجبة شاورما إيطالي",
                price: 4.00,
                image: "images/menu6.jpeg"
            },

            {
                id: 109,
                name: "وجبة شاورما توفير",
                description: "4 ساندويشات سوبر + بطاطا + مايونيز + مخلل + لتر بيبسي",
                price: 7.00,
                image: "images/menu6.jpeg"
            },

            {
                id: 110,
                name: "وجبة شاورما عائلية",
                description: "7 ساندويشات سوبر + بطاطا + 2 مايونيز + مخلل + 2 لتر بيبسي",
                price: 11.00,
                image: "images/menu6.jpeg"
            },

            {
                id: 111,
                name: "وجبة شاورما العملاق",
                description: "10 ساندويشات سوبر + بطاطا + 3 مايونيز + 3 مخلل + 3 لتر بيبسي",
                price: 16.00,
                image: "images/menu6.jpeg"
            },

            {
                id: 112,
                name: "علبة بطاطا صغير",
                description: "بطاطا",
                price: 0.50,
                image: "images/menu6.jpeg"
            },

            {
                id: 113,
                name: "علبة بطاطا كبير",
                description: "بطاطا كبيرة",
                price: 1.00,
                image: "images/menu6.jpeg"
            },

            {
                id: 114,
                name: "علبة مايونيز",
                description: "مايونيز",
                price: 0.50,
                image: "images/menu6.jpeg"
            },

            {
                id: 115,
                name: "علبة مخلل",
                description: "مخلل",
                price: 0.50,
                image: "images/menu6.jpeg"
            }

        ],


        crispy: [

            {
                id: 201,
                name: "كريسبي 5 قطع",
                description: "5 قطع كريسبي",
                price: 3.75,
                image: "images/menu2.jpeg"
            },

            {
                id: 202,
                name: "كريسبي 10 قطع",
                description: "10 قطع كريسبي",
                price: 7.50,
                image: "images/menu2.jpeg"
            },

            {
                id: 203,
                name: "كريسبي 20 قطعة",
                description: "20 قطعة كريسبي",
                price: 15.00,
                image: "images/menu2.jpeg"
            }

        ],


        broasted: [

            {
                id: 301,
                name: "وجبة بروستد 4 قطع",
                description: "4 قطع + بطاطا + مايونيز + مخلل + سلطة + كولا صغير",
                price: 3.50,
                image: "images/menu3.jpeg"
            },

            {
                id: 302,
                name: "وجبة بروستد 8 قطع",
                description: "8 قطع + بطاطا + 2 مايونيز + 2 مخلل + 2 سلطة + كولا",
                price: 6.50,
                image: "images/menu3.jpeg"
            },

            {
                id: 303,
                name: "وجبة بروستد 12 قطعة",
                description: "12 قطعة + بطاطا + 2 مايونيز + 3 مخلل + 2 سلطة + كولا",
                price: 9.50,
                image: "images/menu3.jpeg"
            },

            {
                id: 304,
                name: "وجبة بروستد 16 قطعة",
                description: "16 قطعة + بطاطا + 4 مايونيز + 3 مخلل + 3 سلطة + 2 لتر كولا",
                price: 12.50,
                image: "images/menu3.jpeg"
            },

            {
                id: 305,
                name: "وجبة بروستد 24 قطعة",
                description: "24 قطعة + بطاطا + مايونيز + مخلل + سلطة + 2 لتر كولا",
                price: 18.50,
                image: "images/menu3.jpeg"
            }

        ],


        mix: [

            {
                id: 401,
                name: "وجبة مكس",
                description: "1 شاورما + 1 زنجر",
                price: 3.50,
                image: "images/menu5.jpeg"
            },

            {
                id: 402,
                name: "وجبة مكس دبل",
                description: "2 شاورما + 1 زنجر",
                price: 4.50,
                image: "images/menu5.jpeg"
            },

            {
                id: 403,
                name: "وجبة مكس تربل",
                description: "1 شاورما + 2 زنجر",
                price: 4.75,
                image: "images/menu5.jpeg"
            },

            {
                id: 404,
                name: "وجبة مكس عائلي",
                description: "4 شاورما + 3 زنجر",
                price: 12.75,
                image: "images/menu5.jpeg"
            },

            {
                id: 405,
                name: "وجبة مكس عملاق",
                description: "5 شاورما + 5 زنجر",
                price: 18.75,
                image: "images/menu5.jpeg"
            },

            {
                id: 406,
                name: "وجبة ريزو",
                description: "رز + زنجر",
                price: 2.25,
                image: "images/menu5.jpeg"
            },

            {
                id: 407,
                name: "وجبة بطاطا كريزي",
                description: "بطاطا كريزي",
                price: 2.25,
                image: "images/menu5.jpeg"
            }

        ],


        grills: [

            {
                id: 501,
                name: "نصف كيلو شيش",
                description: "شيش طاووق",
                price: 4.00,
                image: "images/menu1.jpeg"
            },

            {
                id: 502,
                name: "نصف كيلو كباب",
                description: "كباب",
                price: 7.50,
                image: "images/menu1.jpeg"
            },

            {
                id: 503,
                name: "نصف كيلو شقف",
                description: "شقف لحم",
                price: 8.00,
                image: "images/menu1.jpeg"
            },

            {
                id: 504,
                name: "كيلو مشكل",
                description: "مشاوي مشكلة",
                price: 13.50,
                image: "images/menu1.jpeg"
            },

            {
                id: 505,
                name: "كيلو شيش",
                description: "شيش طاووق",
                price: 8.00,
                image: "images/menu1.jpeg"
            },

            {
                id: 506,
                name: "كيلو شقف",
                description: "شقف لحم",
                price: 15.50,
                image: "images/menu1.jpeg"
            },

            {
                id: 507,
                name: "كيلو كباب",
                description: "كباب",
                price: 14.50,
                image: "images/menu1.jpeg"
            },

            {
                id: 508,
                name: "دجاجة تركية",
                description: "دجاجة تركية",
                price: 5.00,
                image: "images/menu1.jpeg"
            },

            {
                id: 509,
                name: "نصف دجاجة تركية",
                description: "نصف دجاجة تركية",
                price: 3.00,
                image: "images/menu1.jpeg"
            },

            {
                id: 510,
                name: "سيخ ليه بلدي",
                description: "سيخ ليه بلدي",
                price: 2.00,
                image: "images/menu1.jpeg"
            },

            {
                id: 511,
                name: "ساندويش شقف",
                description: "ساندويش شقف",
                price: 1.60,
                image: "images/menu1.jpeg"
            },

            {
                id: 512,
                name: "ساندويش كباب",
                description: "ساندويش كباب",
                price: 1.25,
                image: "images/menu1.jpeg"
            },

            {
                id: 513,
                name: "ساندويش شيش",
                description: "ساندويش شيش",
                price: 1.00,
                image: "images/menu1.jpeg"
            },

            {
                id: 514,
                name: "عرايس",
                description: "عرايس",
                price: 0.50,
                image: "images/menu1.jpeg"
            },

            {
                id: 515,
                name: "رغيف محمرة",
                description: "رغيف محمرة",
                price: 0.35,
                image: "images/menu1.jpeg"
            }

        ],


        mansaf: [

            {
                id: 601,
                name: "منسف لحمة - قطعة واحدة",
                description: "منسف لحم",
                price: 5.00,
                image: "images/menu7.jpeg"
            },

            {
                id: 602,
                name: "منسف لحمة - قطعتين",
                description: "منسف لحم",
                price: 9.00,
                image: "images/menu7.jpeg"
            },

            {
                id: 603,
                name: "منسف لحمة - 3 قطع",
                description: "منسف لحم",
                price: 14.00,
                image: "images/menu7.jpeg"
            },

            {
                id: 604,
                name: "منسف لحمة - 4 قطع",
                description: "منسف لحم",
                price: 17.00,
                image: "images/menu7.jpeg"
            },

            {
                id: 605,
                name: "منسف لحمة - 5 قطع",
                description: "منسف لحم",
                price: 22.00,
                image: "images/menu7.jpeg"
            },

            {
                id: 606,
                name: "منسف لحمة - 6 قطع",
                description: "منسف لحم",
                price: 25.00,
                image: "images/menu7.jpeg"
            },

            {
                id: 607,
                name: "منسف لحمة - 7 قطع",
                description: "منسف لحم",
                price: 28.00,
                image: "images/menu7.jpeg"
            },

            {
                id: 608,
                name: "منسف لحمة - 8 قطع",
                description: "منسف لحم",
                price: 31.00,
                image: "images/menu7.jpeg"
            },

            {
                id: 609,
                name: "منسف لحمة - 9 قطع",
                description: "منسف لحم",
                price: 35.00,
                image: "images/menu7.jpeg"
            },

            {
                id: 610,
                name: "منسف لحمة - 10 قطع",
                description: "منسف لحم",
                price: 38.00,
                image: "images/menu7.jpeg"
            }

        ],


        rice: [

            {
                id: 701,
                name: "سدر أرز - نصف دجاجة",
                description: "على نصف دجاجة + 2 لبن + 2 صوص",
                price: 5.00,
                image: "images/menu4.jpeg"
            },

            {
                id: 702,
                name: "سدر أرز - دجاجة",
                description: "على دجاجة + 2 لبن + 2 صوص",
                price: 7.50,
                image: "images/menu4.jpeg"
            },

            {
                id: 703,
                name: "سدر أرز - دجاجة ونصف",
                description: "على دجاجة ونصف + 4 لبن + 4 صوص",
                price: 11.00,
                image: "images/menu4.jpeg"
            },

            {
                id: 704,
                name: "سدر أرز - دجاجتين",
                description: "على دجاجتين + 4 لبن + 4 صوص",
                price: 14.00,
                image: "images/menu4.jpeg"
            },

            {
                id: 705,
                name: "سدر أرز - دجاجتين ونصف",
                description: "على دجاجتين ونصف + 5 لبن + 5 صوص",
                price: 17.00,
                image: "images/menu4.jpeg"
            },

            {
                id: 706,
                name: "سدر أرز - 3 دجاجات",
                description: "على 3 دجاجات + 6 لبن + 6 صوص",
                price: 20.00,
                image: "images/menu4.jpeg"
            },

            {
                id: 707,
                name: "وجبة أرز على نصف دجاجة",
                description: "منسف أو كبسة أو أوزي أو مندي + لبن + صوص",
                price: 3.50,
                image: "images/menu4.jpeg"
            },

            {
                id: 708,
                name: "وجبة نصف دجاجة شواية",
                description: "نصف دجاجة + بطاطا + مايونيز + مخلل",
                price: 3.00,
                image: "images/menu4.jpeg"
            },

            {
                id: 709,
                name: "وجبة دجاجة شواية",
                description: "دجاجة + بطاطا + مايونيز + مخلل",
                price: 5.00,
                image: "images/menu4.jpeg"
            }

        ]

    };


    /*
    ==================================
    عرض الأقسام
    ==================================
    */

    function showCategories() {

        menuMeals.innerHTML = "";

        categories.forEach(category => {

            menuMeals.innerHTML += `

                <div class="category-card"
                     onclick="showCategory('${category.id}')">

                    <img
                        src="${category.image}"
                        alt="${category.name}"
                    >

                    <div class="category-info">

                        <h2>
                            ${category.name}
                        </h2>

                        <button
                            type="button"
                            onclick="event.stopPropagation(); showCategory('${category.id}')">

                            عرض القسم

                        </button>

                    </div>

                </div>

            `;

        });

    }


    /*
    ==================================
    عرض الوجبات
    ==================================
    */

    window.showCategory = function(categoryId) {

        const categoryMeals = meals[categoryId];

        if (!categoryMeals) return;

        menuMeals.innerHTML = `

            <div class="category-header">

                <button
                    type="button"
                    onclick="showCategories()">

                    ← رجوع للأقسام

                </button>

                <h2>
                    ${categories.find(c => c.id === categoryId).name}
                </h2>

            </div>

            <div class="meals-grid">

                ${categoryMeals.map(meal => `

                    <div class="meal-card">

                        <div class="meal-image">

                            <img
                                src="${meal.image}"
                                alt="${meal.name}"
                            >

                        </div>

                        <div class="meal-info">

                            <h3>
                                ${meal.name}
                            </h3>

                            <p>
                                ${meal.description}
                            </p>

                            <div class="meal-footer">

                                <span>
                                    ${meal.price.toFixed(2)} د.أ
                                </span>

                                <button
                                    type="button"
                                    class="add-btn"
                                    onclick='addToCart(${JSON.stringify(meal)})'>

                                    أضف للسلة 🛒

                                </button>

                            </div>

                        </div>

                    </div>

                `).join("")}

            </div>

        `;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    };


    showCategories();

});