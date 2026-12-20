// script.js - تحقق من فورم صفحة "اتصل بنا"

// 1) نجلب الفورم من الصفحة (DOM): نبحث عن العنصر الذي id الخاص به contact-form
const form = document.getElementById("contact-form");

// الملف يُحمَّل في صفحة contact فقط، لكن هذا الشرط يمنع الأخطاء إذا لم يوجد الفورم
if (form) {
  const status = document.getElementById("form-status");

  // دالة تكتب رسالة الخطأ تحت الحقل المطلوب (أو تمسحها إذا كانت الرسالة فارغة)
  function setError(fieldId, message) {
    document.getElementById(fieldId + "-error").textContent = message;
  }

  // 2) نستمع لحدث الإرسال (submit)
  form.addEventListener("submit", function (event) {
    // نمنع الإرسال الافتراضي (إعادة تحميل الصفحة) لأن عندنا فحص أولاً
    event.preventDefault();

    // نقرأ القيم ونحذف الفراغات من أول النص وآخره بـ trim()
    const name = form.elements["name"].value.trim();
    const email = form.elements["email"].value.trim();
    const subject = form.elements["subject"].value.trim();
    const message = form.elements["message"].value.trim();

    let valid = true;          // نفترض أن كل شيء صحيح ثم نغيّرها عند أي خطأ
    status.textContent = "";   // نمسح رسالة النجاح القديمة

    // نمط بسيط للبريد: نص@نص.نص
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name === "") {
      setError("name", "الرجاء كتابة الاسم.");
      valid = false;
    } else {
      setError("name", "");
    }

    if (!emailPattern.test(email)) {
      setError("email", "الرجاء كتابة بريد إلكتروني صحيح.");
      valid = false;
    } else {
      setError("email", "");
    }

    if (subject === "") {
      setError("subject", "الرجاء كتابة الموضوع.");
      valid = false;
    } else {
      setError("subject", "");
    }

    if (message.length < 10) {
      setError("message", "الرسالة قصيرة، اكتب 10 أحرف على الأقل.");
      valid = false;
    } else {
      setError("message", "");
    }

    // 3) إذا كل الحقول صحيحة: نعرض رسالة نجاح ونفرّغ الفورم
    // (لا يوجد خادم، فالرسالة لا تُرسل فعلياً، هذا عرض توضيحي للمشروع)
    if (valid) {
      status.textContent = "شكراً لك! تم استلام رسالتك (عرض توضيحي).";
      form.reset();
    }
  });
}
