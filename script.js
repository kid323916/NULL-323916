const translations = {
  en: {
    status:"ARCHIVE ONLINE", eyebrow:"PERSONAL ARCHIVE / UNKNOWN AUTHOR",
    intro:"A collection of recovered fragments. The author is unknown. The documents are incomplete.",
    enter:"ENTER ARCHIVE", indexLabel:"INDEX", archiveTitle:"Recovered documents",
    available:"AVAILABLE", locked:"LOCKED", firstDesc:"The first fragment. Read what remains at the edges.",
    secondDesc:"A damaged copy. Access follows the first answer.", openFile:"OPEN FILE",
    lockedButton:"ACCESS DENIED", aboutLabel:"ABOUT THIS ARCHIVE",
    aboutText:"I leave fragments. You decide what they mean.",
    footer:"FICTIONAL PUZZLE PROJECT · NO REAL-WORLD TASKS",
    chapter1Note:"The beginning is not the beginning.",
    edgeHint:"The edges remember what the center forgets.",
    answerLabel1:"ENTER THE WORD", submit:"SUBMIT",
    chapter2Note:"A recovered copy. Some characters were damaged.",
    numberHint:"Hint: A = 01, B = 02 … Z = 26. Zero separates words. Check the damaged letters.",
    answerLabel2:"ENTER THE RESTORED MESSAGE",
    complete:"FRAGMENT RESTORED. MORE WILL FOLLOW."
  },
  ru: {
    status:"АРХИВ В СЕТИ", eyebrow:"ЛИЧНЫЙ АРХИВ / НЕИЗВЕСТНЫЙ АВТОР",
    intro:"Коллекция восстановленных фрагментов. Автор неизвестен. Документы неполны.",
    enter:"ВОЙТИ В АРХИВ", indexLabel:"УКАЗАТЕЛЬ", archiveTitle:"Восстановленные документы",
    available:"ДОСТУПЕН", locked:"ЗАКРЫТ", firstDesc:"Первый фрагмент. Прочитай то, что осталось по краям.",
    secondDesc:"Повреждённая копия. Доступ откроется после первого ответа.", openFile:"ОТКРЫТЬ ФАЙЛ",
    lockedButton:"ДОСТУП ЗАКРЫТ", aboutLabel:"ОБ ЭТОМ АРХИВЕ",
    aboutText:"Я оставляю фрагменты. Ты решаешь, что они значат.",
    footer:"ВЫМЫШЛЕННЫЙ ПРОЕКТ-ЗАГАДКА · БЕЗ ЗАДАНИЙ В РЕАЛЬНОМ МИРЕ",
    chapter1Note:"Начало — это не начало.",
    edgeHint:"Края помнят то, что забывает центр.",
    answerLabel1:"ВВЕДИ СЛОВО", submit:"ОТПРАВИТЬ",
    chapter2Note:"Восстановленная копия. Некоторые символы повреждены.",
    numberHint:"Подсказка: A = 01, B = 02 … Z = 26. Ноль разделяет слова. Проверь повреждённые буквы.",
    answerLabel2:"ВВЕДИ ВОССТАНОВЛЕННОЕ СООБЩЕНИЕ",
    complete:"ФРАГМЕНТ ВОССТАНОВЛЕН. ПРОДОЛЖЕНИЕ СЛЕДУЕТ."
  }
};
let language = "en";
const $ = (id) => document.getElementById(id);
function setLanguage(next) {
  language = next;
  document.documentElement.lang = next;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[next][key]) el.textContent = translations[next][key];
  });
  $("langToggle").textContent = next === "en" ? "RU" : "EN";
}
$("langToggle").addEventListener("click", () => setLanguage(language === "en" ? "ru" : "en"));

const dialog = $("puzzleDialog");
document.querySelectorAll("[data-open='chapter1']").forEach(btn => btn.addEventListener("click", () => {
  $("chapter1").classList.remove("hidden");
  $("chapter2").classList.add("hidden");
  dialog.showModal();
}));
$("openFile2").addEventListener("click", () => {
  if (!$("openFile2").disabled) {
    $("chapter1").classList.add("hidden");
    $("chapter2").classList.remove("hidden");
    dialog.showModal();
  }
});
$("submit1").addEventListener("click", () => {
  const answer = $("answer1").value.trim().toUpperCase();
  if (answer === "NULL") {
    $("feedback1").textContent = language === "en" ? "WORD ACCEPTED. FILE 0002 UNLOCKED." : "СЛОВО ПРИНЯТО. ФАЙЛ 0002 ОТКРЫТ.";
    $("file2Card").classList.remove("locked");
    $("file2State").textContent = language === "en" ? "AVAILABLE" : "ДОСТУПЕН";
    $("openFile2").disabled = false;
    $("openFile2").querySelector("span").textContent = language === "en" ? "OPEN FILE" : "ОТКРЫТЬ ФАЙЛ";
    $("openFile2").querySelector("b").textContent = "↗";
  } else {
    $("feedback1").textContent = language === "en" ? "NO MATCH. LOOK AT THE EDGES." : "СОВПАДЕНИЙ НЕТ. ПОСМОТРИ НА КРАЯ.";
  }
});
$("submit2").addEventListener("click", () => {
  const answer = $("answer2").value.trim().toUpperCase().replace(/[^A-Z]/g, "");
  if (answer === "THEARCHIVEISTHEKEY") {
    $("feedback2").textContent = language === "en" ? "RESTORATION ACCEPTED." : "ВОССТАНОВЛЕНИЕ ПРИНЯТО.";
    $("completion").classList.remove("hidden");
  } else {
    $("feedback2").textContent = language === "en" ? "DAMAGED MESSAGE. RESTORE THE LETTERS, NOT JUST THE NUMBERS." : "СООБЩЕНИЕ ПОВРЕЖДЕНО. ВОССТАНОВИ БУКВЫ, А НЕ ТОЛЬКО ЧИСЛА.";
  }
});
$("answer1").addEventListener("keydown", e => { if (e.key === "Enter") $("submit1").click(); });
$("answer2").addEventListener("keydown", e => { if (e.key === "Enter") $("submit2").click(); });
setLanguage("en");
