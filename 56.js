// جهات اتصال وهمية (يمكن توسيعها)
let contacts = JSON.parse(localStorage.getItem('contacts')) || [
    { id: 1, name: 'أحمد', avatar: 'https://via.placeholder.com/40', online: true, messages: [] },
    { id: 2, name: 'فاطمة', avatar: 'https://via.placeholder.com/40', online: false, messages: [] }
];

// حفظ الجهات
function saveContacts() { localStorage.setItem('contacts', JSON.stringify(contacts)); }

// عرض قائمة المحادثات
function displayChats() {
    const chatList = document.getElementById('chat-list');
    chatList.innerHTML = '';
    contacts.forEach(contact => {
        const li = document.createElement('li');
        li.className = 'chat-item';
        li.innerHTML = `
            <img src="${contact.avatar}" class="chat-avatar">
            <div class="chat-info">
                <div class="chat-name">${contact.name}</div>
                <div class="chat-last-msg">${contact.messages.length > 0 ? contact.messages[contact.messages.length - 1].text : 'لا رسائل'}</div>
                ${contact.online ? '<span class="online">متصل</span>' : ''}
            </div>
        `;
        li.onclick = () => openChat(contact.id);
        chatList.appendChild(li);
    });
}

// فتح محادثة
let currentChatId = null;
function openChat(id) {
    currentChatId = id;
    const contact = contacts.find(c => c.id === id);
    document.getElementById('chat-header').innerHTML = `
        <img src="${contact.avatar}" class="chat-header-avatar">
        <div>
            <div>${contact.name}</div>
            <div class="online">${contact.online ? 'متصل' : 'غير متصل'}</div>
        </div>
    `;
    displayMessages(contact.messages);
    // تحديث الفئة النشطة
    document.querySelectorAll('.chat-item').forEach(item => item.classList.remove('active'));
    event.currentTarget.classList.add('active');
}

// عرض الرسائل
function displayMessages(messages) {
    const messagesDiv = document.getElementById('messages');
    messagesDiv.innerHTML = '';
    messages.forEach(msg => {
        const div = document.createElement('div');
        div.className = `message ${msg.type}`;
        div.innerHTML = `${msg.text} <div class="message-time">${msg.time}</div>`;
        messagesDiv.appendChild(div);
    });
    messagesDiv.scrollTop = messagesDiv.scrollHeight; // تمرير إلى الأسفل
}

// إرسال رسالة
function sendMessage() {
    const input = document.getElementById('message-input');
    const text = input.value.trim();
    if (!text || !currentChatId) return;
    const contact = contacts.find(c => c.id === currentChatId);
    const message = { text, type: 'sent', time: new Date().toLocaleTimeString() };
    contact.messages.push(message);
    saveContacts();
    displayMessages(contact.messages);
    input.value = '';
    // إشعار صوتي
    new Audio('https://www.soundjay.com/misc/sounds/bell-ringing-05.wav').play();
    // محاكاة رد تلقائي
    setTimeout(() => {
        const reply = { text: 'مرحبا! كيف حالك؟ 😊', type: 'received', time: new Date().toLocaleTimeString() };
        contact.messages.push(reply);
        saveContacts();
        displayMessages(contact.messages);
    }, 2000);
}

// إضافة جهة اتصال
function addContact() {
    const name = document.getElementById('new-contact-name').value.trim();
    if (!name) return;
    const newContact = {
        id: Date.now(),
        name,
        avatar: 'https://via.placeholder.com/40',
        online: false,
        messages: []
    };
    contacts.push(newContact);
    saveContacts();
    displayChats();
    document.getElementById('new-contact-name').value = '';
}

// إضافة إيموجي
function addEmoji(emoji) {
    document.getElementById('message-input').value += emoji;
    document.getElementById('emoji-picker').style.display = 'none';
}

// محاكاة WebSocket (للوقت الفعلي الحقيقي، استخدم Firebase أو Socket.io)
// مثال: إذا أردت ربط بـFirebase، أضف:
// import { initializeApp } from 'firebase/app';
// const app = initializeApp({ /* config */ });
// ثم استخدم Firestore للرسائل.

// تهيئة
document.addEventListener('DOMContentLoaded', () => {
    displayChats();
    document.getElementById('send-btn').onclick = sendMessage;
    document.getElementById('message-input').onkeypress = (e) => {
        if (e.key === 'Enter') sendMessage();
    };
    document.getElementById('add-contact-btn').onclick = addContact;
    document.getElementById('emoji-btn').onclick = () => {
        document.getElementById('emoji-picker').style.display = 'block';
    };
});