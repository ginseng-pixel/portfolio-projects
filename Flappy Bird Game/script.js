let move_speed = 4.5;
let gravity = 0.6;

let plane = document.querySelector('.plane');
let img = document.getElementById('plane-1');

let plane_props = plane.getBoundingClientRect();
let background = document.querySelector('.background').getBoundingClientRect();
let score_val = document.querySelector('.score_val');
let message = document.querySelector('.message');
let score_title = document.querySelector('.score_title');

let game_state = 'Start';
img.style.display = 'none';
message.classList.add('messageStyle');

document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && game_state !== 'Play') {
        document.querySelectorAll('.building_sprite').forEach((e) => e.remove());
        img.style.display = 'block';
        plane.style.top = '40vh';
        plane.style.left = '25vw'; // starting horizontal position
        game_state = 'Play';
        message.innerHTML = '';
        score_title.innerHTML = 'Score : ';
        score_val.innerHTML = '0';
        message.classList.remove('messageStyle');
        play();
    }
});

function play() {
    let plane_dy = -8;

    // --- movement controls (added only once) ---
    document.addEventListener('keydown', (e) => {
        if (game_state === 'Play' && (e.key === 'ArrowUp' || e.key === ' ')) {
            plane_dy = -7.6;
        }
    });

    // --- gravity + plane motion ---
    function apply_gravity() {
        if (game_state !== 'Play') return;

        plane_dy += gravity;

        let currentTop = parseFloat(window.getComputedStyle(plane).getPropertyValue('top'));
        plane.style.top = currentTop + plane_dy + 'px';

        plane_props = plane.getBoundingClientRect();

        // Check boundaries (top & bottom)
        if (plane_props.top <= 0 || plane_props.bottom >= background.bottom) {
            endGame();
            return;
        }

        requestAnimationFrame(apply_gravity);
    }
    requestAnimationFrame(apply_gravity);

    // --- move buildings ---
    function move() {
        if (game_state !== 'Play') return;

        let building_sprite = document.querySelectorAll('.building_sprite');
        building_sprite.forEach((element) => {
            let building_props = element.getBoundingClientRect();
            plane_props = plane.getBoundingClientRect();

            // remove off-screen buildings
            if (building_props.right <= 0) {
                element.remove();
            } else {
                // collision detection
                if (
                    plane_props.left < building_props.left + building_props.width &&
                    plane_props.left + plane_props.width > building_props.left &&
                    plane_props.top < building_props.top + building_props.height &&
                    plane_props.top + plane_props.height > building_props.top
                ) {
                    endGame();
                    return;
                } else {
                    // increase score
                    if (
                        building_props.right < plane_props.left &&
                        building_props.right + move_speed >= plane_props.left &&
                        element.increase_score === '1'
                    ) {
                        score_val.innerHTML = +score_val.innerHTML + 1;
                    }
                    // move buildings left
                    element.style.left = building_props.left - move_speed + 'px';
                }
            }
        });

        requestAnimationFrame(move);
    }
    requestAnimationFrame(move);

    // --- generate buildings ---
    let building_seperation = 0;
    let building_gap = 35;

    function create_building() {
        if (game_state !== 'Play') return;

        if (building_seperation > 115) {
            building_seperation = 0;
            let building_posi = Math.floor(Math.random() * 43) + 8;

            let building_sprite_inv = document.createElement('div');
            building_sprite_inv.className = 'building_sprite';
            building_sprite_inv.style.top = building_posi - 70 + 'vh';
            building_sprite_inv.style.left = '100vw';
            document.body.appendChild(building_sprite_inv);

            let building_sprite = document.createElement('div');
            building_sprite.className = 'building_sprite';
            building_sprite.style.top = building_posi + building_gap + 'vh';
            building_sprite.style.left = '100vw';
            building_sprite.increase_score = '1';
            document.body.appendChild(building_sprite);
        }

        building_seperation++;
        requestAnimationFrame(create_building);
    }
    requestAnimationFrame(create_building);

    // --- optional forward drift (if desired) ---
    // function move_forward() {
    //     if (game_state !== 'Play') return;
    //     let currentLeft = parseFloat(window.getComputedStyle(plane).getPropertyValue('left'));
    //     plane.style.left = currentLeft + move_speed * 0.5 + 'px';
    //     requestAnimationFrame(move_forward);
    // }
    // requestAnimationFrame(move_forward);
}

// --- end game function ---
function endGame() {
    game_state = 'End';
    message.innerHTML = 'Game Over'.fontcolor('red') + '<br>Press Enter to Restart';
    message.classList.add('messageStyle');
    img.style.display = 'none';
    setTimeout(() => window.location.reload(), 1000);
}
