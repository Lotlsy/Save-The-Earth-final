document.addEventListener('DOMContentLoaded', function() {
    // ==================== INTRO ANIMATION ====================
    const solarSystemIntro = document.getElementById('solar-system-intro');
    const mainContent = document.getElementById('main-content');

    // Start zoom animation after 3 seconds
    setTimeout(function() {
        if (solarSystemIntro) {
            solarSystemIntro.classList.add('zoom-in');
        }
    }, 3000);

    // Start fade out after 7 seconds
    setTimeout(function() {
        if (solarSystemIntro) {
            solarSystemIntro.classList.add('fade-out');
        }
    }, 7000);

    // Remove intro completely after 8 seconds
    setTimeout(function() {
        if (solarSystemIntro && solarSystemIntro.parentNode) {
            solarSystemIntro.parentNode.removeChild(solarSystemIntro);
        }
    }, 8000);

    // ==================== TAB NAVIGATION ====================
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all tabs
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
            }

            // Scroll to top of content smoothly
            window.scrollTo({
                top: 200,
                behavior: 'smooth'
            });
        });
    });

    // ==================== BEFORE/AFTER SLIDER ====================
    const sliders = document.querySelectorAll('.before-after-slider');
    
    sliders.forEach(slider => {
        const handle = slider.querySelector('.slider-handle');
        const afterImage = slider.querySelector('.after-image');
        let isDragging = false;

        function updateSlider(x) {
            const rect = slider.getBoundingClientRect();
            const offsetX = x - rect.left;
            const percentage = Math.max(0, Math.min(100, (offsetX / rect.width) * 100));
            
            afterImage.style.clipPath = `polygon(0 0, ${percentage}% 0, ${percentage}% 100%, 0 100%)`;
            handle.style.left = `${percentage}%`;
        }

        // Mouse events
        handle.addEventListener('mousedown', () => {
            isDragging = true;
        });

        document.addEventListener('mousemove', (e) => {
            if (isDragging) {
                updateSlider(e.clientX);
            }
        });

        document.addEventListener('mouseup', () => {
            isDragging = false;
        });

        // Touch events for mobile
        handle.addEventListener('touchstart', (e) => {
            isDragging = true;
            e.preventDefault();
        });

        document.addEventListener('touchmove', (e) => {
            if (isDragging) {
                const touch = e.touches[0];
                updateSlider(touch.clientX);
                e.preventDefault();
            }
        });

        document.addEventListener('touchend', () => {
            isDragging = false;
        });

        // Click anywhere on slider to move
        slider.addEventListener('click', (e) => {
            if (e.target !== handle && !handle.contains(e.target)) {
                updateSlider(e.clientX);
            }
        });
    });

    // ==================== DRAGGABLE CARDS ====================
    const draggableCards = document.querySelectorAll('.draggable-card');
    let draggedElement = null;

    draggableCards.forEach(card => {
        card.addEventListener('dragstart', function(e) {
            draggedElement = this;
            this.classList.add('dragging');
            e.dataTransfer.effectAllowed = 'move';
        });

        card.addEventListener('dragend', function() {
            this.classList.remove('dragging');
            draggedElement = null;
        });

        card.addEventListener('dragover', function(e) {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            
            if (draggedElement !== this) {
                const container = this.parentNode;
                const cards = Array.from(container.querySelectorAll('.draggable-card'));
                const draggedIndex = cards.indexOf(draggedElement);
                const targetIndex = cards.indexOf(this);
                
                if (draggedIndex < targetIndex) {
                    container.insertBefore(draggedElement, this.nextSibling);
                } else {
                    container.insertBefore(draggedElement, this);
                }
            }
        });

        card.addEventListener('drop', function(e) {
            e.preventDefault();
        });
    });

    // ==================== MISSION TRACKER ====================
    const missionCheckboxes = document.querySelectorAll('.mission-checkbox');
    const progressCount = document.getElementById('progress-count');
    const progressFill = document.getElementById('progress-fill');
    const totalMissions = missionCheckboxes.length;

    function updateProgress() {
        const completedMissions = document.querySelectorAll('.mission-checkbox:checked').length;
        const progressPercentage = (completedMissions / totalMissions) * 100;
        
        if (progressCount) {
            progressCount.textContent = `${completedMissions}/${totalMissions} missions completed`;
        }
        
        if (progressFill) {
            progressFill.style.width = `${progressPercentage}%`;
        }
        
        // Celebration when all missions complete
        if (completedMissions === totalMissions && totalMissions > 0) {
            setTimeout(function() {
                alert('🎉 Congratulations! You\'ve completed all climate missions! You\'re making a real difference for our planet! 🌍💚\n\nKeep up the amazing work and inspire others to join the climate action movement!');
            }, 500);
        }
    }

    missionCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', updateProgress);
    });

    // Initialize progress on load
    updateProgress();

    // ==================== PLEDGE FORM ====================
    const pledgeForm = document.getElementById('pledgeForm');
    const formStatus = document.getElementById('formStatus');

    if (pledgeForm) {
        pledgeForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            const pledgeText = document.getElementById('pledge').value.trim();
            const nameText = document.getElementById('name').value.trim();
            
            if (pledgeText) {
                const displayName = nameText || 'Anonymous';
                formStatus.textContent = `✅ Thank you, ${displayName}! Your climate pledge has been recorded. Together we can make a difference!`;
                formStatus.className = 'form-status success';
                formStatus.style.display = 'block';
                
                // Reset form
                pledgeForm.reset();
                
                // Hide success message after 5 seconds
                setTimeout(function() {
                    formStatus.style.display = 'none';
                    formStatus.className = 'form-status';
                }, 5000);

                // Store pledge in localStorage (for demonstration)
                try {
                    const pledges = JSON.parse(localStorage.getItem('climatePledges') || '[]');
                    pledges.push({
                        name: displayName,
                        pledge: pledgeText,
                        date: new Date().toISOString()
                    });
                    localStorage.setItem('climatePledges', JSON.stringify(pledges));
                } catch (e) {
                    console.log('Could not save to localStorage');
                }
            }
        });
    }

    // ==================== SMOOTH SCROLL FOR LINKS ====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ==================== PARALLAX EFFECT (SUBTLE) ====================
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.info-card, .case-study-card');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.05;
            const yPos = -(scrolled * speed * (index % 3 + 1) / 10);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });

    // ==================== INTERSECTION OBSERVER FOR ANIMATIONS ====================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all cards for fade-in animation
    document.querySelectorAll('.info-card, .case-study-card, .tip-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // ==================== CONSOLE MESSAGE ====================
    console.log('%c🌍 Save The Earth! 🌿', 'font-size: 24px; color: #2e7d32; font-weight: bold;');
    console.log('%cTake action against climate change today!', 'font-size: 16px; color: #43a047;');
    console.log('%cEvery small action counts! 💚', 'font-size: 14px; color: #66bb6a;');
});
