// Данные о песнях
const songs = [
    { id: 1, title: 'Blinding Lights', artist: 'The Weeknd', duration: 225, album: 'After Hours' },
    { id: 2, title: 'Anti-Hero', artist: 'Taylor Swift', duration: 200, album: 'Midnights' },
    { id: 3, title: 'Ella Baila Sola', artist: 'Bad Bunny, Eslabon Armado', duration: 235, album: 'Nadie Sabe Lo Que Va a Pasar Mañana' },
    { id: 4, title: 'As It Was', artist: 'Harry Styles', duration: 192, album: 'Harry\'s House' },
    { id: 5, title: 'Dance The Night', artist: 'Dua Lipa', duration: 215, album: 'Barbie the Album' },
    { id: 6, title: 'Levitating', artist: 'Dua Lipa ft. DaBaby', duration: 203, album: 'Future Nostalgia' },
    { id: 7, title: 'Good 4 U', artist: 'Olivia Rodrigo', duration: 178, album: 'SOUR' },
    { id: 8, title: 'Heat Waves', artist: 'Glass Animals', duration: 239, album: 'Dreamland' },
    { id: 9, title: 'Uptown Funk', artist: 'Mark Ronson ft. Bruno Mars', duration: 270, album: 'Uptown Special' },
    { id: 10, title: 'Don\'t Start Now', artist: 'Dua Lipa', duration: 212, album: 'Future Nostalgia' }
];

// Состояние плеера
let currentTrackIndex = 0;
let isPlaying = false;
let currentTime = 0;
let volume = 0.7;
let repeatMode = 0; // 0: no repeat, 1: repeat all, 2: repeat one
let isShuffle = false;

// DOM элементы
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const repeatBtn = document.getElementById('repeatBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const progressInput = document.getElementById('progressInput');
const progress = document.getElementById('progress');
const currentTimeDisplay = document.getElementById('currentTime');
const durationDisplay = document.getElementById('duration');
const volumeSlider = document.getElementById('volumeSlider');
const currentTrackTitle = document.getElementById('currentTrackTitle');
const currentTrackArtist = document.getElementById('currentTrackArtist');
const playerAlbumArt = document.getElementById('playerAlbumArt');
const queueList = document.getElementById('queueList');
const searchInput = document.getElementById('searchInput');
const navLinks = document.querySelectorAll('.nav-link');

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    initializePlayer();
    initializeNavigation();
    initializeSearch();
});

// Инициализация плеера
function initializePlayer() {
    updatePlayerDisplay();
    volumeSlider.addEventListener('change', (e) => {
        volume = e.target.value / 100;
    });

    playBtn.addEventListener('click', togglePlay);
    nextBtn.addEventListener('click', nextTrack);
    prevBtn.addEventListener('click', previousTrack);
    repeatBtn.addEventListener('click', toggleRepeat);
    shuffleBtn.addEventListener('click', toggleShuffle);
    progressInput.addEventListener('input', (e) => {
        currentTime = (e.target.value / 100) * songs[currentTrackIndex].duration;
        updateProgressDisplay();
    });

    // Имитация проигрывания
    startPlaybackSimulation();
}

// Кнопка play/pause
function togglePlay() {
    isPlaying = !isPlaying;
    updatePlayButton();
}

// Обновить кнопку play
function updatePlayButton() {
    if (isPlaying) {
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
    } else {
        playBtn.innerHTML = '<i class="fas fa-play"></i>';
    }
}

// Следующий трек
function nextTrack() {
    if (isShuffle) {
        currentTrackIndex = Math.floor(Math.random() * songs.length);
    } else {
        currentTrackIndex = (currentTrackIndex + 1) % songs.length;
    }
    currentTime = 0;
    updatePlayerDisplay();
    playBtn.click();
}

// Предыдущий трек
function previousTrack() {
    if (currentTime > 3) {
        currentTime = 0;
    } else {
        currentTrackIndex = (currentTrackIndex - 1 + songs.length) % songs.length;
        currentTime = 0;
    }
    updatePlayerDisplay();
}

// Переключение режима повтора
function toggleRepeat() {
    repeatMode = (repeatMode + 1) % 3;
    updateRepeatButton();
}

// Обновить кнопку повтора
function updateRepeatButton() {
    if (repeatMode === 0) {
        repeatBtn.style.color = 'var(--text-color)';
        repeatBtn.style.opacity = '0.6';
    } else if (repeatMode === 1) {
        repeatBtn.style.color = 'var(--primary-color)';
        repeatBtn.style.opacity = '1';
    } else {
        repeatBtn.style.color = 'var(--primary-color)';
        repeatBtn.innerHTML = '<i class="fas fa-redo"></i> <span style="font-size: 0.5em;">1</span>';
    }
}

// Переключение перемешивания
function toggleShuffle() {
    isShuffle = !isShuffle;
    if (isShuffle) {
        shuffleBtn.style.color = 'var(--primary-color)';
    } else {
        shuffleBtn.style.color = 'var(--text-color)';
        shuffleBtn.style.opacity = '0.6';
    }
}

// Имитация воспроизведения
function startPlaybackSimulation() {
    setInterval(() => {
        if (isPlaying) {
            currentTime += 0.1;
            if (currentTime >= songs[currentTrackIndex].duration) {
                if (repeatMode === 2) {
                    currentTime = 0;
                } else {
                    nextTrack();
                }
            }
            updateProgressDisplay();
        }
    }, 100);
}

// Обновить отображение прогресса
function updateProgressDisplay() {
    const duration = songs[currentTrackIndex].duration;
    const percentage = (currentTime / duration) * 100;
    progress.style.width = percentage + '%';
    progressInput.value = percentage;

    currentTimeDisplay.textContent = formatTime(currentTime);
    durationDisplay.textContent = formatTime(duration);
}

// Форматирование времени
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// Обновить отображение плеера
function updatePlayerDisplay() {
    const song = songs[currentTrackIndex];
    currentTrackTitle.textContent = song.title;
    currentTrackArtist.textContent = song.artist;
    playerAlbumArt.src = `https://via.placeholder.com/300x300?text=${encodeURIComponent(song.album)}`;

    updateQueueList();
    updateProgressDisplay();
}

// Обновить список очереди
function updateQueueList() {
    const queueItems = queueList.querySelectorAll('.queue-item');
    queueItems.forEach((item, index) => {
        if (index === currentTrackIndex) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Инициализация навигации
function initializeNavigation() {
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.getAttribute('data-section');
            scrollToSection(sectionId);
            updateActiveNavLink(link);
        });
    });
}

// Обновить активную ссылку навигации
function updateActiveNavLink(activeLink) {
    navLinks.forEach(link => link.classList.remove('active'));
    activeLink.classList.add('active');
}

// Скролл к секции
window.scrollToSection = function(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
};

// Инициализация поиска
function initializeSearch() {
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        if (searchTerm) {
            searchSongs(searchTerm);
        }
    });
}

// Функция поиска
function searchSongs(term) {
    const results = songs.filter(song =>
        song.title.toLowerCase().includes(term) ||
        song.artist.toLowerCase().includes(term)
    );

    if (results.length > 0) {
        console.log('Результаты поиска:', results);
        showSearchResults(results);
    }
}

// Показать результаты поиска
function showSearchResults(results) {
    // Можно добавить отображение результатов в модальное окно
    console.log(`Найдено ${results.length} результатов`);
    results.forEach(song => {
        console.log(`- ${song.title} от ${song.artist}`);
    });
}

// Создание плейлиста
window.createPlaylist = function() {
    const playlistName = prompt('Введите имя плейлиста:');
    if (playlistName) {
        alert(`Плейлист "${playlistName}" создан!`);
    }
};

// Обработчики кнопок воспроизведения
document.addEventListener('click', (e) => {
    if (e.target.closest('.play-btn')) {
        const item = e.target.closest('.trend-item');
        if (item) {
            const trackNumber = parseInt(item.querySelector('.trend-number').textContent);
            currentTrackIndex = trackNumber - 1;
            currentTime = 0;
            updatePlayerDisplay();
            isPlaying = true;
            updatePlayButton();
        }
    }

    if (e.target.closest('.play-album')) {
        currentTime = 0;
        isPlaying = true;
        updatePlayButton();
        scrollToSection('player');
    }

    if (e.target.closest('.play-playlist')) {
        currentTime = 0;
        isPlaying = true;
        updatePlayButton();
        scrollToSection('player');
    }
});

// Обработка прокрутки для обновления активной ссылки
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('.section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === current) {
            link.classList.add('active');
        }
    });
});

// Действительность прогресса двойного клика
progressInput.addEventListener('dblclick', (e) => {
    const rect = progressInput.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = (clickX / rect.width) * 100;
    currentTime = (percentage / 100) * songs[currentTrackIndex].duration;
    updateProgressDisplay();
});

// Горячие клавиши
document.addEventListener('keydown', (e) => {
    if (e.target === searchInput) return;

    switch (e.code) {
        case 'Space':
            e.preventDefault();
            togglePlay();
            break;
        case 'ArrowRight':
            nextTrack();
            break;
        case 'ArrowLeft':
            previousTrack();
            break;
    }
});

// Обновление длительности при загрузке
window.addEventListener('load', () => {
    updatePlayerDisplay();
    durationDisplay.textContent = formatTime(songs[currentTrackIndex].duration);
});

// Информация об элементах плейлиста
document.querySelectorAll('.queue-item').forEach((item, index) => {
    item.addEventListener('click', () => {
        currentTrackIndex = index;
        currentTime = 0;
        updatePlayerDisplay();
        isPlaying = true;
        updatePlayButton();
    });
});

console.log('%c🎵 Melody Hub - Музыкальный Портал', 'color: #1db954; font-size: 20px; font-weight: bold;');
console.log('%cДобро пожаловать в Melody Hub! Используйте Space для paузы/play, стрелки для переключения треков', 'color: #1db954');
