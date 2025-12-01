const bg1 = document.querySelector(".bg1");
const bg2 = document.querySelector(".bg2");
const menuIcon = document.querySelector('.menu-icon');
const menu = document.querySelector('.menu');
const section2 = document.querySelector('.section2');






setTimeout(() => {
    bg1.style.display = 'none';

}, 2300);

setTimeout(() => {
    bg2.style.display = 'block';
}, 2700);

menuIcon.addEventListener('mouseover', () => {
    menuIcon.style.display = 'none';
    menu.style.display = 'block';
})

menu.addEventListener('mouseleave', () => {

    setTimeout(() => {
        if (!menu.matches(':hover') && !menuIcon.matches(':hover')) {
            menu.style.display = 'none';
            menuIcon.style.display = 'block';

        }
    }, 500)
});



setTimeout(() => {
    section2.style.display = 'block';
}, 3500)

const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
        const about = document.querySelector('.about-below ');
        +
        about.classList.add('scaling')
        observer.disconnect();
    }
}, {
    threshold: 0.7,
});
observer.observe(document.querySelector('.about-below'));


let hasScrolled = false;

section2.addEventListener('scroll', () => {
    if (!hasScrolled) {
        // Add the background image style to section2
        section2.style.backgroundImage = "url('page_bg-overlay.png')";
        section2.style.backgroundSize = "cover";
        section2.style.backgroundRepeat = "no-repeat";
        section2.style.backgroundPosition = "center";
        
        hasScrolled = true;
    }
});


const characterNames = [
    'ethan', 'chris', 'mia', 'rose', 'duke',
    'miranda', 'dimitrescu', 'moreau', 'dona', 'heisenberg', 'houndwolf'
];


let currentIndex = 0;


const sliderLeft = document.querySelector('.slider-left');
const sliderRight = document.querySelector('.slider-right');
const thumbnails = document.querySelectorAll('.ch1 img, .ch2 img');
const characterDisplayArea = document.querySelector('.ch-main-big');



/**
 
 * @param {number} newIndex 
 */
function updateCharacterDisplay(newIndex) {
    
    const oldCharacterClass = characterNames[currentIndex];
    const oldCharacterElement = characterDisplayArea.querySelector(`.${oldCharacterClass}`);
    if (oldCharacterElement) {
        oldCharacterElement.style.display = 'none';
    }

  
    if (thumbnails[currentIndex]) {
        thumbnails[currentIndex].classList.remove('active');
    }

    
    currentIndex = newIndex;

   
    const newCharacterClass = characterNames[currentIndex];
    const newCharacterElement = characterDisplayArea.querySelector(`.${newCharacterClass}`);
    if (newCharacterElement) {
        newCharacterElement.style.display = 'flex'; 
    }

    
    if (thumbnails[currentIndex]) {
        thumbnails[currentIndex].classList.add('active');
    }
}




thumbnails.forEach((thumbnail, index) => {
    
    if (index === currentIndex) {
        thumbnail.classList.add('active');
    }


    thumbnail.addEventListener('click', () => {
        updateCharacterDisplay(index);
    });
});





sliderRight.addEventListener('click', () => {
    let newIndex = currentIndex + 1;

    if (newIndex >= characterNames.length) {
        newIndex = 0;
    }
    updateCharacterDisplay(newIndex);
});


sliderLeft.addEventListener('click', () => {
    let newIndex = currentIndex - 1;
   
    if (newIndex < 0) {
        newIndex = characterNames.length - 1;
    }
    updateCharacterDisplay(newIndex);
});


updateCharacterDisplay(currentIndex);




   const videoContainers = [
        document.querySelector('.vid1'),
        document.querySelector('.vid2'),
        document.querySelector('.vid3')
    ];
    const leftSlideBtn = document.querySelector('.left-slide-v2');
    const rightSlideBtn = document.querySelector('.right-slide-v2');
    const descriptionH2 = document.querySelector('.description-inner h2');
    const descriptionP = document.querySelector('.description-inner p');
    const videoNoElement = document.querySelector('.video-no');

    
    const slideContent = [
        {
            heading: '1.The Onslaught',
            paragraph: 'Resident Evil games have always been about escaping extreme situations. Take down aggressive foes with your own hands.',
            videoIndex: 0 
        },
        {
            heading: '2.Weapons',
            paragraph: 'You can allot weapons to quick slots so you can instantly change weapons depending on the situation.',
            videoIndex: 1 
        },
        {
            heading: '3.Defence',
            paragraph: 'Guard against attacks to reduce enemy damage, then kick the enemies back.',
            videoIndex: 2 
        }
    ];

    let currentSlide = 0; 

    
    function updateSlide() {
        const content = slideContent[currentSlide];

        
        descriptionH2.textContent = content.heading;
        descriptionP.textContent = content.paragraph;
        videoNoElement.textContent = `${(currentSlide + 1).toString().padStart(2, '0')} / ${slideContent.length.toString().padStart(2, '0')}`;

       
        videoContainers.forEach((container, index) => {
            const video = container.querySelector('video');
            const playIcon = container.querySelector('.play-icon');

            
            container.style.display = (index === currentSlide) ? 'block' : 'none';

           
            if (video) {
                video.pause();
                video.currentTime = 0; 
                video.load(); 
                
              
                if (index === currentSlide && playIcon) {
                    playIcon.style.display = 'block';
                }
            }
        });
    }

    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slideContent.length;
        updateSlide();
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + slideContent.length) % slideContent.length; 
        updateSlide();
    }

    
    rightSlideBtn.addEventListener('click', nextSlide);
    leftSlideBtn.addEventListener('click', prevSlide);

    
    videoContainers.forEach(container => {
        const video = container.querySelector('video');
        const playIcon = container.querySelector('.play-icon');

        if (video && playIcon) {
            
            playIcon.addEventListener('click', () => {
                video.play();
                playIcon.style.display = 'none'; 
            });

            
            video.addEventListener('ended', () => {
                playIcon.style.display = 'block'; 
                video.load();
            });
        }
    });

    
    updateSlide();

