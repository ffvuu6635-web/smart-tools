document.getElementById("generate").addEventListener("click", function() {
    const length = document.getElementById("length").value;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
    let password = "";

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }

    document.getElementById("password").value = password;
});

document.getElementById("copy").addEventListener("click", function() {
    const passwordField = document.getElementById("password");
    passwordField.select();
    document.execCommand("copy");
    alert("تم نسخ كلمة المرور!");
});

// 🌙 التبديل بين الوضع العادي والليلي
const toggleBtn = document.getElementById("theme-toggle");
toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    // تحديث النص حسب الوضع
    if (document.body.classList.contains("dark-mode")) {
        toggleBtn.textContent = "☀️ الوضع النهاري";
    } else {
        toggleBtn.textContent = "🌙 الوضع الليلي";
    }
});