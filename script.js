// حاسبة معدل الطالب
// الفكرة: بنجمع كل الدرجات ونقسمها على عدد المواد عشان نطلع المعدل

const subjectsContainer = document.getElementById("subjects");
const addSubjectBtn = document.getElementById("addSubjectBtn");
const calcBtn = document.getElementById("calcBtn");
const resultBox = document.getElementById("result");
const totalEl = document.getElementById("total");
const averageEl = document.getElementById("average");
const gradeEl = document.getElementById("grade");

let subjectCount = 0;

function addSubjectRow(name = ""){
  subjectCount++;
  const row = document.createElement("div");
  row.classList.add("subject-row");
  row.innerHTML = `
    <input type="text" class="subject-name" placeholder="اسم المادة" value="${name}">
    <input type="number" class="subject-grade" placeholder="الدرجة" min="0" max="100">
  `;
  subjectsContainer.appendChild(row);
}

function calculateAverage(){
  const grades = document.querySelectorAll(".subject-grade");
  const values = [];

  grades.forEach(input => {
    const value = Number(input.value);
    if(input.value !== "" && !isNaN(value)) values.push(value);
  });

  if(values.length === 0){
    alert("اكتب درجة مادة واحدة على الأقل");
    return;
  }

  // نستخدم reduce عشان نجمع كل القيم في المصفوفة
  const total = values.reduce((sum, grade) => sum + grade, 0);
  const average = total / values.length;

  totalEl.textContent = total;
  averageEl.textContent = average.toFixed(1);

  gradeEl.textContent = getGradeLabel(average);
  gradeEl.style.color = getGradeColor(average);

  resultBox.classList.remove("hidden");
}

function getGradeLabel(average){
  if(average >= 90) return "ممتاز 🌟";
  if(average >= 80) return "جيد جدًا 👍";
  if(average >= 65) return "جيد 🙂";
  if(average >= 50) return "مقبول";
  return "يحتاج مذاكرة أكتر 📚";
}

function getGradeColor(average){
  if(average >= 80) return "#2e9e5b";
  if(average >= 50) return "#e08e45";
  return "#c94b4b";
}

addSubjectBtn.addEventListener("click", () => addSubjectRow());
calcBtn.addEventListener("click", calculateAverage);

// نبدأ بـ 3 مواد افتراضية
addSubjectRow("الرياضيات");
addSubjectRow("العلوم");
addSubjectRow("اللغة الإنجليزية");
