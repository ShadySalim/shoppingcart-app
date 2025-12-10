/**
 * نظام التعافي الأسبوعي - السكريبت الرئيسي
 * وظيفة تحميل الصفحة كملف PDF
 */

// الانتظار حتى يتم تحميل الصفحة بالكامل
document.addEventListener('DOMContentLoaded', function() {
    // التأكد من تحميل الخطوط قبل تفعيل زر التحميل
    if (document.fonts) {
        document.fonts.ready.then(function() {
            initializePDFDownload();
        });
    } else {
        // في حالة عدم دعم واجهة Fonts API
        initializePDFDownload();
    }
});

/**
 * تهيئة وظيفة تحميل PDF
 */
function initializePDFDownload() {
    const downloadBtn = document.getElementById('download-pdf');
    
    if (!downloadBtn) {
        console.error('زر التحميل غير موجود');
        return;
    }

    // التحقق من توفر مكتبة html2pdf
    if (typeof html2pdf === 'undefined') {
        console.error('مكتبة html2pdf غير محملة');
        downloadBtn.textContent = 'خطأ: المكتبة غير متوفرة';
        downloadBtn.disabled = true;
        return;
    }

    // إضافة مستمع الحدث لزر التحميل
    downloadBtn.addEventListener('click', generatePDF);
}

/**
 * توليد وتحميل ملف PDF
 */
function generatePDF() {
    const downloadBtn = document.getElementById('download-pdf');
    const printContent = document.getElementById('print-content');

    if (!printContent) {
        alert('خطأ: المحتوى غير موجود');
        return;
    }

    // تغيير حالة الزر إلى التحميل
    const originalText = downloadBtn.textContent;
    downloadBtn.textContent = 'جاري التحميل...';
    downloadBtn.disabled = true;

    // إعدادات PDF
    const options = {
        margin: [15, 15, 15, 15], // بالمليمتر: أعلى، يمين، أسفل، يسار
        filename: `نظام_التعافي_الأسبوعي_${getCurrentDate()}.pdf`,
        image: { 
            type: 'jpeg', 
            quality: 0.98 
        },
        html2canvas: { 
            scale: 2, // جودة عالية
            useCORS: true,
            letterRendering: true,
            scrollY: 0,
            scrollX: 0,
            windowWidth: printContent.scrollWidth,
            windowHeight: printContent.scrollHeight
        },
        jsPDF: { 
            unit: 'mm', 
            format: 'a4', 
            orientation: 'portrait',
            compress: true
        },
        pagebreak: { 
            mode: ['avoid-all', 'css', 'legacy'],
            before: '.page-break-before',
            after: '.page-break-after',
            avoid: ['section', 'table', '.avoid-break']
        }
    };

    // توليد PDF
    html2pdf()
        .set(options)
        .from(printContent)
        .save()
        .then(function() {
            // إعادة تعيين حالة الزر
            downloadBtn.textContent = originalText;
            downloadBtn.disabled = false;
            console.log('تم تحميل PDF بنجاح');
        })
        .catch(function(error) {
            console.error('خطأ في توليد PDF:', error);
            alert('حدث خطأ أثناء توليد ملف PDF. يرجى المحاولة مرة أخرى.');
            downloadBtn.textContent = originalText;
            downloadBtn.disabled = false;
        });
}

/**
 * الحصول على التاريخ الحالي بصيغة مناسبة لاسم الملف
 * @returns {string} التاريخ بصيغة YYYY-MM-DD
 */
function getCurrentDate() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

/**
 * وظائف إضافية اختيارية للتفاعل مع الصفحة
 */

// إضافة إمكانية النقر على خانات التقييم (اختياري)
document.addEventListener('DOMContentLoaded', function() {
    const ratingBoxes = document.querySelectorAll('.rating-box');
    
    ratingBoxes.forEach(function(box) {
        box.addEventListener('click', function() {
            // إزالة التحديد من كل العناصر في نفس الصف
            const row = this.closest('.rating-row');
            const allBoxes = row.querySelectorAll('.rating-box');
            
            allBoxes.forEach(function(b) {
                b.style.backgroundColor = 'white';
                b.style.color = '#555';
            });
            
            // تحديد العنصر المنقور
            this.style.backgroundColor = '#333';
            this.style.color = 'white';
        });
    });
});

// دعم الطباعة المباشرة باستخدام Ctrl+P / Cmd+P
document.addEventListener('keydown', function(event) {
    // التحقق من Ctrl+P أو Cmd+P
    if ((event.ctrlKey || event.metaKey) && event.key === 'p') {
        event.preventDefault();
        
        // يمكن استخدام window.print() للطباعة المباشرة
        // أو generatePDF() لتحميل PDF
        window.print();
    }
});

// إضافة رسالة تأكيد عند المغادرة إذا كانت هناك بيانات (اختياري)
// يمكن تفعيل هذا إذا أردت تحذير المستخدم من فقدان البيانات
/*
let hasUnsavedData = false;

window.addEventListener('beforeunload', function(event) {
    if (hasUnsavedData) {
        event.preventDefault();
        event.returnValue = '';
        return '';
    }
});
*/

console.log('تم تحميل نظام التعافي الأسبوعي بنجاح ✓');
