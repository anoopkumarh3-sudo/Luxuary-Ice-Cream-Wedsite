// Initialize GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const frameCount = 80;
const currentFrame = index => (
    `hero/Ice_cream_explosion_of_ingredients_202605031436_${index.toString().padStart(3, '0')}.jpg`
);

const images = [];
const animationState = { frame: 0 };

document.addEventListener('DOMContentLoaded', () => {
    // 0. Hero Sequence Animation
    const canvas = document.getElementById('hero-canvas');
    const context = canvas.getContext('2d');

    const preloadImages = () => {
        for (let i = 0; i < frameCount; i++) {
            const img = new Image();
            img.src = currentFrame(i);
            images.push(img);
        }
    };

    const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        render();
    };

    const render = () => {
        const img = images[animationState.frame];
        if (!img || !img.complete) return;

        // Calculate object-fit: cover logic
        const imgRatio = img.width / img.height;
        const canvasRatio = canvas.width / canvas.height;
        let drawWidth, drawHeight, x, y;

        if (canvasRatio > imgRatio) {
            drawWidth = canvas.width;
            drawHeight = canvas.width / imgRatio;
            x = 0;
            y = (canvas.height - drawHeight) / 2;
        } else {
            drawWidth = canvas.height * imgRatio;
            drawHeight = canvas.height;
            x = (canvas.width - drawWidth) / 2;
            y = 0;
        }

        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(img, x, y, drawWidth, drawHeight);
    };

    // Play the sequence in a smooth loop
    const playSequence = () => {
        gsap.to(animationState, {
            frame: frameCount - 1,
            snap: 'frame',
            ease: 'none',
            duration: 6, // Adjusted to 6 seconds for a slower, cinematic feel
            repeat: -1,
            onUpdate: render
        });
    };

    preloadImages();
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    
    // Start playback once first few images are loaded
    images[0].onload = () => {
        render();
        playSequence();
    };

    // 1. Sticky Navbar Effect
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // 2. Hero Animations
    const tl = gsap.timeline();
    tl.from('.hero h1', {
        y: 100,
        opacity: 1, // Ensure visibility as per instructions
        duration: 1.2,
        ease: 'power4.out'
    })
    .from('.hero p', {
        y: 50,
        duration: 1,
        ease: 'power3.out'
    }, '-=0.8')
    .from('.hero .btn-group', {
        y: 30,
        duration: 1,
        ease: 'power3.out'
    }, '-=0.8');

    // 3. Scroll Reveal for Sections
    const revealSections = document.querySelectorAll('.reveal');
    revealSections.forEach(section => {
        gsap.from(section, {
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            y: 50,
            duration: 1,
            ease: 'power3.out'
        });
    });

    // 4. Flavor Cards Stagger
    gsap.from('.flavor-card', {
        scrollTrigger: {
            trigger: '.flavor-grid',
            start: 'top 75%'
        },
        y: 100,
        stagger: 0.2,
        duration: 1.2,
        ease: 'power4.out'
    });

    // 5. FAQ Accordion Logic
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all items
            faqItems.forEach(i => i.classList.remove('active'));
            
            // Toggle clicked item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // 6. Smooth Parallax for Hero Background
    gsap.to('#hero-canvas', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        },
        y: 100,
        ease: 'none'
    });
});
