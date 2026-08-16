// مصفوفة لتخزين الطلبات داخل السلة
let cart = [];

// دالة لإضافة طلب يدوي (اللي ضاغط عليها زر "إضافة للطلب")
function addManualOrder() {
    const select = document.getElementById('mealSelect');
    const quantityInput = document.getElementById('mealQuantity');

    const mealId = parseInt(select.value);
    const quantity = parseInt(quantityInput.value);

    // التحقق من صحة الإدخال
    if (!mealId) {
        alert('الرجاء اختيار وجبة أولاً!');
        return;
    }
    if (isNaN(quantity) || quantity < 1) {
        alert('الرجاء إدخال عدد صحيح أكبر من صفر!');
        return;
    }

    // البحث عن الوجبة في قائمة mealsList (المخزنة في meals.js)
    // لازم نتأكد إنها موجودة، بنستخدم الدالة المساعدة findMealById
    const meal = findMealById(mealId);
    if (!meal) {
        alert('حدث خطأ، الوجبة غير موجودة!');
        return;
    }

    // إضافة الوجبة للسلة (مع مراعاة إذا كانت موجودة بالفعل نزيد العدد)
    const existingItem = cart.find(item => item.id === mealId);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: meal.id,
            name: meal.name,
            price: meal.price,
            quantity: quantity
        });
    }

    // تحديث واجهة السلة
    renderCart();
    updateSummary();

    // إعادة تعيين حقل العدد إلى 1
    quantityInput.value = 1;
    // اختيار أول خيار فارغ مرة أخرى (option value="")
    select.value = "";
}

// دالة مساعدة للبحث عن الوجبة حسب الـ ID (لأن mealsList موجودة في الملف الأول)
function findMealById(id) {
    // بما أن mealsList معرفة في النطاق العام (global) من meals.js
    if (typeof mealsList !== 'undefined') {
        return mealsList.find(meal => meal.id === id);
    }
    return null;
}

// دالة عرض محتويات السلة في القسم المخصص
function renderCart() {
    const cartContainer = document.getElementById('cartItems');
    if (!cartContainer) return;

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart-message">
                <p>🛒 السلة فارغة حالياً</p>
                <small>أضف بعض الوجبات اللذيذة!</small>
            </div>
        `;
        return;
    }

    let html = '<div class="cart-items-list">';
    cart.forEach((item, index) => {
        html += `
            <div class="cart-item" style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #eee; padding:10px 0;">
                <div>
                    <strong>${item.name}</strong>
                    <span style="margin-right:10px; color:#777;">x ${item.quantity}</span>
                </div>
                <div>
                    <span style="margin-left:15px;">${(item.price * item.quantity).toFixed(2)} د.أ</span>
                    <button onclick="removeItem(${index})" style="background:red; color:white; border:none; border-radius:5px; padding:5px 10px; cursor:pointer;">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    });
    html += '</div>';
    cartContainer.innerHTML = html;
}

// دالة حذف عنصر من السلة
function removeItem(index) {
    cart.splice(index, 1);
    renderCart();
    updateSummary();
}

// دالة تحديث الملخص (عدد الوجبات، المجموع، الإجمالي)
function updateSummary() {
    const totalQuantitySpan = document.getElementById('totalQuantity');
    const subtotalSpan = document.getElementById('subtotal');
    const cartTotalSpan = document.getElementById('cartTotal');

    let totalItems = 0;
    let totalPrice = 0;

    cart.forEach(item => {
        totalItems += item.quantity;
        totalPrice += item.price * item.quantity;
    });

    totalQuantitySpan.textContent = totalItems;
    subtotalSpan.textContent = totalPrice.toFixed(2) + ' د.أ';
    cartTotalSpan.textContent = totalPrice.toFixed(2) + ' د.أ';

    // تحديث العدد الصغير جنب أيقونة السلة في الهيدر (اختياري)
    const cartCountSpan = document.getElementById('cartCount');
    if (cartCountSpan) {
        cartCountSpan.textContent = totalItems;
    }
}

// دالة إتمام الطلب
function checkout() {
    if (cart.length === 0) {
        alert('سلة المشتريات فارغة! أضف بعض الوجبات أولاً.');
        return;
    }

    // حساب المجموع الكلي
    let total = 0;
    cart.forEach(item => total += item.price * item.quantity);

    // عرض رسالة تأكيد (هنا تقدر تعدل الكود عشان يرسل الطلب لخادم أو يعرض نافذة منبثقة)
    const confirmMessage = `✅ تم إتمام طلبك بنجاح!\nعدد الوجبات: ${cart.reduce((sum, i) => sum + i.quantity, 0)}\nالإجمالي: ${total.toFixed(2)} د.أ\n\nشكراً لتسوقك من مطعم Othman Orders!`;
    alert(confirmMessage);

    // تفريغ السلة بعد الطلب
    cart = [];
    renderCart();
    updateSummary();
}

// تحديث السلة والملخص فور تحميل الصفحة (للتأكد من أنها فاضية)
document.addEventListener('DOMContentLoaded', function() {
    renderCart();
    updateSummary();
});