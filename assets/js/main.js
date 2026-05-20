// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Initialize Leaflet Map
let mapInitialized = false;

function initMap() {
    if (mapInitialized) return;
    mapInitialized = true;

    const mapContainer = document.getElementById('mapContainer');
    if (!mapContainer) return;

    // Create map centered on Hanoi
    const map = L.map('mapContainer').setView([21.0285, 105.8540], 13);

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(map);

    // Venue 1: National Convention Center
    const venue1 = L.marker([21.012975, 105.783637]).addTo(map);
    venue1.bindPopup('<strong>Trung tâm Hội nghị Quốc gia Việt Nam</strong><br>Đại lộ Thăng Long, Nam Từ Liêm, Hà Nội');

    // Venue 2: Room
    const venue2 = L.marker([21.0277517, 105.7557302]).addTo(map);
    venue2.bindPopup('<strong>Phòng Trọ</strong><br>655 Phúc Diễn, Xuân Phương, Hà Nội');

    // Fit both markers
    const group = new L.featureGroup([venue1, venue2]);
    map.fitBounds(group.getBounds().pad(0.1));
}

function openInvitation() {
    const splash = document.getElementById('splash');
    splash.classList.add('closing');
    setTimeout(() => {
        splash.style.display = 'none';
        document.body.style.overflow = 'auto';
        
        // Initialize scroll animations after splash closes
        revealEls.forEach(el => {
            gsap.to(el, {
                scrollTrigger: {
                    trigger: el,
                    start: 'top 80%',
                    markers: false,
                    onEnter: () => {
                        el.classList.add('visible');
                        // Initialize map when map section is visible
                        if (el.id === 'sec-map') {
                            setTimeout(initMap, 100);
                        }
                    }
                }
            });
        });
    }, 680);
}

// Disable scroll when splash is open
document.body.style.overflow = 'hidden';

const revealEls = document.querySelectorAll('.reveal');

const scrollBtn = document.getElementById('scroll-top');

window.addEventListener('scroll', () => {
    scrollBtn.classList.toggle('visible', window.scrollY > 100);
}, { passive: true });

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

const toast = document.getElementById('toast');
let toastTimer = null;

function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

function copyAddress(e) {
    e.preventDefault();
    const addr = 'Trung tâm Hội nghị Quốc gia Việt Nam, Đại lộ Thăng Long, Mễ Trì, Nam Từ Liêm, Hà Nội';

    if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(addr)
            .then(() => showToast('Đã sao chép địa chỉ!'))
            .catch(() => fallbackCopy(addr));
    } else {
        fallbackCopy(addr);
    }
}

function fallbackCopy(text) {
    const ta = Object.assign(document.createElement('textarea'), {
        value: text,
        style: 'position:fixed;opacity:0;top:0;left:0'
    });
    document.body.appendChild(ta);
    ta.focus(); ta.select();
    try {
        document.execCommand('copy');
        showToast('Đã sao chép địa chỉ!');
    } catch {
        showToast('Không thể sao chép.');
    }
    document.body.removeChild(ta);
}

function copyRoomAddress(e) {
    e.preventDefault();
    const addr = '655 Phúc Diễn, Cầu Giấy, Hà Nội';

    if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(addr)
            .then(() => showToast('Đã sao chép địa chỉ phòng trọ!'))
            .catch(() => fallbackCopyRoom(addr));
    } else {
        fallbackCopyRoom(addr);
    }
}

function fallbackCopyRoom(text) {
    const ta = Object.assign(document.createElement('textarea'), {
        value: text,
        style: 'position:fixed;opacity:0;top:0;left:0'
    });
    document.body.appendChild(ta);
    ta.focus(); ta.select();
    try {
        document.execCommand('copy');
        showToast('Đã sao chép địa chỉ phòng trọ!');
    } catch {
        showToast('Không thể sao chép.');
    }
    document.body.removeChild(ta);
}
