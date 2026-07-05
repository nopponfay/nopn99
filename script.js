// ===== Random Video สำหรับหน้า Index =====
function loadRandomVideo() {
  const videos = [
    'video-electric.mp4',
    'video-satellite.mp4',
    'video-cctv.mp4',
    'video-aircon.mp4',
    'video-autodoor.mp4',
    'video-keycard.mp4'
  ];
  
  if (videos.length === 0) return;
  
  const randomVideo = videos[Math.floor(Math.random() * videos.length)];
  const videoContainer = document.getElementById('video-container');
  
  if (videoContainer) {
    try {
      videoContainer.innerHTML = `
        <video width="100%" autoplay muted controls style="border-radius:14px; background:#000; max-height:500px;" onerror="console.log('Video load error');">
          <source src="videos/${randomVideo}" type="video/mp4">
          เบราว์เซอร์ของคุณไม่รองรับวิดีโอ
        </video>
      `;
    } catch(e) {
      console.error('Video loading error:', e);
      videoContainer.innerHTML = '<p style="text-align:center; color:#999; padding:20px;">กำลังเตรียมวิดีโอ...</p>';
    }
  }
}
const promotionsData = {
  "promotions": [
    {
      "service": "electric",
      "title": "โปรโมชั่นไฟฟ้า 1",
      "description": "ตรวจเช็กระบบไฟฟ้าประจำปี ฟรี + แนะนำแก้ไข",
      "image": "images/promo-electric-1.jpg"
    },
    {
      "service": "electric",
      "title": "โปรโมชั่นไฟฟ้า 2",
      "description": "เดินสายไฟใหม่ทั้งห้อง ลด 15% ถึงสิ้นเดือน",
      "image": "images/promo-electric-2.jpg"
    },
    {
      "service": "satellite",
      "title": "โปรโมชั่นจานดาวเทียม 1",
      "description": "ติดจานดาวเทียมใหม่ + จูนสัญญาณฟรี",
      "image": "images/promo-satellite-1.jpg"
    },
    {
      "service": "satellite",
      "title": "โปรโมชั่นจานดาวเทียม 2",
      "description": "แก้ไขสัญญาณกระตุก ฟรีค่าตรวจเช็ก",
      "image": "images/promo-satellite-2.jpg"
    },
    {
      "service": "cctv",
      "title": "โปรโมชั่นกล้องวงจรปิด 1",
      "description": "ติดตั้ง 4 กล้อง + เครื่องบันทึก ลด 20%",
      "image": "images/promo-cctv-1.jpg"
    },
    {
      "service": "cctv",
      "title": "โปรโมชั่นกล้องวงจรปิด 2",
      "description": "ล้างกล้องวงจรปิด ทุกตัว ราคาเดียว",
      "image": "images/promo-cctv-2.jpg"
    },
    {
      "service": "aircon",
      "title": "โปรโมชั่นแอร์บ้าน 1",
      "description": "ล้างแอร์ ทั้งบ้าน ลด 25% โปรโมชั่นเดือนนี้",
      "image": "images/promo-aircon-1.jpg"
    },
    {
      "service": "aircon",
      "title": "โปรโมชั่นแอร์บ้าน 2",
      "description": "ติดแอร์ใหม่ ฟรี! ติดตั้ง + ทดสอบ",
      "image": "images/promo-aircon-2.jpg"
    },
    {
      "service": "autodoor",
      "title": "โปรโมชั่นประตูอัตโนมัติ 1",
      "description": "ติดมอเตอร์ประตูรั้ว + เซนเซอร์ ลด 18%",
      "image": "images/promo-autodoor-1.jpg"
    },
    {
      "service": "autodoor",
      "title": "โปรโมชั่นประตูอัตโนมัติ 2",
      "description": "ซ่อมประตูติดขัด ฟรีค่าเดินทาง + ตรวจเช็ก",
      "image": "images/promo-autodoor-2.jpg"
    },
    {
      "service": "keycard",
      "title": "โปรโมชั่นคีย์การ์ด 1",
      "description": "ติดระบบล็อกประตูคีย์การ์ด ลด 22% ปิดวันนี้",
      "image": "images/promo-keycard-1.jpg"
    },
    {
      "service": "keycard",
      "title": "โปรโมชั่นคีย์การ์ด 2",
      "description": "เพิ่มสิทธิ์บัตร / ปิดบัตรหาย ฟรี",
      "image": "images/promo-keycard-2.jpg"
    }
  ]
};

function loadRandomPromotions() {
  let promotions = [...promotionsData.promotions];
  let selectedPromos = [];
  
  for (let i = 0; i < 2 && promotions.length > 0; i++) {
    let randomIndex = Math.floor(Math.random() * promotions.length);
    selectedPromos.push(promotions[randomIndex]);
    promotions.splice(randomIndex, 1);
  }
  
  displayPromotions(selectedPromos);
}

function displayPromotions(promos) {
  let html = '<div class="grid-2" style="gap:28px;">';
  
  promos.forEach(promo => {
    // สร้าง service link
    const serviceLinks = {
      'electric': 'electric.html',
      'satellite': 'satellite.html',
      'cctv': 'cctv.html',
      'aircon': 'aircon.html',
      'autodoor': 'autodoor.html',
      'keycard': 'keycard.html'
    };
    
    const serviceLink = serviceLinks[promo.service] || 'index.html';
    
    html += `
      <a href="${serviceLink}" style="text-decoration:none; color:inherit;">
        <div class="service-card" style="cursor:pointer; transition:transform .2s ease;">
          <div class="photo-placeholder" style="min-height:160px; margin-bottom:12px; background:#EAF3FA;">
            <img src="${promo.image}" alt="${promo.title}" style="width:100%; height:160px; object-fit:cover; border-radius:14px;" onerror="this.parentElement.style.display='flex'; this.style.display='none';">
            <div style="display:none; align-items:center; justify-content:center; flex-direction:column; gap:8px; width:100%; height:160px; color:#6B7785;">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:34px; height:34px;"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>
              <span style="font-family:'Prompt',sans-serif; font-weight:600; color:#16324F; font-size:.95rem;">${promo.image}</span>
              <span style="font-size:.82rem;">แนะนำ 600×300px</span>
            </div>
          </div>
          <h3>${promo.title}</h3>
          <p>${promo.description}</p>
        </div>
      </a>
    `;
  });
  
  html += '</div>';
  
  let container = document.getElementById('promotions-container');
  if (container) {
    container.innerHTML = html;
  }
}

// ===== เมนูมือถือ =====
document.addEventListener('DOMContentLoaded', function () {
  // ===== โหลดวิดีโอสุ่มทันที =====
  if (document.getElementById('video-container')) {
    loadRandomVideo();
  }
  
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
    });
  }

  // ===== โหลดโปรโมชั่นสุ่มถ้าอยู่หน้า index =====
  if (document.getElementById('promotions-container')) {
    loadRandomPromotions();
  }

  // ===== ฟอร์มติดต่อ (หน้า contact.html) =====
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var success = document.getElementById('form-success');
      if (success) {
        success.style.display = 'block';
        form.reset();
      }
      // หมายเหตุ: ฟอร์มนี้ยังไม่เชื่อมต่อระบบส่งอีเมล/ฐานข้อมูลจริง
      // หากต้องการให้ส่งข้อมูลได้จริง ต้องเชื่อมกับบริการฟอร์ม (เช่น Formspree)
      // หรือมีระบบเซิร์ฟเวอร์ฝั่งหลังบ้านรองรับ
    });
  }
});
