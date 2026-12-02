(function () {
  'use strict';

  /* ============================================================
     Фон: лёгкая сетка из точек и «пылинок»
     ============================================================ */

  var canvas = document.getElementById('bg-canvas');
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext('2d');
    var dots = [];
    var width = 0;
    var height = 0;
    var dpr = 1;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildDots();
    }

    function buildDots() {
      dots = [];
      var count = Math.round(Math.min(width, 1600) * height / 19000);
      count = Math.max(28, Math.min(count, 90));
      for (var i = 0; i < count; i += 1) {
        dots.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.5 + 0.4,
          vx: (Math.random() - 0.5) * 0.14,
          vy: (Math.random() - 0.5) * 0.14,
          a: Math.random() * 0.35 + 0.08
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      var glow = ctx.createRadialGradient(
        width * 0.72, height * 0.18, 0,
        width * 0.72, height * 0.18, Math.max(width, height) * 0.5
      );
      glow.addColorStop(0, 'rgba(255, 77, 148, 0.055)');
      glow.addColorStop(1, 'rgba(255, 77, 148, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      for (var i = 0; i < dots.length; i += 1) {
        var d = dots[i];
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < -10) d.x = width + 10;
        if (d.x > width + 10) d.x = -10;
        if (d.y < -10) d.y = height + 10;
        if (d.y > height + 10) d.y = -10;

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, ' + d.a + ')';
        ctx.fill();
      }

      requestAnimationFrame(draw);
    }

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      resize();
      draw && (function () {
        var glow = ctx.createRadialGradient(width * 0.72, height * 0.18, 0, width * 0.72, height * 0.18, Math.max(width, height) * 0.5);
        glow.addColorStop(0, 'rgba(255, 77, 148, 0.055)');
        glow.addColorStop(1, 'rgba(255, 77, 148, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
      })();
    } else {
      resize();
      draw();
    }

    window.addEventListener('resize', resize);
  }

  /* ============================================================
     Демо-окно Process Guard: переключение вкладок
     ============================================================ */

  var tabButtons = document.querySelectorAll('.gui-tab-btn');
  var panes = document.querySelectorAll('.gui-view-pane');

  Array.prototype.forEach.call(tabButtons, function (btn) {
    btn.addEventListener('click', function () {
      var name = btn.getAttribute('data-app-tab');
      Array.prototype.forEach.call(tabButtons, function (b) {
        b.classList.toggle('active', b === btn);
      });
      Array.prototype.forEach.call(panes, function (pane) {
        pane.classList.toggle('active', pane.id === 'pane-' + name);
      });
    });
  });
})();
