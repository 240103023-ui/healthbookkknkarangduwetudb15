const articles = [
    {
      id: 1,
      title: "Apa yang Harus Dilakukan Saat Kontraksi?",
      category: "kehamilan",
      categoryName: "Ibu Hamil",
      emoji: "🤰",
      visual: "pink",
      summary: "Kenali tanda kontraksi dan langkah yang perlu dilakukan saat persalinan mulai dekat.",
      content: `
        <h3>Mengenali kontraksi</h3>
        <p>Kontraksi adalah pengencangan otot rahim yang dapat terasa seperti perut mengencang atau kram. Kontraksi persalinan biasanya semakin teratur, kuat, dan sering.</p>
  
        <h3>Apa yang perlu dilakukan?</h3>
        <ol>
          <li>Catat kapan kontraksi mulai, berapa lama berlangsung, dan jarak antar kontraksi.</li>
          <li>Tenangkan diri, atur napas, dan minta pendamping menemani.</li>
          <li>Hubungi bidan atau fasilitas kesehatan untuk mendapatkan arahan kapan harus berangkat.</li>
          <li>Siapkan buku KIA, dokumen, dan perlengkapan persalinan.</li>
        </ol>
  
        <div class="article-warning">
          <strong>Segera cari pertolongan medis</strong>
          <p>Jika terjadi perdarahan, air ketuban keluar, nyeri perut hebat yang menetap, kejang, sesak napas, atau gerakan janin berkurang. Jangan menunggu kontraksi teratur jika ada tanda bahaya.</p>
        </div>
  
        <h3>Jangan lupa</h3>
        <p>Waktu berangkat ke fasilitas kesehatan dapat berbeda untuk setiap ibu. Ikuti arahan bidan atau dokter, terutama jika kehamilan memiliki risiko tertentu.</p>
      `
    },
    {
      id: 2,
      title: "Anak Jatuh dan Diduga Patah Tulang, Jangan Diurut!",
      category: "pertolongan",
      categoryName: "Pertolongan Pertama",
      emoji: "🩹",
      visual: "blue",
      summary: "Langkah awal yang aman agar cedera tidak semakin parah.",
      content: `
        <h3>Kenapa tidak boleh diurut?</h3>
        <p>Jika tulang patah atau bergeser, memijat, menarik, atau mencoba meluruskannya dapat memperparah cedera dan merusak jaringan di sekitarnya.</p>
  
        <h3>Langkah pertolongan pertama</h3>
        <ol>
          <li>Tenangkan anak dan jangan memaksanya berdiri atau berjalan.</li>
          <li>Jangan mengurut, menarik, atau mencoba meluruskan bagian yang cedera.</li>
          <li>Topang bagian yang cedera pada posisi paling nyaman. Jangan memaksa posisi tulang berubah.</li>
          <li>Jika ada luka, tutup dengan kasa atau kain bersih. Jangan mendorong tulang yang terlihat masuk kembali.</li>
          <li>Segera bawa anak ke fasilitas kesehatan untuk pemeriksaan.</li>
        </ol>
  
        <div class="article-warning">
          <strong>Segera ke IGD</strong>
          <p>Jika tulang terlihat menembus kulit, perdarahan hebat, bagian tubuh berubah bentuk, atau jari menjadi pucat, kebiruan, dingin, maupun mati rasa. Jika cedera berat atau tidak aman dipindahkan, hubungi layanan darurat.</p>
        </div>
  
        <h3>Yang perlu diingat</h3>
        <p>Jangan menggunakan ramuan atau pijatan untuk menggantikan pemeriksaan. Patah tulang perlu dinilai oleh tenaga kesehatan agar mendapatkan penanganan yang tepat.</p>
      `
    },
    {
      id: 3,
      title: "Makanan Bergizi untuk Ibu Hamil",
      category: "kehamilan",
      categoryName: "Ibu Hamil",
      emoji: "🥗",
      visual: "yellow",
      summary: "Pilihan makanan sehari-hari untuk membantu memenuhi kebutuhan gizi ibu dan janin.",
      content: `
        <h3>Makan beragam setiap hari</h3>
        <p>Ibu hamil membutuhkan makanan beragam dan bergizi. Tidak harus mahal, yang penting tersedia berbagai sumber zat gizi.</p>
  
        <ul>
          <li><strong>Protein:</strong> telur, ikan matang, tempe, tahu, atau kacang-kacangan.</li>
          <li><strong>Zat besi:</strong> daging, telur, sayuran hijau, dan makanan lain yang mengandung zat besi.</li>
          <li><strong>Buah dan sayur:</strong> pilih beragam jenis dan cuci hingga bersih.</li>
          <li><strong>Karbohidrat:</strong> nasi, kentang, jagung, atau sumber karbohidrat lainnya.</li>
        </ul>
  
        <h3>Hal penting lainnya</h3>
        <p>Minum tablet tambah darah sesuai anjuran tenaga kesehatan. Lakukan pemeriksaan kehamilan secara rutin dan tanyakan kebutuhan gizi yang sesuai dengan kondisi ibu.</p>
  
        <div class="article-warning">
          <strong>Perhatian</strong>
          <p>Jika ibu memiliki penyakit tertentu, alergi, atau kesulitan makan, konsultasikan pilihan makanan dengan bidan atau dokter.</p>
        </div>
      `
    },
    {
      id: 4,
      title: "Cara Mengatasi Demam pada Anak",
      category: "anak",
      categoryName: "Bayi dan Anak",
      emoji: "🌡️",
      visual: "blue",
      summary: "Kenali cara mengukur suhu dan tanda bahaya saat anak demam.",
      content: `
        <h3>Periksa suhu tubuh</h3>
        <p>Gunakan termometer jika tersedia. Demam umumnya berarti suhu tubuh mencapai 38°C atau lebih.</p>
  
        <h3>Yang bisa dilakukan di rumah</h3>
        <ul>
          <li>Berikan ASI atau cairan lebih sering sesuai usia anak.</li>
          <li>Biarkan anak beristirahat dan gunakan pakaian yang nyaman.</li>
          <li>Pantau suhu, aktivitas, minum, dan buang air kecil anak.</li>
          <li>Jangan menggunakan air es atau menggosok tubuh dengan alkohol untuk menurunkan demam.</li>
        </ul>
  
        <div class="article-warning">
          <strong>Segera periksa ke fasilitas kesehatan</strong>
          <p>Bayi berusia kurang dari 3 bulan dengan suhu 38°C atau lebih perlu segera dinilai tenaga kesehatan. Segera cari pertolongan jika anak sesak napas, kejang, sulit dibangunkan, tidak mau minum, atau menunjukkan tanda dehidrasi.</p>
        </div>
  
        <p>Obat penurun panas harus sesuai usia, berat badan, dan petunjuk tenaga kesehatan atau kemasan obat. Jangan memberikan aspirin kepada anak.</p>
      `
    },
    {
      id: 5,
      title: "Cara Menjaga Kesehatan Keluarga",
      category: "keluarga",
      categoryName: "Kesehatan Keluarga",
      emoji: "🏡",
      visual: "green",
      summary: "Kebiasaan sederhana untuk menjaga kesehatan seluruh anggota keluarga.",
      content: `
        <h3>Kebiasaan sehat setiap hari</h3>
        <ul>
          <li>Cuci tangan menggunakan sabun dan air mengalir, terutama sebelum makan dan setelah dari toilet.</li>
          <li>Konsumsi makanan beragam, termasuk sayur dan buah.</li>
          <li>Minum air yang aman dan cukup sepanjang hari.</li>
          <li>Jaga kebersihan rumah, kamar mandi, dan tempat penyimpanan air.</li>
          <li>Biasakan aktivitas fisik sesuai usia dan kondisi tubuh.</li>
          <li>Jaga waktu tidur dan istirahat yang cukup.</li>
        </ul>
  
        <h3>Periksa kesehatan secara rutin</h3>
        <p>Manfaatkan layanan posyandu, puskesmas, dan pemeriksaan kesehatan sesuai kebutuhan keluarga.</p>
      `
    },
    {
      id: 6,
      title: "Menjaga Kesehatan di Usia Lanjut",
      category: "lansia",
      categoryName: "Kesehatan Lansia",
      emoji: "👵",
      visual: "purple",
      summary: "Panduan sederhana untuk membantu lansia tetap aktif dan menjaga kesehatannya.",
      content: `
        <h3>Kebiasaan yang bermanfaat</h3>
        <ul>
          <li>Lakukan aktivitas fisik ringan sesuai kemampuan dan kondisi kesehatan.</li>
          <li>Konsumsi makanan beragam dan minum cukup.</li>
          <li>Pastikan rumah memiliki pencahayaan yang baik dan lantai tidak licin.</li>
          <li>Gunakan obat sesuai resep dan jangan mengubah dosis sendiri.</li>
          <li>Lakukan pemeriksaan kesehatan secara berkala.</li>
        </ul>
  
        <h3>Waspadai tanda bahaya</h3>
        <p>Jika muncul nyeri dada, sesak napas berat, kelemahan mendadak pada satu sisi tubuh, atau gangguan bicara mendadak, segera cari pertolongan darurat.</p>
      `
    }
  ];
  
  const articleGrid = document.getElementById("articleGrid");
  const articleHeading = document.getElementById("articleHeading");
  const searchInput = document.getElementById("searchInput");
  const searchForm = document.getElementById("searchForm");
  const categoryGrid = document.getElementById("categoryGrid");
  const showAllButton = document.getElementById("showAllButton");
  const emptyState = document.getElementById("emptyState");
  const resetSearch = document.getElementById("resetSearch");
  
  const modal = document.getElementById("articleModal");
  const modalClose = document.getElementById("modalClose");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalBack = document.getElementById("modalBack");
  
  let activeCategory = "semua";
  let searchQuery = "";
  
  const categoryNames = {
    semua: "Semua Artikel",
    kehamilan: "Ibu Hamil",
    anak: "Bayi dan Anak",
    pertolongan: "Pertolongan Pertama",
    keluarga: "Kesehatan Keluarga",
    lansia: "Kesehatan Lansia"
  };
  
  function getFilteredArticles() {
    return articles.filter(article => {
      const matchesCategory =
        activeCategory === "semua" ||
        article.category === activeCategory;
  
      const searchableText = (
        article.title + " " +
        article.summary + " " +
        article.categoryName + " " +
        article.content
      ).toLowerCase();
  
      const matchesSearch = searchableText.includes(searchQuery);
  
      return matchesCategory && matchesSearch;
    });
  }
  
  function renderArticles() {
    const filteredArticles = getFilteredArticles();
  
    articleGrid.innerHTML = "";
  
    articleHeading.textContent =
      searchQuery
        ? `Hasil Pencarian (${filteredArticles.length})`
        : categoryNames[activeCategory];
  
    emptyState.hidden = filteredArticles.length !== 0;
    articleGrid.hidden = filteredArticles.length === 0;
  
    filteredArticles.forEach(article => {
      const card = document.createElement("button");
  
      card.className = "article-card";
      card.type = "button";
  
      card.innerHTML = `
        <div class="article-visual visual-${article.visual}">
          <span>${article.emoji}</span>
        </div>
  
        <div class="article-info">
          <span class="article-category">${article.categoryName}</span>
          <h3>${article.title}</h3>
          <p>${article.summary}</p>
          <span class="article-read">Baca Selengkapnya →</span>
        </div>
      `;
  
      card.addEventListener("click", () => openArticle(article.id));
  
      articleGrid.appendChild(card);
    });
  }
  
  function selectCategory(category) {
    activeCategory = category;
    searchQuery = "";
    searchInput.value = "";
  
    document.querySelectorAll(".category-card").forEach(card => {
      card.classList.toggle(
        "selected",
        card.dataset.category === category
      );
    });
  
    renderArticles();
  
    document.getElementById("artikel").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
  
  function openArticle(id) {
    const article = articles.find(item => item.id === id);
  
    if (!article) return;
  
    document.getElementById("modalEmoji").textContent = article.emoji;
    document.getElementById("modalCategory").textContent = article.categoryName;
    document.getElementById("modalTitle").textContent = article.title;
    document.getElementById("modalSummary").textContent = article.summary;
    document.getElementById("modalBody").innerHTML = article.content;
  
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  
    modalClose.focus();
  }
  
  function closeArticle() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  
  function resetFilters() {
    activeCategory = "semua";
    searchQuery = "";
    searchInput.value = "";
  
    document.querySelectorAll(".category-card").forEach(card => {
      card.classList.remove("selected");
    });
  
    renderArticles();
  }
  
  searchForm.addEventListener("submit", event => {
    event.preventDefault();
  
    searchQuery = searchInput.value.trim().toLowerCase();
    activeCategory = "semua";
  
    renderArticles();
  
    document.getElementById("artikel").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
  
  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value.trim().toLowerCase();
    activeCategory = "semua";
    renderArticles();
  });
  
  categoryGrid.addEventListener("click", event => {
    const button = event.target.closest(".category-card");
  
    if (!button) return;
  
    selectCategory(button.dataset.category);
  });
  
  showAllButton.addEventListener("click", resetFilters);
  resetSearch.addEventListener("click", resetFilters);
  
  modalClose.addEventListener("click", closeArticle);
  modalBackdrop.addEventListener("click", closeArticle);
  modalBack.addEventListener("click", closeArticle);
  
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("open")) {
      closeArticle();
    }
  });
  
  const backToTop = document.getElementById("backToTop");
  
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 400);
  });
  
  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
  
  renderArticles();