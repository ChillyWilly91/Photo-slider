
const images = [
    'images/Rostov-image.png',
    'images/sochi-image.png', 
    'images/rostov-patrotic-image.png'
];



let currentIndex = 0;

const currentImage = document.getElementById('nowImage');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const links = document.querySelectorAll('a[href="#"]');



// Функция для обновления отображаемого изображения
function updateImage() {
    currentImage.src = images[currentIndex];

    updateActiveLink();
}

function updateActiveLink() {
    links.forEach((link, index) => {
        if (index === currentIndex) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// следующее изображение
function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    updateImage();
}

// предыдущее изображение
function prevImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateImage();
}

function goToImage(index) {
    currentIndex = index;
    updateImage();
}

// Обработчики событий для кнопок
nextBtn.addEventListener('click', nextImage);
prevBtn.addEventListener('click', prevImage);


links.forEach((link, index) => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        goToImage(index);
    });
});




