// ============================================
// قائمة الأصناف الحقيقية لمطعم عثمان للمذاق أصالة
// ============================================

const mealsList = [

    // ======================
    // 1. قسم منسف اللحم
    // ======================
    { id: 1, name: "منسف لحمة (1) قطعة", price: 5.00, active: true },
    { id: 2, name: "منسف لحمة (2) قطع", price: 9.00, active: true },
    { id: 3, name: "منسف لحمة (3) قطع", price: 14.00, active: true },
    { id: 4, name: "منسف لحمة (4) قطع", price: 17.00, active: true },
    { id: 5, name: "منسف لحمة (5) قطع", price: 22.00, active: true },
    { id: 6, name: "منسف لحمة (6) قطع", price: 25.00, active: true },
    { id: 7, name: "منسف لحمة (7) قطع", price: 28.00, active: true },
    { id: 8, name: "منسف لحمة (8) قطع", price: 31.00, active: true },
    { id: 9, name: "منسف لحمة (9) قطع", price: 35.00, active: true },
    { id: 10, name: "منسف لحمة (10) قطع", price: 38.00, active: true },

    // ======================
    // 2. قسم المشاوي والساندويشات
    // ======================
    { id: 11, name: "نصف كيلو شيش", price: 4.00, active: true },
    { id: 12, name: "نصف كيلو كباب", price: 7.50, active: true },
    { id: 13, name: "نصف كيلو شقف", price: 8.00, active: true },
    { id: 14, name: "كيلو مشكل", price: 13.50, active: true },
    { id: 15, name: "كيلو شيش", price: 8.00, active: true },
    { id: 16, name: "كيلو شقف", price: 15.50, active: true },
    { id: 17, name: "كيلو كباب", price: 14.50, active: true },
    { id: 18, name: "دجاجة تركية", price: 6.00, active: true },
    { id: 19, name: "نصف دجاجة تركية", price: 3.00, active: true },
    { id: 20, name: "سيخ ليه بلدي", price: 2.00, active: true },

    // الساندويشات والمقبلات
    { id: 21, name: "ساندويش شقف", price: 1.60, active: true },
    { id: 22, name: "ساندويش كباب", price: 1.25, active: true },
    { id: 23, name: "ساندويش شيش", price: 1.00, active: true },
    { id: 24, name: "عرايس", price: 0.50, active: true },
    { id: 25, name: "رغيف محمره", price: 0.35, active: true },

    // ======================
    // 3. قسم الشاورما والمقبلات الجانبية
    // ======================
    { id: 26, name: "ساندويش شاورما صغير", price: 0.60, active: true },
    { id: 27, name: "ساندويش شاورما كبير", price: 1.10, active: true },
    { id: 28, name: "وجبة شاورما عادي", price: 2.00, active: true },
    { id: 29, name: "وجبة شاورما سوبر", price: 2.50, active: true },
    { id: 30, name: "وجبة شاورما دبل", price: 3.00, active: true },
    { id: 31, name: "وجبة شاورما تريبل", price: 4.00, active: true },
    { id: 32, name: "وجبة شاورما حليبي", price: 4.00, active: true },
    { id: 33, name: "وجبة شاورما إيطالي", price: 4.00, active: true },
    { id: 34, name: "وجبة شاورما توفير (4 سوبر + بطاطا + مايونيز + مخلل + لتر بيجسي)", price: 7.00, active: true },
    { id: 35, name: "وجبة شاورما عائلية (7 سوبر + بطاطا + 2 مايونيز + مخلل + 2 لتر بيجسي)", price: 11.00, active: true },
    { id: 36, name: "وجبة شاورما العملاق (10 سوبر + بطاطا + 3 مايونيز + 3 مخلل + 3 لتر بيجسي)", price: 16.00, active: true },

    // الإضافات والعلب
    { id: 37, name: "وجبة بطاطا صغير", price: 0.50, active: true },
    { id: 38, name: "علبة بطاطا كبير", price: 1.00, active: true },
    { id: 39, name: "علبة مايونيز", price: 0.50, active: true },
    { id: 40, name: "علبة مخلل", price: 0.50, active: true },

    // ======================
    // 4. قسم الكريسبي
    // ======================
    { id: 41, name: "كريسبي 5 قطع", price: 3.75, active: true },
    { id: 42, name: "كريسبي 10 قطع", price: 7.50, active: true },
    { id: 43, name: "كريسبي 20 قطعة", price: 15.00, active: true },

    // ======================
    // 5. قسم البروستد
    // ======================
    { id: 44, name: "وجبة بروستد 4 قطع (4 قطع + بطاطا + مايونيز + مخلل + سلطة + كولا صغير)", price: 3.50, active: true },
    { id: 45, name: "وجبة بروستد 8 قطع (6 قطع + بطاطا + 2 مايونيز + 2 مخلل + 2 سلطة + كولا كول)", price: 6.50, active: true },
    { id: 46, name: "وجبة بروستد 12 قطعة (12 قطعة + بطاطا + 2 مايونيز + 3 مخلل + 2 سلطة + كولتر كول)", price: 9.50, active: true },
    { id: 47, name: "وجبة بروستد 16 قطعة (16 قطعة + بطاطا + 4 مايونيز + 3 مخلل + 3 سلطة + 2لتر كولا)", price: 12.50, active: true },
    { id: 48, name: "وجبة بروستد 24 قطعة (24 قطعة + بطاطا + مايونيز + مخلل + سلطة + 2لتر كول)", price: 18.50, active: true },

    // ======================
    // 6. قسم وجبات المكس
    // ======================
    { id: 49, name: "وجبة مكس 1 شاورما + 1 زنجر", price: 3.50, active: true },
    { id: 50, name: "وجبة مكس دبل 2 شاورما + 1 زنجر", price: 4.50, active: true },
    { id: 51, name: "وجبة مكس تربل 1 شاورما + 2 زنجر", price: 4.75, active: true },
    { id: 52, name: "وجبة مكس عائلي 4 شاورما + 3 زنجر", price: 12.75, active: true },
    { id: 53, name: "وجبة مكس عملاق 5 شاورما + 5 زنجر", price: 18.75, active: true },
    { id: 54, name: "وجبة ريزو (رز + زنجر)", price: 2.25, active: true },
    { id: 55, name: "وجبة بطاطا كريزي", price: 2.25, active: true },

    // ======================
    // 7. قسم الأرز ودجاج الشواية
    // ======================
    { id: 56, name: "سدر أرز (على نصف دجاجة + 2 علبة لبن + 2 صوص)", price: 5.00, active: true },
    { id: 57, name: "سدر أرز (على دجاجة + 2 علبة لبن + 2 صوص)", price: 7.50, active: true },
    { id: 58, name: "سدر أرز (على دجاجة ونصف + 4 علبة لبن + 4 صوص)", price: 11.00, active: true },
    { id: 59, name: "سدر أرز (على دجاجتين + 4 علبة لبن + 4 صوص)", price: 14.00, active: true },
    { id: 60, name: "سدر أرز (على دجاجتين ونص + 5 علبة لبن + 5 صوص)", price: 17.00, active: true },
    { id: 61, name: "سدر أرز (على دجاجات 3 + 6 علبة لبن + 6 صوص)", price: 20.00, active: true },

    // دجاج الشواية
    { id: 62, name: "وجبة أرز (منسف/كبسة/أوزي/مندي) على نصف دجاجة + لبن + صوص", price: 3.50, active: true },
    { id: 63, name: "وجبة نص دجاجة شواية (نص دجاجة + بطاطا + مايونيز + مخلل)", price: 3.00, active: true },
    { id: 64, name: "وجبة دجاجة شواية (دجاجة + بطاطا + مايونيز + مخلل)", price: 5.00, active: true }
];

// ============================================
// دالة تعبئة القائمة المنسدلة (مع تصفية الأصناف النشطة فقط)
// ============================================
function populateMealSelect() {
    const select = document.getElementById('mealSelect');
    if (!select) return;

    select.innerHTML = '<option value="">-- اختر الوجبة --</option>';

    // ✅ عرض الأصناف النشطة فقط (active === true)
    mealsList.forEach(meal => {
        if (meal.active !== false) {
            const option = document.createElement('option');
            option.value = meal.id;
            option.textContent = `${meal.name} - (${meal.price.toFixed(2)} د.أ)`;
            select.appendChild(option);
        }
    });
}

// تشغيل الدالة فور تحميل الصفحة
document.addEventListener('DOMContentLoaded', populateMealSelect);