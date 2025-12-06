const btn = document.getElementById("celebrate");
    const canvas = document.getElementById("confetti");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let confettis = [];

    btn.addEventListener("click", () => {
      
      document.querySelectorAll(".team img").forEach(img => {
        img.style.transform = "scale(1.3) rotate(360deg)";
        setTimeout(() => (img.style.transform = ""), 1000);
      });

      for (let i = 0; i < 250; i++) {
        confettis.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height - canvas.height,
          r: Math.random() * 6 + 2,
          d: Math.random() * 10 + 5,
          color: `hsl(${Math.random() * 360}, 100%, 60%)`,
          tilt: Math.random() * 10 - 10,
          tiltAngleIncremental: Math.random() * 0.07 + 0.05,
          tiltAngle: 0,
        });
      }

      animateConfetti();
    });

    function animateConfetti() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      confettis.forEach((c) => {
        c.tiltAngle += c.tiltAngleIncremental;
        c.y += 3;
        c.tilt = Math.sin(c.tiltAngle) * 15;

        ctx.beginPath();
        ctx.lineWidth = c.r;
        ctx.strokeStyle = c.color;
        ctx.moveTo(c.x + c.tilt + c.r / 2, c.y);
        ctx.lineTo(c.x + c.tilt, c.y + c.tilt + c.r / 2);
        ctx.stroke();
      });

      confettis = confettis.filter(c => c.y < canvas.height);
      if (confettis.length > 0) requestAnimationFrame(animateConfetti);
    }