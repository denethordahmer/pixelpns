document.addEventListener('DOMContentLoaded', function() {
    const character = document.getElementById('character');
    let x = 50;
    let y = 50;
    const speed = 5;

    function moveCharacter() {
        x += speed;
        if (x > window.innerWidth) {
            x = 0;
        }
        y += speed;
        if (y > window.innerHeight) {
            y = 0;
        }
        character.style.left = `${x}px`;
        character.style.top = `${y}px`;
    }

    setInterval(moveCharacter, 50);
});
