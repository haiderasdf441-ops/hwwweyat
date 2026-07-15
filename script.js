// تفعيل الضغط على المربع لفتح اختيار الملفات
function triggerUpload(slot) {
    const fileInput = slot.querySelector('input[type="file"]');
    fileInput.click();
}

// معالجة الصورة المرفوعة وعرضها داخل الكارت المختار
function previewImage(event, inputElement) {
    event.stopPropagation();
    const file = inputElement.files[0];
    if (file) {
        const reader = new FileReader();
        const slot = inputElement.parentElement;
        const img = slot.querySelector('.preview-img');
        const placeholder = slot.querySelector('.slot-placeholder');

        reader.onload = function(e) {
            img.src = e.target.result;
            img.style.display = 'block';
            placeholder.style.display = 'none';
        }
        reader.readAsDataURL(file);
    }
}

// حذف صورة معينة من كارت محدد وإرجاع النص التوضيحي
function deleteImage(event, buttonElement) {
    event.stopPropagation();
    const slot = buttonElement.parentElement;
    const img = slot.querySelector('.preview-img');
    const placeholder = slot.querySelector('.slot-placeholder');
    const fileInput = slot.querySelector('input[type="file"]');

    img.src = '';
    img.style.display = 'none';
    placeholder.style.display = 'block';
    fileInput.value = '';
}

// تفريغ كافة الهويات في الصفحة دفعة واحدة بعد التأكيد
function clearAll() {
    if (confirm("هل أنت متأكد من رغبتك في تفريغ الصفحة بالكامل؟")) {
        const slots = document.querySelectorAll('.card-slot');
        slots.forEach(slot => {
            const img = slot.querySelector('.preview-img');
            const placeholder = slot.querySelector('.slot-placeholder');
            const fileInput = slot.querySelector('input[type="file"]');

            img.src = '';
            img.style.display = 'none';
            placeholder.style.display = 'block';
            fileInput.value = '';
        });
    }
}

// دالة تنزيل الصفحة كملف PDF بمقاسات A4 دقيقة
function downloadPDF() {
    const element = document.getElementById('printable-area');
    
    // إضافة كلاس الإخفاء المؤقت للأزرار والنصوص التوجيهية والحدود
    element.classList.add('exporting');
    
    const opt = {
        margin:       0,
        filename:     'hawayat-A4.pdf',
        image:        { type: 'jpeg', quality: 1.0 },
        html2canvas:  { scale: 3, useCORS: true }, // تكبير الـ Scale لضمان طباعة وتصدير نقي وعالي الجودة
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save().then(() => {
        // إرجاع العناصر والحدود بعد انتهاء الحفظ والتنزيل
        element.classList.remove('exporting');
    });
}

// دالة تنزيل الصفحة كصورة عالية الدقة بصيغة PNG
function downloadImage() {
    const element = document.getElementById('printable-area');
    
    // إضافة كلاس الإخفاء المؤقت
    element.classList.add('exporting');

    html2canvas(element, {
        scale: 3, // الحفاظ على دقة ممتازة للكروت عند تكبير الصورة
        useCORS: true,
        backgroundColor: '#ffffff'
    }).then(canvas => {
        const link = document.createElement('a');
        link.download = 'hawayat-A4.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
        
        // إزالة كلاس الإخفاء بعد اكتمال التحميل
        element.classList.remove('exporting');
    });
}