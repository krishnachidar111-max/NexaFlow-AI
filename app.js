// ═══════════════════════════════════════════════════════════
// app.js — UI Controller for NexaFlow AI
// Handles DOM events, particles, scrolling, and report actions.
// ═══════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', function() {
  renderAgentCards();
  initParticles();
  animateCounters();

  // Navbar scroll shadow
  window.addEventListener('scroll', function() {
    var nav = document.getElementById('navbar');
    if (window.scrollY > 30) {
      nav.style.boxShadow = '0 4px 30px rgba(0,0,0,0.4)';
    } else {
      nav.style.boxShadow = 'none';
    }
  });
});

// ═══ SET SAMPLE TASK ═══
function setTask(text) {
  var el = document.getElementById('taskInput');
  el.value = text;
  el.focus();
  el.style.borderColor = '#6366f1';
  setTimeout(function() { el.style.borderColor = ''; }, 800);
}

// ═══ START PIPELINE ═══
function startPipeline() {
  var query = document.getElementById('taskInput').value.trim();
  if (!query) {
    var el = document.getElementById('taskInput');
    el.style.borderColor = '#ef4444';
    el.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.2)';
    el.setAttribute('placeholder', '⚠ Please enter a task or business idea first…');
    setTimeout(function() {
      el.style.borderColor = '';
      el.style.boxShadow = '';
      el.setAttribute('placeholder', 'e.g. Launch an eco-friendly clothing brand targeting Gen Z…');
    }, 2000);
    return;
  }
  if (pipelineRunning) return;

  // Disable button
  var btn = document.getElementById('btnExecute');
  btn.disabled = true;
  document.getElementById('btnIcon').textContent = '⏳';
  document.getElementById('btnText').textContent = 'Pipeline Running…';

  // Scroll to pipeline
  setTimeout(function() {
    document.getElementById('pipelineSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 200);

  // Execute
  executePipeline(query).then(function() {
    btn.disabled = false;
    document.getElementById('btnIcon').textContent = '▶';
    document.getElementById('btnText').textContent = 'Execute Pipeline';
  });
}

// ═══ REPORT ACTIONS ═══
function copyReport() {
  var text = document.getElementById('reportBody').innerText;
  navigator.clipboard.writeText(text).then(function() {
    var btn = event.target;
    btn.textContent = '✓ Copied!';
    setTimeout(function() { btn.textContent = '📋 Copy Report'; }, 2000);
  });
}

function downloadReport() {
  var text = document.getElementById('reportBody').innerText;
  var header = 'NEXAFLOW AI — FINAL REPORT\n';
  header += '══════════════════════════════════════\n\n';
  var content = header + text;
  var blob = new Blob([content], { type: 'text/plain' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'NexaFlow-AI-Report.txt';
  a.click();
  URL.revokeObjectURL(a.href);
}

function closeReport() {
  document.getElementById('reportOverlay').style.display = 'none';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function giveFeedback(positive, btn) {
  var bar = btn.parentElement;
  if (positive) {
    bar.innerHTML = '<span style="color:#10b981">👍 Thank you! Positive feedback recorded for model improvement.</span>';
  } else {
    bar.innerHTML = '<span style="color:#f59e0b">👎 Thanks — this session flagged for review and improvement.</span>';
  }
}

// ═══ HERO COUNTER ANIMATION ═══
function animateCounters() {
  var counters = document.querySelectorAll('[data-count]');
  counters.forEach(function(el) {
    var target = parseInt(el.getAttribute('data-count'));
    var step = Math.ceil(target / 40);
    var current = 0;
    var timer = setInterval(function() {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = current;
    }, 40);
  });
}

// ═══ PARTICLE BACKGROUND ═══
function initParticles() {
  var canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var particles = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // Create 50 particles
  for (var i = 0; i < 50; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 0.5,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.25 + 0.05,
      hue: Math.random() > 0.5 ? '99,102,241' : '34,211,238'
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw particles and connections
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      // Wrap around edges
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      // Draw dot
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + p.hue + ',' + p.alpha + ')';
      ctx.fill();

      // Draw connections to nearby particles
      for (var j = i + 1; j < particles.length; j++) {
        var p2 = particles[j];
        var dx = p.x - p2.x;
        var dy = p.y - p2.y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 140) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = 'rgba(99,102,241,' + (0.05 * (1 - dist / 140)) + ')';
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}
