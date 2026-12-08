document.addEventListener('DOMContentLoaded', function() {
    const penis = document.getElementById('penis');
    let x = 50;
    let y = 50;
    const speed = 5;

    function movePenis() {
        x += speed;
        if (x > window.innerWidth) {
            x = 0;
        }
        y += speed;
        if (y > window.innerHeight) {
            y = 0;
        }
        penis.style.left = `${x}px`;
        penis.style.top = `${y}px`;
    }

    setInterval(movePenis, 50);
});
