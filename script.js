const frames = {
    'round': '<circle cx="60" cy="50" r="25" stroke="black" stroke-width="3" fill="none" /><circle cx="140" cy="50" r="25" stroke="black" stroke-width="3" fill="none" /><line x1="85" y1="50" x2="115" y2="50" stroke="black" stroke-width="3" />',
    'square': '<rect x="35" y="25" width="50" height="50" rx="5" stroke="black" stroke-width="3" fill="none" /><rect x="115" y="25" width="50" height="50" rx="5" stroke="black" stroke-width="3" fill="none" /><line x1="85" y1="50" x2="115" y2="50" stroke="black" stroke-width="3" />',
    'aviator': '<path d="M 35,35 Q 60,20 85,35 L 85,65 Q 60,85 35,65 Z" stroke="black" stroke-width="3" fill="none" /><path d="M 115,35 Q 140,20 165,35 L 165,65 Q 140,85 115,65 Z" stroke="black" stroke-width="3" fill="none" /><path d="M 85,40 Q 100,30 115,40" stroke="black" stroke-width="2" fill="none" /><line x1="85" y1="45" x2="115" y2="45" stroke="black" stroke-width="1" />'
};

const handles = {
    'thin': '<line x1="10" y1="50" x2="35" y2="50" stroke="black" stroke-width="2" /><line x1="165" y1="50" x2="190" y2="50" stroke="black" stroke-width="2" />',
    'thick': '<rect x="5" y="46" width="30" height="8" fill="black" /><rect x="165" y="46" width="30" height="8" fill="black" />',
    'wavy': '<path d="M 5,50 Q 20,40 35,50" stroke="black" stroke-width="3" fill="none" /><path d="M 165,50 Q 180,60 195,50" stroke="black" stroke-width="3" fill="none" />'
};

const preview = document.getElementById('preview');

let currentFrame = 'round';
let currentHandle = 'thin';

function renderEyeglasses(frameType, handleType) {
    const frameSVG = frames[frameType] || '';
    const handleSVG = handles[handleType] || '';

    // Combine them into a single SVG
    const svgContent = `
        <svg width="300" height="150" viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg">
            ${handleSVG} <!-- Handles drawn first so they appear behind frames if overlapping -->
            ${frameSVG}
        </svg>
    `;

    preview.innerHTML = svgContent;
    preview.setAttribute('aria-label', `Preview of eyeglasses with ${frameType} frames and ${handleType} handles`);
}

// Add event listeners for controls
document.querySelectorAll('.frame-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Update state
        currentFrame = e.target.dataset.type;

        // Update active class and aria-pressed
        document.querySelectorAll('.frame-btn').forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-pressed', 'false');
        });
        e.target.classList.add('active');
        e.target.setAttribute('aria-pressed', 'true');

        // Render
        renderEyeglasses(currentFrame, currentHandle);
    });
});

document.querySelectorAll('.handle-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Update state
        currentHandle = e.target.dataset.type;

        // Update active class and aria-pressed
        document.querySelectorAll('.handle-btn').forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-pressed', 'false');
        });
        e.target.classList.add('active');
        e.target.setAttribute('aria-pressed', 'true');

        // Render
        renderEyeglasses(currentFrame, currentHandle);
    });
});

// Initial render
renderEyeglasses(currentFrame, currentHandle);


// Step Navigation Logic
const stepFrames = document.getElementById('step-frames');
const stepHandles = document.getElementById('step-handles');
const stepFinish = document.getElementById('step-finish');

const btnToHandles = document.getElementById('next-to-handles');
const btnToFinish = document.getElementById('next-to-finish');
const btnRestart = document.getElementById('restart');

btnToHandles.addEventListener('click', () => {
    stepFrames.classList.add('hidden');
    stepHandles.classList.remove('hidden');
    stepHandles.querySelector('h3').focus();
});

btnToFinish.addEventListener('click', () => {
    stepHandles.classList.add('hidden');
    stepFinish.classList.remove('hidden');
    stepFinish.querySelector('h3').focus();
});

btnRestart.addEventListener('click', () => {
    stepFinish.classList.add('hidden');
    stepFrames.classList.remove('hidden');
    stepFrames.querySelector('h3').focus();
});
