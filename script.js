
// HTMLの要素を取得 (todo 要素が多くなってきたので、整理する)
const daysElement = document.getElementById("days");
const labelElement = document.getElementById("counter-label");
const messageElement = document.getElementById("counter-message");
const nameInput = document.getElementById("counter-name");
const dateInput = document.getElementById("target-date");
const saveButton = document.getElementById("save-button");
const themeSelect = document.getElementById("theme-select");
const headingElement = document.getElementById("heading-title");
const counterArea = document.querySelector(".counter-area");
const daysUnitElement = document.querySelector(".days-unit");
const memoInput = document.getElementById("counter-memo");
const memoDisplay = document.getElementById("counter-memo-display");

// 初期設定
const defaultCounter = {
  name: "クリスマス",
  date: "2026-12-25"
};

// カウンター設定を保存する
function saveCounter() {
  const name = nameInput.value.trim();
  const date = dateInput.value;

  // 入力内容を確認
  if (name === "" || date === "") {
    alert("名前と日付を入力してください。");
    return;
  }

  const counter = {
    name: name,
    date: date,
    memo: memoInput.value
  };

  // ブラウザに保存
  localStorage.setItem("dayCounter", JSON.stringify(counter));

  // カウンターを更新
  updateCountdown(counter);
}

// 残り日数を計算する
function updateCountdown(counter) {
  const now = new Date();

  const today = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );

  const targetParts = counter.date.split("-").map(Number);

  const target = new Date(
    targetParts[0],
    targetParts[1] - 1,
    targetParts[2]
  );

  const difference = target - today;
  const remainingDays = Math.round(
    difference / (1000 * 60 * 60 * 24)
  );

  // 名前を表示
  labelElement.textContent = counter.name + "まで";
  headingElement.textContent = counter.name + "まで";

  // メモを表示
  memoDisplay.textContent = counter.memo || "";

  // メモが空なら表示場所を隠す
  if (counter.memo && counter.memo.trim() !== "") {
    memoDisplay.style.display = "block";
  } else {
    memoDisplay.style.display = "none";
  }

  // 以前の状態クラスを削除
  counterArea.classList.remove(
    "stage-normal",
    "stage-medium",
    "stage-strong",
    "completed"
  );

  // 残り日数に応じて状態を変更
  if (remainingDays <= 0) {
    daysElement.textContent = "目標達成！";
    daysUnitElement.style.display = "none";
    messageElement.textContent = "おめでとう！！";
    counterArea.classList.add("completed");

  } else {
    daysElement.textContent = remainingDays;
    daysUnitElement.style.display = "inline";
    messageElement.textContent = "あと少し！！";

    if (remainingDays > 30) {
      counterArea.classList.add("stage-normal");

    } else if (remainingDays > 7) {
      counterArea.classList.add("stage-medium");

    } else {
      counterArea.classList.add("stage-strong");
    }
  }
}

// 保存済みの設定を読み込む
function loadCounter() {
  const savedData = localStorage.getItem("dayCounter");

  let counter;

  if (savedData) {
    counter = JSON.parse(savedData);
  } else {
    counter = defaultCounter;
  }

  nameInput.value = counter.name;
  dateInput.value = counter.date;
  memoInput.value = counter.memo || "";

  updateCountdown(counter);
}

// ボタンを押したときに設定を保存
saveButton.addEventListener("click", saveCounter);

// ページを開いたときに設定を読み込む
loadCounter();

// テーマをカウンターに反映する
function changeTheme() {
  const selectedTheme = themeSelect.value;

  // 以前のテーマクラスを削除
  counterArea.classList.remove(
    "normal",
    "fireworks",
    "neon",
    "fantasy",
    "pixel"
  );

  // 新しいテーマクラスを追加
  counterArea.classList.add(selectedTheme);

  // 選択したテーマをブラウザに保存
  localStorage.setItem("dayCounterTheme", selectedTheme);
}

// テーマが変更されたときの処理
themeSelect.addEventListener("change", changeTheme);

// 保存済みのテーマを読み込む
function loadTheme() {
  const savedTheme = localStorage.getItem("dayCounterTheme");

  if (savedTheme) {
    themeSelect.value = savedTheme;
  }

  changeTheme();
}

// ページを開いたときにテーマを読み込む
loadTheme();