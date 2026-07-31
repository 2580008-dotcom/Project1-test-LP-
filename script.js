// HTMLの要素を取得
const greeting = document.getElementById('greeting');
const changeBtn = document.getElementById('changeBtn');

// メッセージのリスト
const messages = [
    "Hello World!",
    "こんにちは、世界！",
    "Bonjour le monde!",
    "¡Hola Mundo!",
    "Hallo Welt!"
];

let currentIndex = 0;

// ボタンがクリックされた時の処理
changeBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % messages.length;
    
    // フェードアウトさせてからテキストを変更
    greeting.style.opacity = 0;
    
    setTimeout(() => {
        greeting.textContent = messages[currentIndex];
        greeting.style.opacity = 1;
    }, 200);
});