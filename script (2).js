// عيادة سمايل — interactions
(function () {
  "use strict";

  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("siteNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }

  var form = document.getElementById("bookingForm");
  var note = document.getElementById("formNote");

  function setError(field, message) {
    var input = form.querySelector("#" + field);
    var box = form.querySelector('[data-error-for="' + field + '"]');
    if (box) { box.textContent = message || ""; }
    if (input) { input.setAttribute("aria-invalid", message ? "true" : "false"); }
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var phone = form.phone.value.replace(/\s|-/g, "");
      var service = form.service.value;
      var ok = true;

      setError("name", ""); setError("phone", ""); setError("service", "");

      if (name.length < 3) { setError("name", "اكتب الاسم كامل (٣ حروف على الأقل)."); ok = false; }
      if (!/^(\+?20)?0?1[0-2,5]\d{8}$/.test(phone)) { setError("phone", "رقم الموبايل مش مظبوط، اكتبه بالشكل 01xxxxxxxxx."); ok = false; }
      if (!service) { setError("service", "اختار الخدمة المطلوبة."); ok = false; }

      if (!ok) {
        note.textContent = "راجع الحقول المعلَّمة بالأحمر.";
        note.classList.add("is-error");
        return;
      }

      // نموذج تجريبي: مفيش سيرفر، فبنعرض رسالة نجاح وبس.
      var message = "طلب حجز جديد%0Aالاسم: " + encodeURIComponent(name) +
                    "%0Aالموبايل: " + encodeURIComponent(phone) +
                    "%0Aالخدمة: " + encodeURIComponent(service) +
                    "%0Aالوقت: " + encodeURIComponent(form.time.value);
      note.classList.remove("is-error");
      note.innerHTML = 'تم استلام طلبك يا ' + name.split(" ")[0] + '. في نسخة حقيقية الطلب بيوصل للعيادة على واتساب فورًا — <a href="https://wa.me/201000000000?text=' + message + '" target="_blank" rel="noopener">اضغط هنا لإرساله على واتساب</a>.';
      form.reset();
    });
  }

  var year = document.getElementById("year");
  if (year) { year.textContent = new Date().getFullYear(); }
})();
