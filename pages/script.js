// ينتظر حتى يتم تحميل كل محتوى الصفحة قبل تنفيذ أي كود
document.addEventListener("DOMContentLoaded", function() {

    // الحصول على النموذج باستخدام معرفه 'bookingForm'
    const form = document.getElementById('bookingForm');

    // التأكد من أن النموذج موجود على الصفحة (لتجنب الأخطاء)
    if(form) {

        // إضافة مستمع حدث عند محاولة إرسال النموذج
        form.addEventListener('submit', function(e) {

            // منع السلوك الافتراضي للنموذج (وهو إعادة تحميل الصفحة)
            e.preventDefault();

            // الحصول على قيمة اسم المستخدم من حقل الإدخال الذي له المعرف 'name'
            const name = document.getElementById('name').value;

            // عرض رسالة تأكيد للمستخدم تحتوي على الاسم الذي أدخله
            alert(`شكرًا ${name}! تم إرسال طلب الحجز. سنتواصل معك قريبًا.`);

            // إعادة تعيين النموذج لمسح كل الحقول بعد الإرسال
            form.reset();
        });
    }
});