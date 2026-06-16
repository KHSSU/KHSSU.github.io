const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

navToggle?.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

const chipCanvas = document.querySelector("#chipCanvas");
const chipCtx = chipCanvas?.getContext("2d");

if (chipCanvas && chipCtx) {
  const traces = [
    [[92, 118], [185, 118], [185, 210], [235, 210]],
    [[420, 118], [335, 118], [335, 210], [285, 210]],
    [[92, 402], [190, 402], [190, 312], [235, 312]],
    [[420, 402], [330, 402], [330, 312], [285, 312]],
    [[260, 52], [260, 158], [260, 188]],
    [[260, 468], [260, 362], [260, 332]],
    [[64, 260], [150, 260], [205, 260], [230, 260]],
    [[456, 260], [370, 260], [315, 260], [290, 260]],
  ];

  const nodes = [
    [92, 118], [420, 118], [92, 402], [420, 402], [260, 52], [260, 468],
    [64, 260], [456, 260], [185, 118], [335, 118], [190, 402], [330, 402],
    [260, 188], [260, 332],
  ];

  const drawPath = (points, progress) => {
    chipCtx.beginPath();
    chipCtx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i += 1) {
      chipCtx.lineTo(points[i][0], points[i][1]);
    }
    chipCtx.strokeStyle = "rgba(78, 199, 193, 0.28)";
    chipCtx.lineWidth = 2;
    chipCtx.stroke();

    const segment = Math.floor(progress * (points.length - 1));
    const local = progress * (points.length - 1) - segment;
    const start = points[segment];
    const end = points[Math.min(segment + 1, points.length - 1)];
    const x = start[0] + (end[0] - start[0]) * local;
    const y = start[1] + (end[1] - start[1]) * local;

    chipCtx.beginPath();
    chipCtx.arc(x, y, 4.5, 0, Math.PI * 2);
    chipCtx.fillStyle = "rgba(240, 161, 95, 0.95)";
    chipCtx.shadowColor = "rgba(240, 161, 95, 0.85)";
    chipCtx.shadowBlur = 16;
    chipCtx.fill();
    chipCtx.shadowBlur = 0;
  };

  const drawChip = (time) => {
    chipCtx.clearRect(0, 0, chipCanvas.width, chipCanvas.height);

    chipCtx.save();
    chipCtx.translate(260, 260);
    chipCtx.rotate(Math.sin(time / 4200) * 0.025);
    chipCtx.translate(-260, -260);

    chipCtx.strokeStyle = "rgba(237, 243, 248, 0.12)";
    chipCtx.lineWidth = 1;
    for (let radius = 82; radius <= 212; radius += 26) {
      chipCtx.beginPath();
      chipCtx.arc(260, 260, radius, 0, Math.PI * 2);
      chipCtx.stroke();
    }

    traces.forEach((trace, index) => {
      const progress = ((time / 1700 + index * 0.13) % 1 + 1) % 1;
      drawPath(trace, progress);
    });

    chipCtx.fillStyle = "rgba(12, 20, 30, 0.96)";
    chipCtx.strokeStyle = "rgba(78, 199, 193, 0.7)";
    chipCtx.lineWidth = 2;
    chipCtx.beginPath();
    chipCtx.roundRect(190, 190, 140, 140, 12);
    chipCtx.fill();
    chipCtx.stroke();

    chipCtx.fillStyle = "rgba(78, 199, 193, 0.12)";
    chipCtx.fillRect(207, 207, 106, 106);

    nodes.forEach(([x, y], index) => {
      const pulse = 0.45 + Math.sin(time / 620 + index) * 0.3;
      chipCtx.beginPath();
      chipCtx.arc(x, y, 3 + pulse, 0, Math.PI * 2);
      chipCtx.fillStyle = `rgba(78, 199, 193, ${0.38 + pulse * 0.3})`;
      chipCtx.fill();
    });

    chipCtx.restore();
    requestAnimationFrame(drawChip);
  };

  requestAnimationFrame(drawChip);
}
