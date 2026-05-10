const form = document.getElementById("bookingForm");
const dateInput = document.getElementById("date");
const doctorSelect = document.getElementById("doctor");
const modal = document.getElementById("modal");
const modalText = document.getElementById("modalText");

const doctorDays = {
    sarah: [0, 2, 4],   // Sun, Tue, Thu
    omar: [6, 1, 2, 3, 4], // Sat-Wed
    nour: [1, 3],       // Mon, Wed
    karim: [0, 1, 2],    // Sun, Mon, Tue
    amira: [6, 2, 4],    // Sat, Tue, Thu
    tarek: [1, 4]        // Mon, Thu
};

// وظيفة للتحقق من توافق يوم الطبيب مع التاريخ المختار
// function checkDoctorDate() {
//     const doctor = doctorSelect.value;
//     const dateValue = dateInput.value;

//     if (!doctor || !dateValue) return;

//     const date = new Date(dateValue);
//     const day = date.getDay(); // 0 (Sun) to 6 (Sat)

//     // منع الحجز في يوم الجمعة (Friday = 5)
//     if (day === 5) {
//         alert("❌ Friday is a weekend! Please choose another day.");
//         dateInput.value = "";
//         return;
//     }

//     const allowed = doctorDays[doctor];
//     if (allowed && !allowed.includes(day)) {
//         alert("❌ This doctor is not available on the selected day. Please check the schedule table.");
//         dateInput.value = "";
//     }
// }

// doctorSelect.addEventListener("change", checkDoctorDate);
// dateInput.addEventListener("change", checkDoctorDate);

// التعامل مع تقديم النموذج
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const doctorName = doctorSelect.options[doctorSelect.selectedIndex].text;
    const time = document.querySelector('input[name="time"]:checked');
    const date = dateInput.value;

    if (!time) {
        alert("Please select a time slot!");
        return;
    }

    // حفظ في LocalStorage
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    bookings.push({ name, email, doctor: doctorName, date, time: time.value });
    localStorage.setItem("bookings", JSON.stringify(bookings));

    // عرض المودال
    modalText.innerText = `Name: ${name}\nDoctor: ${doctorName}\nDate: ${date}\nTime: ${time.value}`;
    modal.style.display = "flex";

    form.reset();
});

function closeModal() {
    modal.style.display = "none";
}