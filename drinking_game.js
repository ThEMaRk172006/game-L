// รายการคำถาม คำท้า และคำสั่งให้ดื่ม (เหมือนเดิมแต่เปลี่ยนเป็น JS Array)
const DRINKING_ACTIONS = [
    "ดื่ม 1 จิบ",
    "เลือกเพื่อน 1 คนให้ดื่ม 2 จิบ",
    "ทุกคนในวงดื่ม 1 จิบ",
    "ดื่ม 2 จิบ",
    "ดื่มให้หมดแก้ว",
    "เล่าเรื่องขำขัน ถ้าไม่ขำดื่ม 3 จิบ"
];

const TRUTHS = [
    "ความลับที่น่าอายที่สุดที่คุณเคยเก็บไว้คืออะไร?",
    "สิ่งที่คุณโกหกพ่อแม่บ่อยที่สุดคืออะไร?",
    "ใครในวงที่คุณคิดว่ามีเสน่ห์ที่สุด? (ถ้าไม่ตอบ ดื่ม 2 จิบ)",
    "สิ่งที่น่ารังเกียจที่สุดที่คุณเคยทำคืออะไร?",
    "ถ้าเลือกได้ จะเปลี่ยนอะไรในชีวิตตอนนี้?"
];

const DARES = [
    "ทำท่าทางเหมือนลิงเป็นเวลา 15 วินาที",
    "พูดชื่อตัวเองพร้อมใส่คำว่า 'สุดสวย/สุดหล่อ' ต่อท้ายทุกประโยคจนกว่าจะถึงตาถัดไป",
    "ส่งข้อความหาคนที่ 3 ในรายชื่อติดต่อของคุณว่า 'ฉันกำลังหนีตำรวจ' (ถ้าไม่ทำ ดื่ม 3 จิบ)",
    "เต้นท่าตลก ๆ ให้เพื่อน ๆ ดู 10 วินาที",
    "ดื่มน้ำเปล่าให้หมดแก้วภายใน 5 วินาที"
];

const cardBox = document.getElementById('card-box');
const cardTitle = cardBox.querySelector('h2');
const currentPlayerDisplay = document.getElementById('current-player');
const nextPlayerInput = document.getElementById('next-player-input');

// ฟังก์ชันสุ่มการ์ดและแสดงผล
function drawCard() {
    const cardTypes = ['TRUTH', 'DARE', 'DRINK'];
    const cardType = cardTypes[Math.floor(Math.random() * cardTypes.length)];
    let cardText;

    // ลบ class เดิมออก และเพิ่ม class ใหม่เพื่อเปลี่ยนสี
    cardBox.classList.remove('truth', 'dare', 'drink');
    
    if (cardType === 'TRUTH') {
        cardText = TRUTHS[Math.floor(Math.random() * TRUTHS.length)];
        cardTitle.innerHTML = "🔥 **ความจริง (TRUTH)** 🔥";
        cardBox.classList.add('truth');
    } else if (cardType === 'DARE') {
        cardText = DARES[Math.floor(Math.random() * DARES.length)];
        cardTitle.innerHTML = "😈 **คำท้า (DARE)** 😈";
        cardBox.classList.add('dare');
    } else {
        cardText = DRINKING_ACTIONS[Math.floor(Math.random() * DRINKING_ACTIONS.length)];
        cardTitle.innerHTML = "🍺 **คำสั่งดื่ม (DRINK)** 🍺";
        cardBox.classList.add('drink');
    }

    // แสดงรายละเอียดการ์ด
    cardBox.querySelector('p').innerHTML = cardText;
}

// ฟังก์ชันเปลี่ยนผู้เล่นคนถัดไป
function nextPlayer() {
    const nextPlayerName = nextPlayerInput.value.trim();
    if (nextPlayerName) {
        currentPlayerDisplay.textContent = nextPlayerName;
        nextPlayerInput.value = ''; // ล้างช่องป้อนข้อมูล
        cardTitle.textContent = "กดปุ่มเพื่อเริ่ม!"; // รีเซ็ตข้อความบนการ์ด
        cardBox.querySelector('p').innerHTML = "ตาของ: <span id='current-player'>" + nextPlayerName + "</span>";
        cardBox.classList.remove('truth', 'dare', 'drink');
        cardBox.style.background = '#e74c3c'; // สีเริ่มต้น
    } else {
        alert("กรุณาป้อนชื่อผู้เล่นคนถัดไป!");
    }
}