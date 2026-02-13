// ══════════════════════════════════════
//  CONFIG - แก้ที่นี่
// ══════════════════════════════════════
const CORRECT_DATE = "26072025";
const ANNIVERSARY = new Date("2025-07-26T00:00:00");
const YT_VIDEO_ID = "NaE40w3riSQ";

// ══════════════════════════════════════
//  STORY DATA - เพิ่มเรื่องราวที่นี่
//  ⭐ ปฏิทินจะใช้ข้อมูลเดียวกับเรื่องราวโดยอัตโนมัติ
// ══════════════════════════════════════
const STORIES = [
  {
    title: "บทที่ 1: การพบเจอกันของเรา",
    date: "12 กรกฎาคม 2568",
    dateKey: "2025-07-12", // สำหรับปฏิทิน
    image: "images/pic1.jpg",
    text: "วันที่โลกเหวี่ยงเรามาเจอกัน... ครั้งแรกของการเจอกันก็กัดกันเป็นหมาเลยเถอะ 😄",
  },
  {
    title: "บทที่ 2: ค่ำคืนแรก",
    date: "12 กรกฎาคม 2568",
    dateKey: "2025-07-12",
    image: "images/pic2.jpg",
    text: "ไม่รู้ว่าอะไร เจอกันวันแรกก็ไปนั่งกินเบียร์ด้วยกันให้จบๆ 🍺",
  },
  {
    title: "บทที่ 3: ความกล้าครั้งแรก",
    date: "16 กรกฎาคม 2568",
    dateKey: "2025-07-16",
    image: "images/pic3.jpg",
    text: "อะไรสักอย่างที่เค้าไปเที่ยวแล้ว...มีความคิดโทรหาเบบี๋ครั้งแรกสินะ 📞",
  },
  {
    title: "บทที่ 4: ตกหลุมพลาง",
    date: "17 กรกฎาคม 2568",
    dateKey: "2025-07-17",
    image: "images/pic4.png",
    text: "มีคนโดนตกด้วยการสั่งยาไปให้เพราะป่วยแล้วไม่ยอมกินยา...ตกหลุมหรือยังนะ 💊",
  },
  {
    title: "บทที่ 5: สานสัมพันธ์",
    date: "22 กรกฎาคม 2568",
    dateKey: "2025-07-22",
    image: "images/pic5.jpg",
    text: "เริ่มนอนเฝ้าทำงานแล้ว...ตกหลุมแล้วแน่ๆ 💻",
  },
  {
    title: "บทที่ 6: ตกหลุมลึก",
    date: "24 กรกฎาคม 2568",
    dateKey: "2025-07-24",
    image: "images/pic6.jpg",
    text: "ตกหลุมแล้วแน่นอน..... ❤️",
  },
  {
    title: "บทที่ 7: จุดเริ่มต้น",
    date: "26 กรกฎาคม 2568",
    dateKey: "2025-07-26",
    image: "images/pic7.png",
    text: "เริ่มรักแล้วใช้มั้ยนะ 💕",
  },
  {
    title: "บทที่ 8: เป็นแฟนกัน",
    date: "27 กรกฎาคม 2568",
    dateKey: "2025-07-27",
    image: "images/pic8.jpg",
    text: "แฟนนนนนน 🥰",
  },
  {
    title: "บทที่ 9: จีบกันทุกวัน",
    date: "30 กรกฎาคม 2568",
    dateKey: "2025-07-30",
    image: "images/pic9.jpg",
    text: "จีบกันทู๊กกกก วัน 💖",
  },
  {
    title: "บทที่ 10: เจอกันในสถานะแฟน",
    date: "7 สิงหาคม 2568",
    dateKey: "2025-08-07",
    image: "images/pic10.jpg",
    text: "เจอกันในสถานะ...แฟน 💑",
  },
  {
    title: "บทที่ 11: เดตแรก",
    date: "8 สิงหาคม 2568",
    dateKey: "2025-08-08",
    image: "images/pic11.jpg",
    text: "เดตแรก...เขินนน 😊",
  },
  {
    title: "บทที่ 12: ดูหนังด้วยกัน",
    date: "9 สิงหาคม 2568",
    dateKey: "2025-08-09",
    image: "images/pic12.jpg",
    text: "ดูหนังด้วยกันครั้งแรก 🎬",
  },
  {
    title: "บทที่ 13: ก่อนวันเกิดแฟน",
    date: "10 สิงหาคม 2568",
    dateKey: "2025-08-10",
    image: "images/pic13.jpg",
    text: "ก่อนวันเกิดแฟนนน 🎂",
  },
  {
    title: "บทที่ 14: วันเกิดแฟน",
    date: "11 สิงหาคม 2568",
    dateKey: "2025-08-11",
    image: "images/pic14.jpg",
    text: "วันเกิดแฟนนน 🎂 สุขสันต์วันเกิดนะคะไม่ดื้อ ไม่ซนนะคะ",
  },
  {
    title: "บทที่ 15: ของขวัญชิ้นใหญ่",
    date: "22 สิงหาคม 2568",
    dateKey: "2025-08-22",
    image: "images/pic15.jpg",
    text: "จริงๆ...เค้าเองที่ตกหลุมน้อง",
  },
];

// ══════════════════════════════════════
//  MOMENTS DATA (for calendar)
//  ⭐ สร้างโดยอัตโนมัติจาก STORIES
// ══════════════════════════════════════
function generateMomentsFromStories() {
  const moments = {};

  STORIES.forEach((story) => {
    if (story.dateKey) {
      // ถ้ามีวันเดียวกันหลายเรื่อง ให้รวมคำอธิบาย
      if (moments[story.dateKey]) {
        moments[story.dateKey].desc += " • " + story.text;
      } else {
        moments[story.dateKey] = {
          title: story.title,
          desc: story.text,
          img: story.image,
        };
      }
    }
  });

  return moments;
}

const DEFAULT_MOMENTS = generateMomentsFromStories();

// ══════════════════════════════════════
//  STORAGE
// ══════════════════════════════════════
const STORAGE_MOMENTS = "us_moments_v2";
const STORAGE_LETTERS = "us_letters_v2";
const STORAGE_MOODS = "us_moods_v2";

function loadMoments() {
  try {
    const raw = localStorage.getItem(STORAGE_MOMENTS);
    return raw
      ? { ...DEFAULT_MOMENTS, ...JSON.parse(raw) }
      : { ...DEFAULT_MOMENTS };
  } catch {
    return { ...DEFAULT_MOMENTS };
  }
}

function saveMoments(moments) {
  localStorage.setItem(STORAGE_MOMENTS, JSON.stringify(moments));
}

function loadLetters() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_LETTERS) || "[]");
  } catch {
    return [];
  }
}

function saveLetters(letters) {
  localStorage.setItem(STORAGE_LETTERS, JSON.stringify(letters));
}

function loadMoods() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_MOODS) || "{}");
  } catch {
    return {};
  }
}

function saveMoods(moods) {
  localStorage.setItem(STORAGE_MOODS, JSON.stringify(moods));
}

let MOMENTS = loadMoments();
let LETTERS = loadLetters();
let MOODS_MAP = loadMoods();

// ══════════════════════════════════════
//  เพิ่มจดหมายตัวอย่าง (ครั้งแรกเท่านั้น)
// ══════════════════════════════════════
if (LETTERS.length === 0) {
  LETTERS = [
    {
      to: "คนดีของฉัน",
      from: "ฉัน",
      date: "14 กุมภาพันธ์ 2569",
      content:
        "Happy Valentine's Day! 💝 ขอให้เราอยู่ด้วยกันแบบนี้ตลอดไปนะ ไม่ว่าจะผ่านอะไรมา เราจะอยู่เคียงข้างกันเสมอ รักเธอมากที่สุดในโลก ❤️",
    },
    {
      to: "คนรักของฉัน",
      from: "ฉัน",
      date: "26 กรกฎาคม 2568",
      content:
        "ตั้งแต่วันที่เจอเธอ ชีวิตฉันก็เปลี่ยนไป ทุกวันมีสีสัน มีรอยยิ้ม มีความสุข ขอบคุณที่เป็นคนพิเศษที่ทำให้ทุกอย่างดีขึ้น รักเธอมากๆ และจะรักเสมอ 💕",
    },
    {
      to: "เบบี๋",
      from: "ฉัน",
      date: "12 กรกฎาคม 2568",
      content:
        "วันแรกที่เจอกัน ฉันรู้เลยว่าเธอพิเศษ แม้จะกัดกันเป็นหมา แต่นั่นทำให้ฉันรู้ว่าเธอเป็นคนที่จริงใจ ไม่หลอกลวง และนั่นคือสิ่งที่ฉันชอบ 😊",
    },
  ];
  saveLetters(LETTERS);
}

// ══════════════════════════════════════
//  YOUTUBE PLAYER
// ══════════════════════════════════════
let ytPlayer = null,
  ytReady = false,
  musicPlaying = false;

function onYouTubeIframeAPIReady() {
  ytPlayer = new YT.Player("yt-player", {
    videoId: YT_VIDEO_ID,
    playerVars: { autoplay: 0, controls: 0, loop: 1, playlist: YT_VIDEO_ID },
    events: {
      onReady: () => {
        ytReady = true;
      },
    },
  });
}

function toggleMusic() {
  if (!ytReady) return;
  const btn = document.getElementById("musicBtn");
  if (musicPlaying) {
    ytPlayer.pauseVideo();
    btn.style.opacity = "0.5";
  } else {
    ytPlayer.playVideo();
    btn.style.opacity = "1";
  }
  musicPlaying = !musicPlaying;
}

// ══════════════════════════════════════
//  DARK MODE
// ══════════════════════════════════════
let dark = localStorage.getItem("dark") === "true";

function toggleDark() {
  dark = !dark;
  document.body.classList.toggle("dark", dark);
  localStorage.setItem("dark", dark);
}

if (dark) document.body.classList.add("dark");

// ══════════════════════════════════════
//  LOCK SCREEN
// ══════════════════════════════════════
function checkUnlock() {
  const input = document.getElementById("dateInput").value;
  if (input === CORRECT_DATE) {
    document.getElementById("lockScreen").classList.add("out");
    setTimeout(() => {
      document.getElementById("lockScreen").remove();
      document.getElementById("app").classList.remove("hidden");
      initApp();
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#d4547a", "#f093ad", "#fff"],
      });
    }, 800);
  } else {
    const errorMsg = document.getElementById("errorMsg");
    const input = document.getElementById("dateInput");
    errorMsg.style.display = "block";
    input.style.animation = "shake 0.5s";
    setTimeout(() => {
      errorMsg.style.display = "none";
      input.style.animation = "";
    }, 2000);
  }
}

// ══════════════════════════════════════
//  STORY PAGE
// ══════════════════════════════════════
let currentStory = 0;

function renderStories() {
  const container = document.querySelector(".story-container");
  const indicator = document.getElementById("storyIndicator");

  container.innerHTML = "";
  indicator.innerHTML = "";

  STORIES.forEach((story, index) => {
    // Create story page
    const page = document.createElement("div");
    page.className = `story-page ${index === 0 ? "active" : ""}`;
    page.dataset.page = index;
    page.innerHTML = `
      <div class="story-content">
        <div class="story-image">
          <img src="${story.image}" alt="${story.title}" loading="lazy" onerror="this.src='images/pic1.jpg'">
        </div>
        <div class="story-text">
          <h2 class="story-title">${story.title}</h2>
          <p class="story-date">${story.date}</p>
          <p class="story-desc">${story.text}</p>
        </div>
      </div>
    `;
    container.appendChild(page);

    // Create indicator dot
    const dot = document.createElement("span");
    dot.className = `dot ${index === 0 ? "active" : ""}`;
    dot.onclick = () => goToStory(index);
    indicator.appendChild(dot);
  });

  updateStoryNav();
}

function nextStory() {
  if (currentStory < STORIES.length - 1) {
    goToStory(currentStory + 1);
  }
}

function prevStory() {
  if (currentStory > 0) {
    goToStory(currentStory - 1);
  }
}

function goToStory(index) {
  currentStory = index;

  // Update pages
  document.querySelectorAll(".story-page").forEach((page, i) => {
    page.classList.toggle("active", i === index);
  });

  // Update dots
  document.querySelectorAll(".dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });

  updateStoryNav();

  // Small confetti on page change
  if (index > 0) {
    confetti({
      particleCount: 30,
      spread: 50,
      origin: { y: 0.7 },
      colors: ["#d4547a", "#f093ad"],
    });
  }
}

function updateStoryNav() {
  document.getElementById("prevBtn").disabled = currentStory === 0;
  document.getElementById("nextBtn").disabled =
    currentStory === STORIES.length - 1;
}

// ══════════════════════════════════════
//  MENU
// ══════════════════════════════════════
function toggleMenu() {
  const overlay = document.getElementById("menuOverlay");
  overlay.classList.toggle("open");
}

function switchPage(pageId) {
  // Hide all pages
  document.querySelectorAll(".page").forEach((p) => {
    p.classList.remove("active");
  });

  // Show selected page
  document.getElementById(pageId + "Page").classList.add("active");

  // Update menu item states
  document.querySelectorAll(".menu-item").forEach((item) => {
    item.classList.remove("active");
  });
  event.currentTarget.classList.add("active");

  // Close menu
  toggleMenu();

  // Render page-specific content
  if (pageId === "calendar") renderCalendar();
  if (pageId === "stats") updateStats();
  if (pageId === "letters") renderLetters();
  if (pageId === "gallery") renderGallery();
}

// ══════════════════════════════════════
//  CALENDAR
// ══════════════════════════════════════
const THAI_MONTHS = [
  "มกราคม",
  "กุมภาพันธ์",
  "มีนาคม",
  "เมษายน",
  "พฤษภาคม",
  "มิถุนายน",
  "กรกฎาคม",
  "สิงหาคม",
  "กันยายน",
  "ตุลาคม",
  "พฤศจิกายน",
  "ธันวาคม",
];
let viewYear = new Date().getFullYear();
let viewMonth = new Date().getMonth();

function pad2(n) {
  return String(n).padStart(2, "0");
}

function changeMonth(dir) {
  viewMonth += dir;
  if (viewMonth > 11) {
    viewMonth = 0;
    viewYear++;
  }
  if (viewMonth < 0) {
    viewMonth = 11;
    viewYear--;
  }
  renderCalendar();
}

function renderCalendar() {
  document.getElementById("monthLabel").innerHTML =
    `${THAI_MONTHS[viewMonth]} ${viewYear + 543}`;

  const grid = document.getElementById("calGrid");
  grid.innerHTML = "";

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const today = new Date();
  const todayKey = `${today.getFullYear()}-${pad2(today.getMonth() + 1)}-${pad2(today.getDate())}`;

  // Empty cells
  for (let i = 0; i < firstDay; i++) {
    const e = document.createElement("div");
    e.className = "cal-day empty";
    grid.appendChild(e);
  }

  // Days
  for (let d = 1; d <= daysInMonth; d++) {
    const key = `${viewYear}-${pad2(viewMonth + 1)}-${pad2(d)}`;
    const moment = MOMENTS[key];
    const isToday = key === todayKey;

    const cell = document.createElement("div");
    cell.className = `cal-day ${isToday ? "today" : ""} ${moment ? "has-moment" : ""}`;
    cell.textContent = d;

    if (moment) {
      cell.onclick = () => {
        alert(`${moment.title}\n\n${moment.desc}`);
        confetti({
          particleCount: 40,
          spread: 50,
          origin: { x: 0.5, y: 0.5 },
          colors: ["#d4547a", "#f093ad"],
        });
      };
    }

    grid.appendChild(cell);
  }
}

// ══════════════════════════════════════
//  STATS
// ══════════════════════════════════════
function updateStats() {
  const now = new Date();
  const diff = now - ANNIVERSARY;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  document.getElementById("daysCount").textContent = String(days).padStart(
    3,
    "0",
  );
  document.getElementById("momentsCount").textContent =
    Object.keys(MOMENTS).length;
  document.getElementById("moodsCount").textContent =
    Object.keys(MOODS_MAP).length;
}

// ══════════════════════════════════════
//  LETTERS
// ══════════════════════════════════════
function renderLetters() {
  const container = document.getElementById("lettersContainer");

  if (LETTERS.length === 0) {
    container.innerHTML =
      '<p class="empty-state">ยังไม่มีจดหมาย<br>เขียนถึงกันสักฉบับไหม? 💕</p>';
    return;
  }

  container.innerHTML = "";
  LETTERS.forEach((letter, index) => {
    const card = document.createElement("div");
    card.className = "letter-card";
    card.innerHTML = `
      <div class="letter-header">
        <div class="letter-to">ถึง ${letter.to}</div>
        <div class="letter-date">${letter.date}</div>
      </div>
      <div class="letter-content">${letter.content}</div>
      <div class="letter-from">จาก ${letter.from} ❤️</div>
    `;
    container.appendChild(card);
  });
}

function openLetterModal() {
  document.getElementById("letterModal").classList.add("open");
}

function closeLetterModal() {
  document.getElementById("letterModal").classList.remove("open");
}

function saveLetter() {
  const to = document.getElementById("letterTo").value.trim();
  const content = document.getElementById("letterContent").value.trim();
  const from = document.getElementById("letterFrom").value.trim();

  if (!to || !content || !from) {
    alert("กรุณากรอกข้อมูลให้ครบ");
    return;
  }

  const letter = {
    to,
    content,
    from,
    date: new Date().toLocaleDateString("th-TH", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
  };

  LETTERS.unshift(letter);
  saveLetters(LETTERS);

  // Clear form
  document.getElementById("letterTo").value = "";
  document.getElementById("letterContent").value = "";
  document.getElementById("letterFrom").value = "";

  closeLetterModal();
  renderLetters();

  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 },
    colors: ["#d4547a", "#f093ad"],
  });
}

// ══════════════════════════════════════
//  GALLERY
// ══════════════════════════════════════
function renderGallery() {
  const grid = document.getElementById("galleryGrid");
  const images = Object.values(MOMENTS)
    .filter((m) => m.img)
    .map((m) => m.img);

  if (images.length === 0) {
    grid.innerHTML =
      '<p class="empty-state">รูปภาพจาก moments จะแสดงที่นี่ 💕</p>';
    return;
  }

  grid.innerHTML = "";
  images.forEach((img) => {
    const item = document.createElement("div");
    item.className = "gallery-item";
    item.innerHTML = `<img src="${img}" alt="Memory" loading="lazy" onerror="this.src='images/pic1.jpg'">`;
    item.onclick = () => {
      window.open(img, "_blank");
    };
    grid.appendChild(item);
  });
}

// ══════════════════════════════════════
//  TRUTH OR DARE
// ══════════════════════════════════════
const TRUTH_QUESTIONS = [
  "สิ่งที่คุณชอบที่สุดในตัวอีกคนคืออะไร? 💕",
  "ช่วงเวลาไหนที่คุณรู้สึกว่าตกหลุมรักอีกคนจริงๆ? ✨",
  "มีความลับอะไรที่อยากบอกอีกคนบ้างไหม? 🤫",
  "เพลงไหนที่ทำให้นึกถึงอีกคน? 🎵",
  "วันไหนที่เป็นวันที่มีความสุขที่สุดที่ได้อยู่ด้วยกัน? 🌟",
  "สิ่งที่อยากทำร่วมกันในอนาคตคืออะไร? 🌈",
  "ถ้าจะอธิบายอีกคนด้วยคำเดียว จะใช้คำว่าอะไร? 💬",
  "มีอะไรที่อยากให้อีกคนเปลี่ยนแปลงบ้างไหม? 💝",
  "ช่วงเวลาไหนที่รู้สึกว่าโชคดีมากที่ได้เจอกัน? 🍀",
  "สิ่งเล็กๆ ที่อีกคนทำแล้วทำให้รู้สึกพิเศษคืออะไร? ✨",
];

const DARE_CHALLENGES = [
  "ส่งข้อความหวานๆ ให้อีกคนตอนนี้เลย 💌",
  "ร้องเพลงที่ทั้งคู่ชอบให้ฟังสักเพลง 🎤",
  "บอกเหตุผล 5 ข้อที่รักอีกคน 💕",
  "ถ่ายรูปคู่แล้วโพสต์ลง story 📸",
  "บอกสิ่งที่ชอบในตัวอีกคนโดยไม่ใช้คำว่า 'รัก' 💬",
  "เต้นให้อีกคนดูสักเพลง 💃",
  "บอกความทรงจำที่ประทับใจที่สุดที่มีร่วมกัน ✨",
  "วาดภาพเหมือนอีกคนแล้วให้ดู 🎨",
  "วางแผนเดทครั้งต่อไปให้น่าตื่นเตั้นที่สุด 💝",
  "พูดคำหวานๆ 10 คำติดต่อกันโดยไม่หยุด 😘",
];

function openTruthOrDare() {
  document.getElementById("todModal").classList.add("open");
  document.getElementById("todStart").classList.remove("hidden");
  document.getElementById("todCard").classList.add("hidden");
}

function closeTruthOrDare() {
  document.getElementById("todModal").classList.remove("open");
}

function drawCard(type) {
  const questions = type === "truth" ? TRUTH_QUESTIONS : DARE_CHALLENGES;
  const random = questions[Math.floor(Math.random() * questions.length)];

  document.getElementById("todCardType").textContent =
    type === "truth" ? "💬 TRUTH" : "⚡ DARE";
  document.getElementById("todCardType").style.color =
    type === "truth" ? "#4a90e2" : "var(--red)";
  document.getElementById("todCardContent").textContent = random;

  document.getElementById("todStart").classList.add("hidden");
  document.getElementById("todCard").classList.remove("hidden");

  confetti({
    particleCount: 60,
    spread: 70,
    colors: type === "truth" ? ["#4a90e2", "#fff"] : ["#d4547a", "#fff"],
  });
}

function nextRound() {
  document.getElementById("todCard").classList.add("hidden");
  document.getElementById("todStart").classList.remove("hidden");
}

// ══════════════════════════════════════
//  FLOATING HEARTS ON CLICK
// ══════════════════════════════════════
function createFloatingHeart(x, y) {
  const heart = document.createElement("div");
  heart.className = "floating-heart";
  heart.textContent = "❤";
  heart.style.left = x + "px";
  heart.style.top = y + "px";

  // สุ่มขนาดและทิศทาง
  const size = Math.random() * 20 + 20; // 20-40px
  const offsetX = (Math.random() - 0.5) * 100; // -50 ถึง 50px
  heart.style.fontSize = size + "px";
  heart.style.setProperty("--offset-x", offsetX + "px");

  document.body.appendChild(heart);

  // ลบหลังจาก animation เสร็จ
  setTimeout(() => {
    heart.remove();
  }, 2000);
}

document.addEventListener("click", (e) => {
  // ไม่ให้ทำงานถ้ากดที่ปุ่มหรือ input
  if (
    e.target.tagName === "BUTTON" ||
    e.target.tagName === "INPUT" ||
    e.target.tagName === "TEXTAREA" ||
    e.target.closest("button") ||
    e.target.closest(".modal-overlay") ||
    e.target.closest(".menu-overlay")
  ) {
    return;
  }

  createFloatingHeart(e.clientX, e.clientY);
});

// ══════════════════════════════════════
//  INIT
// ══════════════════════════════════════
function initApp() {
  renderStories();
  renderCalendar();
  updateStats();
  renderLetters();
  renderGallery();
}

// Lock screen enter key
document.addEventListener("DOMContentLoaded", () => {
  const dateInput = document.getElementById("dateInput");
  if (dateInput) {
    dateInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") checkUnlock();
    });
  }
});
