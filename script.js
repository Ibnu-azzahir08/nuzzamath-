const questions = [
{
question: "FPB dari 24 dan 36 adalah ...",
options: ["6", "8", "10", "12", "18"],
answer: "12"
},
{
question: "KPK dari 6 dan 8 adalah ...",
options: ["12", "18", "24", "36", "48"],
answer: "24"
},
{
question: "Faktor dari 18 yang juga merupakan faktor dari 12 adalah ...",
options: ["5", "6", "8", "9", "12"],
answer: "6"
},
{
question: "KPK biasanya digunakan untuk masalah ...",
options: [
"Pembagian",
"Kelompok",
"Jadwal dan pertemuan",
"Pengurangan",
"Pengukuran"
],
answer: "Jadwal dan pertemuan"
},
{
question: "FPB biasanya digunakan ketika ...",
options: [
"Mencari waktu bersama",
"Membagi sama rata",
"Mencari kelipatan",
"Mencari jadwal",
"Menghitung rata-rata"
],
answer: "Membagi sama rata"
},
{
question: "Faktorisasi prima dari 36 adalah ...",
options: [
"2² × 3²",
"2³ × 3",
"2 × 18",
"3 × 12",
"6 × 6"
],
answer: "2² × 3²"
},
{
question: "Tiga bel sekolah berbunyi dengan interval berbeda: Bel A setiap 4 menit, Bel B setiap 10 menit, Bel C setiap 20 menit. Ketiga bel berbunyi bersamaan pada pukul 07.00. Mereka akan kembali berbunyi bersamaan setelah … menit.",
options: ["10", "20", "30", "40", "50"],
answer: "20"
},
{
question: "Tiga alarm berbunyi dengan interval berbeda: Alarm A setiap 2 menit, Alarm B setiap 4 menit, Alarm C setiap 8 menit. Ketiga alarm berbunyi bersamaan pada pukul 06.00. Mereka akan kembali berbunyi bersamaan setelah … menit.",
options: ["4", "6", "8", "12", "16"],
answer: "8"
},
{
question: "Sebuah perusahaan X membuat paket bantuan untuk korban bencana banjir yang terdiri dari 300 masker, 450 vitamin, 600 sarung tangan. Setiap paket harus memiliki isi yang sama, tidak menyisakan barang,dan jumlah masker dalam tiap paket harus 20 buah. Jumlah paket yang dapat dibuat adalah …",
options: ["10", "12", "15", "20", "25"],
answer: "15"
},
{
question: "Jika lampu A menyala tiap 3 detik dan lampu B tiap 4 detik, maka keduanya menyala bersama lagi setelah ...",
options: [
"6 detik",
"8 detik",
"10 detik",
"12 detik",
"15 detik"
],
answer: "12 detik"
}
];

const quizContainer = document.getElementById("quiz-container");

questions.forEach((q, index) => {

const questionBox = document.createElement("div");
questionBox.classList.add("question-box");

questionBox.innerHTML = `
<h3>${index + 1}. ${q.question}</h3>

${q.options.map(option => `
<div class="option">
<label>
<input type="radio" name="question${index}" value="${option}">
<span>${option}</span>
</label>
</div>
`).join("")}
`;

quizContainer.appendChild(questionBox);

});

document.getElementById("submit-btn").addEventListener("click", () => {

let score = 0;

questions.forEach((q, index) => {

const selected = document.querySelector(`input[name="question${index}"]:checked`);

const questionBox = document.querySelectorAll(".question-box")[index];

questionBox.classList.remove("correct");
questionBox.classList.remove("wrong");

if(selected){

if(selected.value === q.answer){

score++;
questionBox.classList.add("correct");

}else{

questionBox.classList.add("wrong");

}

}

});

const resultBox = document.getElementById("result-box");

resultBox.innerHTML = `
Skor Kamu: ${score} / ${questions.length}
`;

resultBox.scrollIntoView({
behavior: "smooth"
});

});
