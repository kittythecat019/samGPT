
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>SamGPT</title>

<style>

* {
    box-sizing: border-box;
}

html, body {
    width: 100%;
    height: 100%;
    margin: 0;
}

body {
    font-family: Arial, sans-serif;
    background: #79558f;
    color: white;
    overflow: hidden;
}

.chat-app {
    height: 100dvh;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background: #79558f;
}

/* HEADER NHỎ HƠN */

.top-area {
    height: 58px;
    flex-shrink: 0;
    background: #4b2d66;
    display: flex;
    justify-content: center;
    align-items: center;
}

.avatar-large {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    overflow: hidden;
    border: 2px solid #38234b;
}

/* TITLE */

.title-bar {
    height: 65px;
    flex-shrink: 0;
    background: #54218f;
    display: flex;
    justify-content: center;
    align-items: center;
    border-bottom: 1px solid #38145e;
}

.title-bar h1 {
    font-size: 25px;
    font-weight: 800;
    margin: 0;
}

/* AVATAR */

.avatar-image {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: contain;
    border-radius: 50%;
}

/* CHAT AREA */

.messages {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 18px 22px;
    display: flex;
    flex-direction: column;
    gap: 12px;

    scrollbar-width: none;
    -ms-overflow-style: none;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior-y: contain;
}

.messages::-webkit-scrollbar {
    display: none;
}

/* MESSAGE */

.message-row {
    display: flex;
    align-items: flex-end;
    gap: 9px;
    max-width: 100%;
}

.message-row.user {
    justify-content: flex-end;
}

/* AVATAR NHỎ */

.avatar-small {
    width: 34px;
    height: 34px;
    flex-shrink: 0;
    border-radius: 50%;
    overflow: hidden;
    background: #79558f;
    border: 1px solid #59376e;
}

/* BUBBLE */

.bubble {
    max-width: 78%;
    padding: 11px 16px;
    background: #bd72ef;
    color: white;
    font-size: 17px;
    line-height: 1.4;
    border-radius: 19px 19px 19px 4px;
    overflow-wrap: anywhere;
}

.user .bubble {
    background: #6330a0;
    border-radius: 19px 19px 4px 19px;
}

/* TYPING */

.typing .bubble {
    opacity: 0.8;
    animation: typingPulse 1s infinite alternate;
    font-style: italic;
}

@keyframes typingPulse {
    from {
        opacity: 0.45;
    }
    to {
        opacity: 1;
    }
}

/* INPUT */

.composer {
    min-height: 70px;
    flex-shrink: 0;
    padding: 10px 14px;
    display: flex;
    align-items: center;
    gap: 10px;
    background: #482266;
    border-top: 1px solid #a66acb;
}

.composer input {
    flex: 1;
    min-width: 0;
    height: 46px;
    border: none;
    outline: none;
    border-radius: 30px;
    padding: 0 18px;
    font-size: 16px;
}

.composer button {
    height: 46px;
    min-width: 75px;
    padding: 0 17px;
    border: none;
    border-radius: 30px;
    background: #8d28e8;
    color: white;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
}

.composer button:hover {
    filter: brightness(1.1);
}

.composer button:active {
    transform: scale(.96);
}

/* MOBILE */

@media(max-width: 600px) {
    .top-area {
        height: 48px;
    }

    .avatar-large {
        width: 40px;
        height: 40px;
    }

    .title-bar {
        height: 54px;
    }

    .title-bar h1 {
        font-size: 22px;
    }

    .messages {
        padding: 14px 11px;
        gap: 10px;
    }

    .avatar-small {
        width: 29px;
        height: 29px;
    }

    .bubble {
        font-size: 15px;
        padding: 9px 13px;
    }

    .composer {
        min-height: 62px;
        padding: 8px 10px;
        gap: 8px;
    }

    .composer input {
        height: 43px;
        font-size: 15px;
        padding: 0 14px;
    }

    .composer button {
        min-width: 65px;
        height: 43px;
        font-size: 14px;
        padding: 0 12px;
    }
}

</style>
</head>

<body>

<div class="chat-app">

    <!-- AVATAR HEADER -->
    <div class="top-area">
        <div class="avatar-large">
            <img
                class="avatar-image"
                src="AVATAR_DATA_URI"
                alt="SamGPT"
            >
        </div>
    </div>

    <!-- TITLE -->
    <header class="title-bar">
        <h1>SamGPT</h1>
    </header>

    <!-- MESSAGES -->
    <section class="messages" id="messages">

        <div class="message-row">

            <div class="avatar-small">
                <img
                    class="avatar-image"
                    src="AVATAR_DATA_URI"
                    alt="SamGPT"
                >
            </div>

            <div class="bubble">
                Hey It's me SamGPT, ask me anything :3
            </div>

        </div>

    </section>

    <!-- INPUT -->
    <form class="composer" id="chatForm">

        <input
            id="messageInput"
            type="text"
            placeholder="Type a message..."
            autocomplete="off"
        >

        <button type="submit">Send</button>

    </form>

</div>

<script>

const form = document.getElementById('chatForm');
const input = document.getElementById('messageInput');
const messages = document.getElementById('messages');

let meowCount = 0;
let isReplying = false;

// Tạo avatar bot
function createAvatar() {

    const avatar = document.createElement('div');
    avatar.className = 'avatar-small';

    const image = document.createElement('img');

    image.className = 'avatar-image';
    image.src = 'AVATAR_DATA_URI';
    image.alt = 'SamGPT';

    avatar.appendChild(image);

    return avatar;
}

// Thêm tin nhắn
function addMessage(text, fromUser = false) {

    const row = document.createElement('div');

    row.className = 'message-row' +
        (fromUser ? ' user' : '');

    if (!fromUser) {
        row.appendChild(createAvatar());
    }

    const bubble = document.createElement('div');

    bubble.className = 'bubble';
    bubble.textContent = text;

    row.appendChild(bubble);

    messages.appendChild(row);

    // Tự cuộn xuống cuối
    messages.scrollTo({
        top: messages.scrollHeight,
        behavior: 'smooth'
    });

    return row;
}

// SamGPT trả lời
function samGPTReply() {

    if (isReplying) return;

    isReplying = true;

    // Hiện trạng thái đang meow
    const typing = addMessage(
        'SamGPT is meowing...'
    );

    typing.classList.add('typing');

    // Chờ ngẫu nhiên 1,2 - 2,3 giây
    const delay = 300 + Math.random() * 400;

    setTimeout(() => {

        // Xóa trạng thái chờ
        typing.remove();

        meowCount++;

        let reply;

        // Mỗi 4 lần trả lời
        if (meowCount % 4 === 0) {

            reply = 'hmmm...meow';

        } else {

            reply = 'meow...';

        }

        addMessage(reply);

        isReplying = false;

    }, delay);
}

// Gửi tin nhắn
form.addEventListener('submit', (event) => {

    event.preventDefault();

    const message = input.value.trim();

    if (!message || isReplying) return;

    addMessage(message, true);

    input.value = '';

    samGPTReply();

    input.focus();

});

</script>

</body>
</html>
