// 1. Data Karya & Pengalaman
const portfolioData = [
  {
    id: 1,
    category: "proyek",
    categoryLabel: "Proyek & Aplikasi",
    semester: "Semester 3",
    title: "PixelTrace — Analisis Kualitas & Deteksi Noise Citra",
    shortDesc: "Aplikasi web untuk menganalisis kualitas gambar, kondisi pencahayaan, dan indikasi manipulasi atau noise pada citra digital.",
    fullDesc: "Dikembangkan menggunakan HTML, CSS, dan Vanilla JavaScript dengan manipulasi piksel secara langsung. Menampilkan visualisasi hasil pengolahan citra, analisis histogram/CDF, serta matriks kernel.",
    skills: ["HTML5", "CSS3", "JavaScript", "Pengolahan Citra"]
  },
  {
    id: 2,
    category: "proyek",
    categoryLabel: "Proyek & Aplikasi",
    semester: "Semester 3",
    title: "SistemEvent — Aplikasi Tiket & Transaksi Berbasis Java",
    shortDesc: "Aplikasi manajemen transaksi event menggunakan konsep Pemrograman Berorientasi Objek (OOP) di Apache NetBeans.",
    fullDesc: "Mengimplementasikan fitur tambah transaksi, riwayat transaksi, detail transaksi, validasi input, serta penyimpanan data objek (serialization) dan pelaporan berbasis file.",
    skills: ["Java", "OOP", "File I/O"]
  },
  {
    id: 3,
    category: "proyek",
    categoryLabel: "Proyek & Aplikasi",
    semester: "Semester 3",
    title: "Redesign UI/UX Mobile Web App Kulia.live",
    shortDesc: "Perancangan ulang tampilan mobile web app Kulia.live dengan pendekatan User-Centred Design (UCD).",
    fullDesc: "Dilakukan bersama mahasiswa Ilmu Komputer Universitas Lampung untuk meningkatkan kemudahan navigasi tugas, jadwal, mata kuliah, dan notifikasi melalui usability testing.",
    skills: ["UI/UX", "Figma", "UCD", "Usability Testing"]
  },
  {
    id: 4,
    category: "organisasi",
    categoryLabel: "Organisasi",
    semester: "2025 – 2026",
    title: "HIMAKOM & Kepanitiaan CSS 3.0 Unila",
    shortDesc: "Berperan aktif dalam pengelolaan logistik, absensi, dan rekapitulasi kebutuhan kepanitiaan di HIMAKOM Universitas Lampung.",
    fullDesc: "Mengkoordinasikan alur kerja lintas divisi, pendataan perlengkapan panitia dan relawan, serta rekonsiliasi pengeluaran dan bukti transaksi untuk kelancaran acara CSS 3.0.",
    skills: ["Manajemen Acara", "Koordinasi Tim", "Spreadsheet"]
  },
  {
    id: 5,
    category: "asisten",
    categoryLabel: "Akademik & Sosial",
    semester: "2025 – 2026",
    title: "Kegiatan Kemahasiswaan & Pengabdian UMKM",
    shortDesc: "Berpartisipasi dalam kegiatan kepemimpinan LKMM-TD serta pelatihan komunitas bagi pelaku UMKM dan pemuda.",
    fullDesc: "Mengembangkan kemampuan komunikasi, manajemen diri, dan kontribusi sosial di luar perkuliahan bersama organisasi kemahasiswaan Universitas Lampung.",
    skills: ["Public Speaking", "Komunikasi", "Kerja Tim"]
  },
  {
    id: 6,
    category: "jaringan",
    categoryLabel: "Jaringan & Sistem",
    semester: "Semester 3",
    title: "Laboratorium Topologi Jaringan Enterprise",
    shortDesc: "Konfigurasi multi-router MikroTik dan Cisco IOS di lingkungan simulasi PNETLab & GNS3.",
    fullDesc: "Menerapkan VLAN, 802.1Q trunking, OSPF, MPLS LDP, BGP VPNv4, dan NAT pada topologi jaringan.",
    skills: ["MikroTik", "Cisco IOS", "PNETLab"]
  }
];

// 2. Data 12 Piagam & Sertifikat
const defaultCerts = [
  { title: "Sertifikat 01", meta: "Dokumentasi Prestasi & Kegiatan", image: "images/images/sertif-01.jpg" },
  { title: "Sertifikat 02", meta: "Dokumentasi Prestasi & Kegiatan", image: "images/images/sertif-02.jpg" },
  { title: "Sertifikat 03", meta: "Dokumentasi Prestasi & Kegiatan", image: "images/images/sertif-03.jpg" },
  { title: "Sertifikat 04", meta: "Dokumentasi Prestasi & Kegiatan", image: "images/images/sertif-04.jpg" },
  { title: "Sertifikat 05", meta: "Dokumentasi Prestasi & Kegiatan", image: "images/images/sertif-05.jpg" },
  { title: "Sertifikat 06", meta: "Dokumentasi Prestasi & Kegiatan", image: "images/images/sertif-06.jpg" },
  { title: "Sertifikat 07", meta: "Dokumentasi Prestasi & Kegiatan", image: "images/images/sertif-07.jpg" },
  { title: "Sertifikat 08", meta: "Dokumentasi Prestasi & Kegiatan", image: "images/images/sertif-08.jpg" },
  { title: "Sertifikat 09", meta: "Dokumentasi Prestasi & Kegiatan", image: "images/images/sertif-09.jpg" },
  { title: "Sertifikat 10", meta: "Dokumentasi Prestasi & Kegiatan", image: "images/images/sertif-10.jpg" },
  { title: "Sertifikat 11", meta: "Dokumentasi Prestasi & Kegiatan", image: "images/images/sertif-11.jpg" },
  { title: "Sertifikat 12", meta: "Dokumentasi Prestasi & Kegiatan", image: "images/images/sertif-12.jpg" }
];

const STORAGE_KEY = "tessa_portfolio_certs_v3";
let certList = [];

try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
  certList = Array.isArray(saved) && saved.length > 0 ? saved : defaultCerts;
} catch {
  certList = defaultCerts;
}

// Render Portofolio
const grid = document.getElementById("portfolioGrid");
const filterBtns = document.querySelectorAll(".filter-btn");

function renderPortfolio(filter = "all") {
  if (!grid) return;
  const filtered =
    filter === "all"
      ? portfolioData
      : portfolioData.filter((item) => item.category === filter);

  grid.innerHTML = filtered
    .map(
      (item) => `
      <article class="portfolio-card">
        <div>
          <div class="card-top">
            <span class="badge">${item.categoryLabel}</span>
            <span class="semester">${item.semester}</span>
          </div>
          <h3>${item.title}</h3>
          <p>${item.shortDesc}</p>
        </div>
        <button class="card-link" onclick="openModal(${item.id})">
          Lihat Detail &rarr;
        </button>
      </article>
    `
    )
    .join("");
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderPortfolio(btn.dataset.filter);
  });
});

// Modal Detail Karya
const modal = document.getElementById("detailModal");
const modalClose = document.getElementById("modalClose");
const modalCategory = document.getElementById("modalCategory");
const modalSemester = document.getElementById("modalSemester");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalSkills = document.getElementById("modalSkills");

function openModal(id) {
  const item = portfolioData.find((d) => d.id === id);
  if (!item) return;

  modalCategory.textContent = item.categoryLabel;
  modalSemester.textContent = item.semester;
  modalTitle.textContent = item.title;
  modalDesc.textContent = item.fullDesc;
  modalSkills.innerHTML = item.skills.map((s) => `<span>${s}</span>`).join("");

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

if (modalClose) modalClose.addEventListener("click", closeModal);
if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

// Render & Upload Piagam
const certGrid = document.getElementById("certGrid");
const certTitleInput = document.getElementById("certTitleInput");
const certYearInput = document.getElementById("certYearInput");
const certFileInput = document.getElementById("certFileInput");
const addCertBtn = document.getElementById("addCertBtn");
const fileLabel = document.querySelector(".file-label");
const uploadNote = document.getElementById("uploadNote");

const certModal = document.getElementById("certModal");
const certModalClose = document.getElementById("certModalClose");
const certModalImg = document.getElementById("certModalImg");
const certModalTitle = document.getElementById("certModalTitle");
const certModalMeta = document.getElementById("certModalMeta");

let selectedFileData = "";

if (certFileInput) {
  certFileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      selectedFileData = reader.result;
      fileLabel.textContent = file.name.length > 18 ? file.name.slice(0, 18) + "..." : file.name;
    };
    reader.readAsDataURL(file);
  });
}

if (addCertBtn) {
  addCertBtn.addEventListener("click", () => {
    const title = certTitleInput.value.trim();
    const meta = certYearInput.value.trim() || "Dokumentasi Pribadi";

    if (!title) {
      uploadNote.textContent = "Isi judul piagam terlebih dahulu sebelum menambahkan.";
      return;
    }

    certList.unshift({
      title,
      meta,
      image: selectedFileData
    });

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(certList));
    } catch {
      // Tetap tampil di sesi saat ini jika melebihi batas localStorage
    }

    certTitleInput.value = "";
    certYearInput.value = "";
    certFileInput.value = "";
    selectedFileData = "";
    fileLabel.textContent = "Pilih Foto Piagam";
    uploadNote.textContent = "Piagam berhasil ditambahkan ke galeri.";

    renderCerts();
  });
}

function renderCerts() {
  if (!certGrid) return;
  certGrid.innerHTML = certList
    .map(
      (cert, index) => `
      <article class="cert-card" onclick="openCertModal(${index})">
        <div class="cert-thumb">
          <img src="${cert.image}" alt="${cert.title}" />
        </div>
        <div class="cert-info">
          <h3>${cert.title}</h3>
          <p>${cert.meta}</p>
        </div>
      </article>
    `
    )
    .join("");
}

function openCertModal(index) {
  const cert = certList[index];
  if (!cert || !cert.image) return;

  certModalImg.src = cert.image;
  certModalTitle.textContent = cert.title;
  certModalMeta.textContent = cert.meta;
  certModal.classList.add("open");
  certModal.setAttribute("aria-hidden", "false");
}

function closeCertModal() {
  certModal.classList.remove("open");
  certModal.setAttribute("aria-hidden", "true");
}

if (certModalClose) certModalClose.addEventListener("click", closeCertModal);
if (certModal) {
  certModal.addEventListener("click", (e) => {
    if (e.target === certModal) closeCertModal();
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
    closeCertModal();
  }
});

// Navbar & Mobile Menu
const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 40);
});

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("active"));
  });
}

// Footer Year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Init
renderPortfolio("all");
renderCerts();