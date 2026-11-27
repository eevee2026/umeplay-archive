(() => {
  const journal = document.querySelector("#brand-journal");
  const stage = journal.querySelector(".journal-stage");
  const photo = stage.querySelector(".journal-photo");
  const before = stage.querySelector(".journal-before");
  const after = stage.querySelector(".journal-after");
  const play = journal.querySelector('[data-action="play"]');
  const count = journal.querySelector(".journal-count");
  const caption = journal.querySelector(".journal-caption");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const frames = [
    ["金色前厅", 1920, 1280], ["橙光吧台", 1934, 1280], ["临街灯牌", 1280, 1918],
    ["镜面入口", 1920, 1280], ["穿孔金属走廊", 1920, 1280], ["百叶灯箱", 1280, 1918],
    ["机械指尖", 1920, 1280], ["彩色录像带", 1918, 1280], ["橙光座舱", 1438, 960],
    ["展厅灯光装置", 1920, 1280], ["数字字标", 2134, 1000], ["白色终端", 1920, 1280],
    ["悬挂灯管", 1280, 1706], ["前厅放映区", 1920, 1280], ["装置特写", 1920, 1280],
    ["正面展台", 1920, 1280], ["线灯长廊", 2000, 1333], ["镜面楼梯", 1918, 1280],
    ["金属长椅", 1920, 1280]
  ];
  let current = 0;
  let visible = false;
  let playing = !motion.matches;
  let timer;
  let startPoint;
  let swiped = false;
  const wrap = index => (index + frames.length) % frames.length;
  const pad = number => String(number).padStart(2, "0");
  const url = index => "assets/journal/" + pad(index + 1) + ".jpg";

  function schedule() {
    clearTimeout(timer);
    play.textContent = playing ? "暂停" : "播放";
    play.setAttribute("aria-label", playing ? "暂停自动轮播" : "开始自动轮播");
    if (playing && visible && !document.hidden && !startPoint) {
      timer = setTimeout(() => show(current + 1), 5500);
    }
  }

  function show(index) {
    current = wrap(index);
    const [name, width, height] = frames[current];
    journal.style.setProperty("--ratio", width / height);
    photo.src = url(current);
    photo.alt = "UMEPLAY 前厅影像 · " + name;
    before.firstElementChild.src = url(wrap(current - 1));
    after.firstElementChild.src = url(wrap(current + 1));
    caption.textContent = name;
    count.textContent = pad(current + 1) + " / " + pad(frames.length);
    if (!motion.matches && photo.animate) {
      photo.animate([{opacity: .72}, {opacity: 1}], {duration: 260});
    }
    schedule();
  }

  function step(delta) {
    playing = false;
    show(current + delta);
  }
  before.onclick = journal.querySelector('[data-action="prev"]').onclick = () => step(-1);
  after.onclick = journal.querySelector('[data-action="next"]').onclick = () => step(1);
  play.onclick = () => { playing = !playing; schedule(); };
  journal.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    step(event.key === "ArrowRight" ? 1 : -1);
  });
  stage.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    startPoint = [event.clientX, event.clientY];
    swiped = false;
    event.target.setPointerCapture(event.pointerId);
    schedule();
  });
  stage.addEventListener("pointerup", event => {
    if (!startPoint || !event.isPrimary) return;
    const dx = event.clientX - startPoint[0];
    const dy = event.clientY - startPoint[1];
    startPoint = null;
    swiped = Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy);
    if (swiped) step(dx < 0 ? 1 : -1);
    else schedule();
  });
  stage.addEventListener("click", event => {
    if (swiped && event.detail) {
      event.stopPropagation();
      swiped = false;
    }
  }, true);
  stage.addEventListener("pointercancel", () => { startPoint = null; schedule(); });
  document.addEventListener("visibilitychange", schedule);
  motion.addEventListener("change", () => { playing = !motion.matches; schedule(); });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !after.firstElementChild.hasAttribute("src")) show(current);
    else schedule();
  }, {threshold: .15}).observe(stage);
  schedule();
})();
