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
    "Chọn đồng ý đi mà 💖"
];

function goToResultPage() {
    window.location.href = "result.html";
}

function moveNoButton() {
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
}

function createHearts(duration) {
    const heartIcons = ["💖", "💕", "💗", "💓", "💘", "❤️"];

    const heartInterval = setInterval(function () {
        for (let i = 0; i < 4; i++) {
            const heart = document.createElement("div");

            heart.innerText =
                heartIcons[
                    Math.floor(Math.random() * heartIcons.length)
                ];

            heart.classList.add("heart");

            heart.style.left = Math.random() * 100 + "vw";

            heart.style.fontSize =
                18 + Math.random() * 30 + "px";

            heart.style.animationDuration =
                3 + Math.random() * 3 + "s";

            document.body.appendChild(heart);

            setTimeout(function () {
                heart.remove();
            }, 6500);
        }
    }, 250);

    setTimeout(function () {
        clearInterval(heartInterval);
    }, duration);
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

    finalButton.addEventListener("click", goToResultPage);
}

/* Vừa vào trang đầu, trái tim bay trong 5 giây */
window.addEventListener("load", function () {
    createHearts(5000);
});

/* Nút Đồng ý chuyển trang ngay */
yesButton.addEventListener("click", goToResultPage);

/* Nút Không đồng ý */
noButton.addEventListener("click", function () {
    clickCount++;

    if (clickCount < 9) {
        noButton.innerText = messages[clickCount - 1];
        moveNoButton();
        return;
    }

    showFinalButton();
});