// เวลาเป้าหมาย: เที่ยงคืน 31 ธ.ค. 2025
const targetDate = new Date('2026-01-01T00:00:00+07:00');

const countdownEl = document.getElementById('countdown');
const envelopeEl = document.getElementById('envelope');
const letterEl = document.getElementById('letter');
const bgMusic = document.getElementById('bgMusic');

// เริ่มเล่นเพลง (บางเบราว์เซอร์ต้องการ interaction ก่อน จึงเล่นไม่อัตโนมัติ)
document.body.addEventListener('click', () => {
  bgMusic.play().catch(e => console.log("ไม่สามารถเล่นเพลงอัตโนมัติได้:", e));
});

function updateCountdown() {
  const now = new Date();
  const diff = targetDate - now;

  if (diff <= 0) {
    // ถึงเวลาแล้ว!
    countdownEl.textContent = "สุขสันต์ปีใหม่! (เปิดจดหมายเลย)🎉";
    envelopeEl.classList.remove('closed');
    envelopeEl.classList.add('clickable');

    envelopeEl.addEventListener('click', () => {
      envelopeEl.classList.add('opened');
      letterEl.classList.remove('hidden');
    });

    // หยุดการอัปเดต
    clearInterval(timer);
    return;
  }

  // คำนวณวัน ชั่วโมง นาที วินาที
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  countdownEl.innerHTML = `
    อีก <strong>${days}</strong> วัน 
    <strong>${hours}</strong> ชม. 
    <strong>${minutes}</strong> นาที 
    <strong>${seconds}</strong> วินาที
    <br>จะขึ้นปีใหม่!
  `;
}

// อัปเดตทุก 1 วินาที
const timer = setInterval(updateCountdown, 1000);
updateCountdown(); // เรียกทันทีตอนโหลด

// ✅ โค้ดวงล้อเสี่ยงโชค (เพิ่มที่ท้ายไฟล์)
// ซ่อนปุ่มวงล้อตอนเริ่มต้น
document.addEventListener('DOMContentLoaded', function() {
  const showWheelBtn = document.getElementById('show-wheel-btn');
  if (showWheelBtn) {
    showWheelBtn.classList.add('hidden');
  }
  
  // เมื่อเปิดจดหมายแล้ว ให้แสดงปุ่มไปวงล้อ
  document.getElementById('show-wheel-btn')?.addEventListener('click', () => {
    document.getElementById('wheel-container').classList.remove('hidden');
    showWheelBtn.classList.add('hidden'); // ซ่อนปุ่มหลังคลิก
  });
  
  // ฟังก์ชันหมุนวงล้อ
  document.getElementById('spin-btn')?.addEventListener('click', () => {
    const wheel = document.getElementById('wheel');
    const resultEl = document.getElementById('result');
    const spinBtn = document.getElementById('spin-btn');
    
    // ปิดปุ่มชั่วคราว
    spinBtn.disabled = true;
    spinBtn.textContent = "กำลังหมุน...";
    
    // รีเซ็ตผลลัพธ์ก่อนหมุน
    resultEl.textContent = "";
    
    // สุ่มของรางวัล 0,1,2
    const prizes = [
      "50 บาท",
      "100 บาท",
      "1 กล่อง 🌹"
    ];
    
    const randomIndex = Math.floor(Math.random() * 3);
    const rotationBase = 360 * 5; // หมุน 5 รอบเต็ม
    const segmentDegrees = 120; // 360/3
    
    // คำนวณองศาให้หยุดที่กลางรางวัล
    const targetRotation = rotationBase + (segmentDegrees * randomIndex) + 60;
    
    // หมุนวงล้อ
    wheel.style.transform = `rotate(${targetRotation}deg)`;
    
    // แสดงผลหลังหมุนเสร็จ (5 วินาทีตาม transition)
    setTimeout(() => {
      resultEl.textContent = `🎁 ของรางวัลของคุณคือ: ${prizes[randomIndex]}`;
      spinBtn.disabled = false;
      spinBtn.textContent = "หมุนอีกครั้ง!";
    }, 5000);
  });
});
