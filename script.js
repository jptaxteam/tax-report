document.addEventListener('DOMContentLoaded', () => {
    // 1. Seasonal Logic
    const mainBody = document.querySelector('.main-body');
    if (mainBody) {
        const month = new Date().getMonth() + 1; // 1-12
        let season = '';

        if (month >= 3 && month <= 5) {
            season = 'spring';
            document.getElementById('seasonal-title').innerText = '새로운 시작, 정평과 함께';
        } else if (month >= 6 && month <= 8) {
            season = 'summer';
            document.getElementById('seasonal-title').innerText = '뜨거운 열정, 시원한 세무 서비스';
        } else if (month >= 9 && month <= 11) {
            season = 'autumn';
            document.getElementById('seasonal-title').innerText = '결실의 계절, 든든한 파트너';
        } else {
            season = 'winter';
            document.getElementById('seasonal-title').innerText = '한 해의 마무리, 따뜻한 동행';
        }

        mainBody.classList.add(season);
    }

    // 2. Magnetic Button Logic
    const magneticBtn = document.getElementById('entry-btn');
    if (magneticBtn) {
        const wrap = magneticBtn.parentElement;

        wrap.addEventListener('mousemove', (e) => {
            const rect = wrap.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            magneticBtn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });

        wrap.addEventListener('mouseleave', () => {
            magneticBtn.style.transform = 'translate(0, 0)';
        });

        magneticBtn.addEventListener('click', () => {
            window.location.href = 'main.html';
        });
    }
});
