const canvas = document.getElementById("sequence-canvas");
const context = canvas.getContext("2d");

const frameCount = 26;
const currentFrame = index => (
  `./frame_${(index + 1).toString().padStart(4, '0')}.webp`
);

const images = [];
const sequence = {
  frame: 0
};

// Preload images
for (let i = 0; i < frameCount; i++) {
  const img = new Image();
  img.src = currentFrame(i);
  images.push(img);
}

// Function to handle resizing
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  render();
}

// Wait for the first image to load before initializing canvas size and render
images[0].onload = () => {
  resizeCanvas();
};

window.addEventListener('resize', resizeCanvas);

// GSAP ScrollTrigger configuration
gsap.registerPlugin(ScrollTrigger);

gsap.to(sequence, {
  frame: frameCount - 1,
  snap: "frame",
  ease: "none",
  scrollTrigger: {
    trigger: "body",
    start: "top top",
    end: "bottom bottom",
    scrub: true,
  },
  onUpdate: render
});

function render() {
  // Only render if image has loaded
  if (!images[sequence.frame] || !images[sequence.frame].complete) return;

  const img = images[sequence.frame];

  context.clearRect(0, 0, canvas.width, canvas.height);

  const canvasRatio = canvas.width / canvas.height;
  const imgRatio = img.width / img.height;

  let drawWidth = canvas.width;
  let drawHeight = canvas.height;

  // Object-fit cover logic
  if (canvasRatio > imgRatio) {
    // Canvas is wider than image (relative to height)
    drawHeight = canvas.width / imgRatio;
  } else {
    // Canvas is taller than image (relative to width)
    drawWidth = canvas.height * imgRatio;
  }

  // Center the image
  const dx = (canvas.width - drawWidth) / 2;
  const dy = (canvas.height - drawHeight) / 2;

  context.drawImage(img, dx, dy, drawWidth, drawHeight);
}
