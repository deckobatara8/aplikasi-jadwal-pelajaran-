// Data Jadwal Pelajaran (Senin - Sabtu)
const scheduleData = [
    // SENIN
    { day: "Senin", time: "07:00 - 08:30", subject: "Matematika", teacher: "Drs. Budi Santoso", room: "Ruang 101" },
    { day: "Senin", time: "08:30 - 10:00", subject: "Bahasa Indonesia", teacher: "Siti Nurhaliza, S.Pd", room: "Ruang 101" },
    { day: "Senin", time: "10:15 - 11:45", subject: "Fisika", teacher: "Eko Prasetyo, M.T", room: "Lab Fisika" },
    
    // SELASA
    { day: "Selasa", time: "07:00 - 08:30", subject: "Bahasa Inggris", teacher: "Sarah Johnson, M.Ed", room: "Lab Bahasa" },
    { day: "Selasa", time: "08:30 - 10:00", subject: "Kimia", teacher: "Dr. Rina Wijaya", room: "Lab Kimia" },
    { day: "Selasa", time: "10:15 - 11:45", subject: "Biologi", teacher: "Dewi Lestari, S.Si", room: "Ruang 102" },

    // RABU
    { day: "Rabu", time: "07:00 - 08:30", subject: "Sejarah Indonesia", teacher: "Ahmad Dahlan, M.Pd", room: "Ruang 101" },
    { day: "Rabu", time: "08:30 - 10:00", subject: "Informatika", teacher: "Rian Hidayat, S.Kom", room: "Lab Komputer" },
    { day: "Rabu", time: "10:15 - 11:45", subject: "Seni Budaya", teacher: "Maya Putri, S.Sn", room: "Ruang Seni" },

    // KAMIS
    { day: "Kamis", time: "07:00 - 08:30", subject: "Pendidikan Agama", teacher: "Ust. Agus Ma'ruf", room: "Ruang 101" },
    { day: "Kamis", time: "08:30 - 10:00", subject: "PPKn", teacher: "Hendra Gunawan, S.H", room: "Ruang 101" },
    { day: "Kamis", time: "10:15 - 11:45", subject: "Ekonomi", teacher: "Sri Wahyuni, S.E", room: "Ruang 103" },

    // JUMAT
    { day: "Jumat", time: "07:00 - 08:30", subject: "PJOK (Olahraga)", teacher: "Bambang Pamungkas, S.Pd", room: "Lapangan Utama" },
    { day: "Jumat", time: "08:30 - 10:00", subject: "Geografi", teacher: "Rudi Hartono, M.Sc", room: "Ruang 102" },

    // SABTU
    { day: "Sabtu", time: "07:30 - 09:00", subject: "Prakarya & KWU", teacher: "Nina Kartika, S.T", room: "Workshop" },
    { day: "Sabtu", time: "09:00 - 11:00", subject: "Ekstrakurikuler Wajib", teacher: "Tim Pembina", room: "Aula Sekolah" }
];

// Element DOM
const scheduleContainer = document.getElementById("scheduleContainer");
const searchInput = document.getElementById("searchInput");
const dayFilter = document.getElementById("dayFilter");
const emptyState = document.getElementById("emptyState");

// Fungsi untuk menampilkan data jadwal
function renderSchedule(data) {
    scheduleContainer.innerHTML = "";

    if (data.length === 0) {
        emptyState.classList.remove("hidden");
        return;
    }

    emptyState.classList.add("hidden");

    data.forEach(item => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <div class="card-header">
                <span class="day-tag">${item.day}</span>
                <span class="time-tag"><i class="fa-regular fa-clock"></i> ${item.time}</span>
            </div>
            <div class="card-body">
                <h3 class="subject-name">${item.subject}</h3>
                <div class="info-item">
                    <i class="fa-solid fa-user-tie"></i>
                    <span>${item.teacher}</span>
                </div>
                <div class="info-item">
                    <i class="fa-solid fa-location-dot"></i>
                    <span>${item.room}</span>
                </div>
            </div>
        `;

        scheduleContainer.appendChild(card);
    });
}

// Fungsi Filter & Search gabungan
function filterSchedule() {
    const searchValue = searchInput.value.toLowerCase();
    const selectedDay = dayFilter.value;

    const filteredData = scheduleData.filter(item => {
        // Cek filter hari
        const matchesDay = (selectedDay === "Semua") || (item.day === selectedDay);

        // Cek keyword pencarian (mata pelajaran, guru, atau ruang)
        const matchesSearch = item.subject.toLowerCase().includes(searchValue) ||
                              item.teacher.toLowerCase().includes(searchValue) ||
                              item.room.toLowerCase().includes(searchValue);

        return matchesDay && matchesSearch;
    });

    renderSchedule(filteredData);
}

// Event Listener
searchInput.addEventListener("input", filterSchedule);
dayFilter.addEventListener("change", filterSchedule);

// Render awal saat halaman dimuat
document.addEventListener("DOMContentLoaded", () => {
    renderSchedule(scheduleData);
});
