const noButton = document.querySelector(".no");
const yesButton = document.querySelector(".yes");
const box = document.querySelector(".box");

let clickCount = 0;

const messages = [
    "Không nha 😝",
    "Đừng bấm nữa 😂",
    "Bạn chắc chưa? 🤔",
    "Suy nghĩ lại đi 🥺",
    "Không được đâu 😆",
    "Thử lại xem 😜",
    "Sắp hết đường chạy rồi 🤭",
    "Lần cuối nha 😳"
];

function goToResultPage() {
    window.location.href = "result.html";
}

function moveNoButton(speed = 0.25) {
    const padding = 20;

    const maxX = window.innerWidth - noButton.offsetWidth - padding;
    const maxY = window.innerHeight - noButton.offsetHeight - padding;

    const randomX = Math.floor(
        Math.random() * Math.max(maxX, 1)
    );

    const randomY = Math.floor(
        Math.random() * Math.max(maxY, 1)
    );

    noButton.style.position = "fixed";
    noButton.style.left = randomX + "px";
    noButton.style.top = randomY + "px";
    noButton.style.zIndex = "999";
    noButton.style.transition = `all ${speed}s ease`;
}

function resetEffects() {
    noButton.classList.remove(
        "shake",
        "shake-strong",
        "grow",
        "rotate"
    );
}

function applyEffectByClick() {
    resetEffects();

    if (clickCount === 1) {
        noButton.style.background = "#ff4d88";
        noButton.style.color = "white";
    }

    if (clickCount === 2) {
        noButton.style.background = "#ff1f6d";
        noButton.style.color = "white";
        noButton.style.boxShadow =
            "0 0 18px rgba(255, 31, 109, 0.55)";
    }

    if (clickCount === 3) {
        noButton.style.background = "#e60046";
        noButton.style.color = "white";
        noButton.style.boxShadow =
            "0 0 24px rgba(230, 0, 70, 0.65)";
    }

    if (clickCount === 4) {
        noButton.classList.add("shake");
    }

    if (clickCount === 5) {
        noButton.classList.add("grow");
    }

    if (clickCount === 6) {
        noButton.classList.add("rotate");
    }

    if (clickCount === 7) {
        noButton.classList.add("shake-strong");
    }

    if (clickCount === 8) {
        noButton.style.background = "#b30038";
        noButton.style.color = "white";
        moveNoButton(0.08);
        return;
    }

    moveNoButton(0.25);
}

function showFinalButton() {
    box.innerHTML = `
        <h1>🥰</h1>
        <h2>Em hết lựa chọn rồi nha ❤️</h2>
        <p>Chỉ còn một đáp án thôi đó 💕</p>

        <button id="finalButton" class="final-button">
            Em đồng ý 💖
        </button>
    `;

    const finalButton =
        document.getElementById("finalButton");

    finalButton.addEventListener(
        "click",
        goToResultPage
    );
}

/* Nút Đồng ý chuyển trang ngay */
yesButton.addEventListener(
    "click",
    goToResultPage
);

/* Nút Không đồng ý */
noButton.addEventListener("click", function () {
    clickCount++;

    /* Ẩn nút Đồng ý ngay từ lần đầu */
    yesButton.style.display = "none";

    if (clickCount < 9) {
        noButton.innerText =
            messages[clickCount - 1];

        applyEffectByClick();
        return;
    }

    showFinalButton();
});