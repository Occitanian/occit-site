document.querySelector("#current-year").textContent = new Date().getFullYear();

const lightbox = document.querySelector(".lightbox");
const image = lightbox.querySelector(".lightbox-image");
const caption = lightbox.querySelector(".lightbox-caption");
let frames = [];
let frameIndex = 0;
let trigger;

function showFrame(index) {
    frameIndex = (index + frames.length) % frames.length;
    const frame = frames[frameIndex];
    const label = frame.querySelector("img").alt;
    image.src = frame.href;
    image.alt = label;
    caption.textContent = `Кадр ${frameIndex + 1} из ${frames.length}`;
}

for (const gallery of document.querySelectorAll(".gallery-grid")) {
    gallery.addEventListener("click", event => {
        const link = event.target.closest("a");
        if (!link || !lightbox.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

        event.preventDefault();
        frames = Array.from(gallery.querySelectorAll("a"));
        trigger = link;
        showFrame(frames.indexOf(link));
        lightbox.showModal();
    });
}

for (const button of lightbox.querySelectorAll("[data-step]")) {
    button.addEventListener("click", () => showFrame(frameIndex + Number(button.dataset.step)));
}

lightbox.addEventListener("keydown", event => {
    const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!direction) return;

    event.preventDefault();
    showFrame(frameIndex + direction);
});

lightbox.addEventListener("click", event => {
    if (event.target !== lightbox) return;
    const bounds = lightbox.getBoundingClientRect();
    const outside = event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom;

    if (outside) lightbox.close();
});

lightbox.addEventListener("close", () => {
    image.removeAttribute("src");
    trigger?.focus();
});
