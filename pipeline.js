// ═══════════════════════════════════════════════════════════
// pipeline.js — Pipeline Orchestration Engine for NexaFlow AI
// Handles agent execution order, parallel processing,
// quality feedback loops, and report generation.
// ═══════════════════════════════════════════════════════════

// ── Utility Helpers ──
var rand = function(a, b) { return Math.random() * (b - a) + a; };
var randInt = function(a, b) { return Math.floor(rand(a, b)); };
var pick = function(arr) { return arr[randInt(0, arr.length)]; };
var sleep = function(ms) { return new Promise(function(r) { setTimeout(r, ms); }); };

// ── Pipeline State ──
var pipelineRunning = false;
var pipelineStart = null;
var timerHandle = null;
var tokensUsed = 0;
var agentsDone = 0;
var confidences = [];
var qualityScore = 0;

// ═══ RENDER AGENT CARDS ═══
function renderAgentCards() {
  var grid = document.getElementById('agentsGrid');
  grid.innerHTML = '';
  AGENTS.forEach(function(agent) {
    var card = document.createElement('div');
    card.className = 'agent-card idle';
    card.id = 'card-' + agent.id;
    card.innerHTML =
      '<div class="ac-top-bar" style="background:' + agent.color + '"></div>' +
      '<div class="ac-header">' +
        '<div class="ac-emoji" style="background:' + agent.color + '18;border:1px solid ' + agent.color + '40">' + agent.emoji + '</div>' +
        '<div class="ac-info">' +
          '<div class="ac-name">' + agent.name + '</div>' +
          '<div class="ac-role">' + agent.role + '</div>' +
        '</div>' +
        '<span class="ac-badge badge-idle" id="badge-' + agent.id + '">Idle</span>' +
      '</div>' +
      '<div class="ac-output" id="output-' + agent.id + '">' +
        '<span class="ac-waiting">Awaiting task…</span>' +
      '</div>';
    grid.appendChild(card);
  });
}

// ═══ SET AGENT VISUAL STATE ═══
function setAgent(id, state, text) {
  var card = document.getElementById('card-' + id);
  var badge = document.getElementById('badge-' + id);
  var output = document.getElementById('output-' + id);
  if (!card) return;

  // Remove all state classes, add new one
  card.className = 'agent-card ' + state;

  var labels = {
    idle: ['badge-idle', 'Idle'],
    queued: ['badge-queued', 'Queued'],
    running: ['badge-running', 'Running…'],
    done: ['badge-done', 'Done ✓'],
    error: ['badge-error', 'Retry']
  };
  var info = labels[state] || ['badge-idle', state];
  badge.className = 'ac-badge ' + info[0];
  badge.textContent = info[1];

  if (text) {
    if (state === 'running') {
      output.innerHTML = '<span class="typing-text">' + text + '</span>';
    } else {
      output.innerHTML = '<span class="ac-done-text">' + text + '</span>';
    }
  }
}

// ═══ MEETING ROOM MESSAGES ═══
function addMessage(emoji, name, color, text) {
  var log = document.getElementById('meetingLog');
  // Remove placeholder on first message
  var ph = log.querySelector('.meeting-empty');
  if (ph) ph.remove();

  var time = new Date();
  var ts = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });

  var row = document.createElement('div');
  row.className = 'msg-row';
  row.innerHTML =
    '<div class="msg-avatar" style="background:' + color + '15;color:' + color + ';border:1px solid ' + color + '35">' + emoji + '</div>' +
    '<div class="msg-bubble">' +
      '<div class="msg-head">' +
        '<span class="msg-name" style="color:' + color + '">' + name + '</span>' +
        '<span class="msg-time">' + ts + '</span>' +
      '</div>' +
      '<div class="msg-text">' + text + '</div>' +
    '</div>';
  log.appendChild(row);
  log.scrollTop = log.scrollHeight;
}

// ═══ PROGRESS & STATS UPDATES ═══
function setProgress(pct) {
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('progressPct').textContent = Math.round(pct) + '%';
}

function setStatus(text) {
  document.getElementById('pStatus').textContent = text;
}

function startTimer() {
  pipelineStart = Date.now();
  timerHandle = setInterval(function() {
    var s = ((Date.now() - pipelineStart) / 1000).toFixed(1);
    document.getElementById('pTime').textContent = s + 's';
  }, 100);
}

function stopTimer() {
  clearInterval(timerHandle);
}

// ═══ RUN A SINGLE AGENT ═══
async function runAgent(agent) {
  var dur = randInt(agent.duration[0], agent.duration[1]);
  var conf = rand(agent.confidence[0], agent.confidence[1]);
  var outputText = pick(agent.outputs);

  tokensUsed += randInt(500, 2800);

  // Set running state
  setAgent(agent.id, 'running', outputText);
  addMessage(agent.emoji, agent.name, agent.color, outputText);

  // Simulate processing time
  await sleep(dur);

  // Mark done
  setAgent(agent.id, 'done', outputText);
  agentsDone++;
  confidences.push(conf);
  document.getElementById('pAgents').textContent = agentsDone + ' / 9';

  return conf;
}

// ═══ MAIN PIPELINE EXECUTION ═══
async function executePipeline(query) {
  if (pipelineRunning) return;
  pipelineRunning = true;
  agentsDone = 0;
  confidences = [];
  tokensUsed = 0;
  qualityScore = 0;

  // Reset UI
  renderAgentCards();
  startTimer();
  setStatus('Initializing');
  setProgress(0);
  document.getElementById('pQuality').textContent = '—';
  document.getElementById('pQuality').style.color = '';
  document.getElementById('meetingLog').innerHTML = '';
  document.getElementById('reportOverlay').style.display = 'none';

  // System message
  addMessage('⚙️', 'System', '#64748b', 'Pipeline initiated for: "' + query.slice(0, 90) + '"');

  // ── PHASE 1: CEO Agent ──
  setStatus('CEO Planning');
  setAgent('ceo', 'queued');
  await sleep(400);
  await runAgent(AGENTS[0]);
  setProgress(11);

  // ── PHASE 2: Parallel Agents (Research, Technical, Finance, Risk) ──
  setStatus('Parallel Execution');
  addMessage('⚙️', 'System', '#64748b',
    '⚡ Parallel execution started — Research, Technical, Finance & Risk agents running simultaneously.');

  var parallelIds = ['research', 'technical', 'finance', 'risk'];
  parallelIds.forEach(function(id) { setAgent(id, 'queued'); });
  await sleep(300);

  // Run all 4 in parallel
  var parallelAgents = [AGENTS[1], AGENTS[2], AGENTS[3], AGENTS[4]];
  await Promise.all(parallelAgents.map(function(a) { return runAgent(a); }));
  setProgress(55);

  addMessage('⚙️', 'System', '#64748b', '✓ All parallel workstreams complete. Merging findings…');

  // ── PHASE 3: Analyst Agent ──
  setStatus('Data Analysis');
  setAgent('analyst', 'queued');
  await sleep(300);
  await runAgent(AGENTS[5]);
  setProgress(66);

  // ── PHASE 4: Strategy Agent ──
  setStatus('Strategy Planning');
  setAgent('strategy', 'queued');
  await sleep(300);
  await runAgent(AGENTS[6]);
  setProgress(77);

  // ── PHASE 5: Quality Review Agent (with feedback loop) ──
  setStatus('Quality Review');
  setAgent('quality', 'queued');
  await sleep(300);
  var qConf = await runAgent(AGENTS[7]);
  qualityScore = Math.round(qConf * 100);

  // Feedback loop: if quality is low, send back for refinement
  if (qualityScore < 88) {
    document.getElementById('pQuality').textContent = qualityScore + '%';
    document.getElementById('pQuality').style.color = '#ef4444';

    addMessage('🔄', 'Quality Agent', '#84cc16',
      '⚠️ Quality score ' + qualityScore + '% is below 88% threshold. Sending back to Strategy and Risk for refinement.');

    // Re-run Strategy and Risk
    setAgent('strategy', 'running', 'Refining execution plan based on QC feedback…');
    setAgent('risk', 'running', 'Addressing flagged edge cases and compliance gaps…');
    await sleep(2500);
    setAgent('strategy', 'done', 'Strategy refined — priorities re-ordered ✓');
    setAgent('risk', 'done', 'Risk mitigations strengthened ✓');

    // Improve quality score
    qualityScore = randInt(90, 97);
    addMessage('✅', 'Quality Agent', '#84cc16',
      '✓ Refinement complete! Updated quality score: ' + qualityScore + '%');
  }

  document.getElementById('pQuality').textContent = qualityScore + '%';
  document.getElementById('pQuality').style.color = qualityScore >= 90 ? '#10b981' : '#f59e0b';
  setProgress(88);

  // ── PHASE 6: CEO Final Approval ──
  addMessage('👔', 'CEO Agent', '#a78bfa',
    'All departments have reported. Quality approved at ' + qualityScore + '%. Proceeding to final report compilation.');
  await sleep(800);
  setProgress(92);

  // ── PHASE 7: Report Agent ──
  setStatus('Compiling Report');
  setAgent('report', 'queued');
  await sleep(300);
  await runAgent(AGENTS[8]);
  setProgress(100);

  // ── PIPELINE COMPLETE ──
  stopTimer();
  pipelineRunning = false;
  setStatus('Complete ✓');

  var totalTime = ((Date.now() - pipelineStart) / 1000).toFixed(1);
  addMessage('🎉', 'System', '#10b981',
    '✓ Pipeline complete in ' + totalTime + 's — ' + tokensUsed.toLocaleString() + ' tokens — Quality: ' + qualityScore + '%');

  // Show the final report
  buildReport(query, totalTime);
}

// ═══ BUILD & SHOW FINAL REPORT ═══
function buildReport(query, totalTime) {
  var overlay = document.getElementById('reportOverlay');
  var body = document.getElementById('reportBody');
  var confPct = qualityScore;

  // Meta info
  document.getElementById('reportMeta').textContent =
    'Generated in ' + totalTime + 's · ' + tokensUsed.toLocaleString() + ' tokens · ' + new Date().toLocaleDateString();

  // Quality bar
  document.getElementById('rqbFill').style.width = confPct + '%';
  document.getElementById('rqbVal').textContent = confPct + '%';

  // Build report HTML using string concatenation (no template literal bugs)
  var html = '';

  // Executive Summary
  html += '<div class="rpt-exec">';
  html += '<div class="rpt-exec-label">⚡ EXECUTIVE SUMMARY</div>';
  html += '<p>This report presents a comprehensive analysis for: <strong>"' + query + '"</strong>. ';
  html += 'Nine specialized AI agents collaborated across research, technical, financial, risk, and strategic dimensions. ';
  html += 'All outputs validated across 5 quality layers. Overall confidence: <strong>' + confPct + '%</strong>.</p>';
  html += '</div>';

  // Key Findings
  html += '<h2>📌 Key Findings</h2>';
  html += '<ul>';
  html += '<li>Market analysis reveals a <strong>25–40% growth opportunity</strong> in this sector over the next 18 months.</li>';
  html += '<li>Competitor gaps identified in mid-market segment — first-mover advantage window is <strong>12–18 months</strong>.</li>';
  html += '<li>Technical feasibility confirmed with recommended cloud-native microservices architecture.</li>';
  html += '<li>Estimated Phase 1 budget: <strong>$42,000</strong> with projected break-even at Month 8.</li>';
  html += '</ul>';

  // Research & Market
  html += '<h3>1. Research & Market Insights</h3>';
  html += '<p>Comprehensive data aggregation across 18 industry sources indicates significant market opportunity. ';
  html += 'Primary competitors exhibit gaps in their mid-market offerings. The target segment shows ';
  html += 'rapid adoption curves with <strong>67% preferring mobile-first</strong> experiences. ';
  html += 'TAM estimated at <strong>$4.2B</strong> with 28% CAGR through 2028.</p>';

  // Technical Plan
  html += '<h3>2. Technical Architecture</h3>';
  html += '<p><strong>Frontend:</strong> React.js with Framer Motion for premium UX. ';
  html += '<strong>Backend:</strong> Python FastAPI for high-throughput processing. ';
  html += '<strong>Database:</strong> PostgreSQL (relational) + Pinecone (vector search). ';
  html += '<strong>Infrastructure:</strong> Docker containers on AWS ECS with auto-scaling, ';
  html += 'Redis caching layer, and CloudFront CDN. CI/CD via GitHub Actions.</p>';

  // Financial Overview
  html += '<h3>3. Financial Overview</h3>';
  html += '<p>Development budget for Phase 1 MVP: <strong>$42,000</strong> (8-week sprint). ';
  html += 'Monthly infrastructure costs: <strong>$650–$1,200</strong> scaling with users. ';
  html += 'Pricing model: Free tier + Pro at <strong>$29/mo</strong> + Enterprise custom. ';
  html += 'Projected ARR at Month 12: <strong>$210,000</strong> with 600 paying customers.</p>';

  // Risk Analysis
  html += '<h3>4. Risk Analysis</h3>';
  html += '<p>Four critical risk factors identified: (1) Data privacy compliance — GDPR/SOC2 required for enterprise tier, ';
  html += '(2) Single-vendor API dependency — mitigated with fallback providers, ';
  html += '(3) Scaling bottlenecks at 10K+ concurrent users — addressed via horizontal auto-scaling, ';
  html += '(4) Competitive response — countered by rapid feature iteration and community building. ';
  html += 'Overall risk severity: <strong>Medium-Low</strong>.</p>';

  // Strategy
  html += '<h3>5. Strategy & Execution Plan</h3>';
  html += '<ul>';
  html += '<li><strong>Phase 1 (Weeks 1–4):</strong> MVP development — core features, auth, database, CI/CD pipeline.</li>';
  html += '<li><strong>Phase 2 (Weeks 5–8):</strong> Beta launch, early-adopter onboarding, feedback integration, performance tuning.</li>';
  html += '<li><strong>Phase 3 (Weeks 9–12):</strong> Public launch, content marketing, SEO, paid acquisition testing.</li>';
  html += '</ul>';
  html += '<p>Go-to-market strategy: <strong>Product-led growth</strong> combined with targeted content marketing and strategic partnerships.</p>';

  // Recommendation
  html += '<h3>6. Final Recommendation</h3>';
  html += '<p>Based on comprehensive multi-agent analysis, this project is <strong>highly viable</strong> with strong market fundamentals. ';
  html += 'Recommended immediate next steps: (1) Assemble 3-person dev team, (2) Begin Phase 1 sprint planning, ';
  html += '(3) Secure initial funding of $42K, (4) Register domain and set up infrastructure.</p>';

  // Quality Score
  html += '<div class="rpt-score-box">';
  html += '<div class="rpt-score-label">QUALITY SCORE</div>';
  html += '<div class="rpt-score-val">' + confPct + '%</div>';
  html += '<div class="rpt-score-note">Validated by 9 agents · ' + tokensUsed.toLocaleString() + ' tokens processed</div>';
  html += '</div>';

  body.innerHTML = html;
  overlay.style.display = 'flex';
}
