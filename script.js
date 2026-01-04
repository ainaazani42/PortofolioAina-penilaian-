
		document.addEventListener("DOMContentLoaded", () => {
     
	 // sticy navbar
	
window.addEventListener("scroll", function() {
    // Pastikan nama class di querySelector ini sama dengan di HTML kamu
    const header = document.querySelector(".nav-container");
    
    // window.scrollY > 0 artinya efek aktif begitu scroll dimulai
    if (window.scrollY > 0) {
        header.classList.add("sticky");
    } else {
        header.classList.remove("sticky");
    }
});








    /* ================= TYPING EFFECT ================= */
    const texts = [
        "PPLG Student ",
        "Front End Developer ",
        "Web Developer ",
        "UI/UX Designer "
    ];

    let indexText = 0;
    let indexChar = 0;
    let isDeleting = false;
    const typingElement = document.getElementById("typing");

    if (typingElement) {
        function typingLoop() {
            const currentText = texts[indexText];

            typingElement.textContent = isDeleting
                ? currentText.slice(0, indexChar--)
                : currentText.slice(0, indexChar++);

            let speed = isDeleting ? 50 : 100;

            if (!isDeleting && indexChar === currentText.length) {
                speed = 2000;
                isDeleting = true;
            } else if (isDeleting && indexChar === 0) {
                isDeleting = false;
                indexText = (indexText + 1) % texts.length;
                speed = 500;
            }

            setTimeout(typingLoop, speed);
        }
        typingLoop();
    }

    /* ================= HAMBURGER MENU ================= */
    const hamburger = document.querySelector(".hamburger");
    const dropdown = document.querySelector(".dropdown");
    const closeBtn = document.querySelector(".close");

    if (hamburger && dropdown && closeBtn) {
        hamburger.addEventListener("click", () => {
            dropdown.classList.add("active");
        });

        closeBtn.addEventListener("click", () => {
            dropdown.classList.remove("active");
        });	
    }

    /* ======= AOS ====== */
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,   
            once: false,      
            mirror: true,    
            offset: 120,     
            anchorPlacement: 'top-bottom'
        });
    }
}); // Penutup DOMContentLoaded

/* ================= TAB SYSTEM (Di luar DOMContentLoaded) ================= */
function openTab(evt, tabName) {
    var i, tabcontent, tablinks;

    // Sembunyikan semua konten tab
    tabcontent = document.getElementsByClassName("tab-content");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }

    // Hapus class "active" dari semua tombol
    tablinks = document.getElementsByClassName("tab-btn");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].classList.remove("active");
    }

    // Tampilkan tab yang dipilih
    const selectedTab = document.getElementById(tabName);
    if (selectedTab) {
        selectedTab.style.display = "flex";
        evt.currentTarget.classList.add("active");
    }
}