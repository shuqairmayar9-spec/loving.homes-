// عند تحميل كل محتوى الصفحة بالكامل
window.addEventListener("load", function(){
    // إضافة صنف CSS 'show' إلى الجسم لجعل الصفحة تظهر مع أي تأثير دخول (مثلاً fade-in)
    document.body.classList.add("show");
});

// تطبيق تأثير خروج عند الضغط على أي رابط
document.querySelectorAll("a").forEach(link => {
    // لكل رابط في الصفحة، نضيف مستمع حدث للنقر
    link.addEventListener("click", function(e){
        // الحصول على الرابط الهدف من الخاصية href
        const target = this.getAttribute("href");

        // إذا كان الرابط موجود وليس مجرد رابط داخلي (لا يبدأ بـ #)
        if(target && !target.startsWith("#")){
            e.preventDefault(); // منع الانتقال الفوري للصفحة

            // إزالة صنف 'show' لإظهار تأثير الخروج (مثلاً fade-out)
            document.body.classList.remove("show");

            // بعد نصف ثانية (500 مللي ثانية) ننقل المستخدم للرابط الهدف
            setTimeout(()=>{
                window.location.href = target;
            },500);
        }
    });
});