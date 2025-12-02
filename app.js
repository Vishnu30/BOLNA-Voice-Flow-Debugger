
// Static Bolna Voice Flow Debugger (vanilla JS)

// --- Data ----------------------------------------------------------

const flows = [
  {
    "id": "bolna-recruitment-demo",
    "name": "Recruitment – L1 Screening (India)",
    "description": "A sample Bolna-style flow for first-round screening of candidates for a sales role.",
    "type": "Recruitment",
    "language": "Hinglish, Hindi, English (IN)",
    "vertical": "Recruitment BPO",
    "nodes": [
      {
        "id": "greet_intro",
        "type": "system",
        "entry": true,
        "prompt": "Hi, main Bolna se bol raha hoon, calling on behalf of Acme Jobs. Am I speaking with {{candidate_name}}?",
        "expectedIntent": "confirm_identity",
        "languages": [
          "Hinglish",
          "Hindi",
          "English (IN)"
        ],
        "fallback": "Politely confirm name, ask if now is a good time, and offer to reschedule.",
        "tags": [
          "high_dropoff",
          "intro"
        ]
      },
      {
        "id": "check_experience",
        "type": "question",
        "prompt": "Great! This is a quick 5–7 minute screening call. Can you tell me about your recent experience in sales or customer-facing roles?",
        "expectedIntent": "share_experience",
        "languages": [
          "Hinglish",
          "Hindi",
          "English (IN)"
        ],
        "fallback": "If candidate is confused, explain this is about any job where they spoke to customers or clients.",
        "tags": [
          "signal",
          "experience"
        ]
      },
      {
        "id": "assess_language",
        "type": "question",
        "prompt": "This role needs you to speak fluent Hindi and basic English. Which languages are you comfortable speaking at work?",
        "expectedIntent": "share_languages",
        "languages": [
          "Hinglish",
          "Hindi",
          "English (IN)",
          "Marathi"
        ],
        "fallback": "If they say only regional language, confirm if they are open to training and basic Hindi.",
        "tags": [
          "eligibility"
        ]
      },
      {
        "id": "availability",
        "type": "question",
        "prompt": "This is a full-time role, 6 days a week with rotational shifts between 9am and 9pm. Are you comfortable with that schedule?",
        "expectedIntent": "confirm_availability",
        "languages": [
          "Hinglish",
          "Hindi",
          "English (IN)"
        ],
        "fallback": "Clarify shift timings and ask what constraints they have.",
        "tags": [
          "eligibility",
          "schedule"
        ]
      },
      {
        "id": "wrap_next_steps",
        "type": "system",
        "terminal": true,
        "prompt": "Thanks for sharing. Based on your responses, our recruitment team will review your profile. You&apos;ll get an update on WhatsApp or email within 24 hours. Do you have any questions for me?",
        "expectedIntent": "questions",
        "languages": [
          "Hinglish",
          "Hindi",
          "English (IN)"
        ],
        "fallback": "If they have questions the bot can&apos;t answer, acknowledge and say a human recruiter will clarify in the next call.",
        "tags": [
          "wrap_up"
        ]
      }
    ],
    "edges": [
      {
        "id": "e1",
        "from": "greet_intro",
        "to": "check_experience",
        "condition": "confirm"
      },
      {
        "id": "e2",
        "from": "greet_intro",
        "to": "wrap_next_steps",
        "condition": "not_interested"
      },
      {
        "id": "e3",
        "from": "check_experience",
        "to": "assess_language",
        "condition": "default"
      },
      {
        "id": "e4",
        "from": "assess_language",
        "to": "availability",
        "condition": "eligible"
      },
      {
        "id": "e5",
        "from": "assess_language",
        "to": "wrap_next_steps",
        "condition": "not_eligible"
      },
      {
        "id": "e6",
        "from": "availability",
        "to": "wrap_next_steps",
        "condition": "default"
      }
    ]
  },
  {
    "id": "bolna-collections-demo",
    "name": "Collections – Soft EMI Reminder (India BFSI)",
    "description": "A voice flow for gentle EMI repayment reminders and promise-to-pay capture.",
    "type": "Collections",
    "language": "Hindi, Hinglish, English (IN)",
    "vertical": "NBFC / Lending",
    "nodes": [
      {
        "id": "co_greet_intro",
        "type": "system",
        "entry": true,
        "prompt": "Namaste, main Bolna se bol raha hoon, calling on behalf of {{lender_name}}. Kya main {{customer_name}} se baat kar raha hoon?",
        "expectedIntent": "confirm_identity",
        "languages": [
          "Hindi",
          "Hinglish",
          "English (IN)"
        ],
        "fallback": "Politely verify if the number belongs to the customer or a family member and ask for best time to call.",
        "tags": [
          "intro",
          "compliance"
        ]
      },
      {
        "id": "co_disclosure_amount",
        "type": "system",
        "prompt": "Thank you. Aapka {{product_type}} ka EMI of ₹{{amount_due}} {{due_date}} tak due hai. Kya aapko iske baare mein information mili thi?",
        "expectedIntent": "acknowledge_due",
        "languages": [
          "Hindi",
          "Hinglish"
        ],
        "fallback": "If caller sounds confused, slowly repeat amount and due date and offer to send SMS/WhatsApp.",
        "tags": [
          "regulatory",
          "amount_callout"
        ]
      },
      {
        "id": "co_payment_intent",
        "type": "question",
        "prompt": "Aap payment kab tak karne ki planning kar rahe hain? Aaj, next 2 din, ya due date tak?",
        "expectedIntent": "share_payment_date",
        "languages": [
          "Hindi",
          "Hinglish"
        ],
        "fallback": "Ask for an approximate date or week if they can’t commit to a specific day.",
        "tags": [
          "promise_to_pay"
        ]
      },
      {
        "id": "co_capture_promise",
        "type": "system",
        "prompt": "Thank you. Main aapka commitment {{captured_date}} ke liye note kar raha hoon. Agar aapko koi difficulty ho rahi hai, humari support team aapko call kar sakti hai.",
        "expectedIntent": "confirm_promise",
        "languages": [
          "Hindi",
          "Hinglish",
          "English (IN)"
        ],
        "fallback": "If user sounds distressed, route for human review and express empathy.",
        "tags": [
          "sensitive",
          "review_flag"
        ]
      },
      {
        "id": "co_wrap",
        "type": "system",
        "terminal": true,
        "prompt": "Shukriya, {{customer_name}}. Aapko payment links SMS/WhatsApp par mil jayenge. Kya aapko aur koi sawal hai?",
        "expectedIntent": "questions",
        "languages": [
          "Hindi",
          "Hinglish"
        ],
        "fallback": "If they ask questions about charges, note them and promise a human follow-up.",
        "tags": [
          "wrap_up"
        ]
      }
    ],
    "edges": [
      {
        "id": "co_e1",
        "from": "co_greet_intro",
        "to": "co_disclosure_amount",
        "condition": "confirm"
      },
      {
        "id": "co_e2",
        "from": "co_greet_intro",
        "to": "co_wrap",
        "condition": "not_customer"
      },
      {
        "id": "co_e3",
        "from": "co_disclosure_amount",
        "to": "co_payment_intent",
        "condition": "acknowledge"
      },
      {
        "id": "co_e4",
        "from": "co_payment_intent",
        "to": "co_capture_promise",
        "condition": "shares_date"
      },
      {
        "id": "co_e5",
        "from": "co_capture_promise",
        "to": "co_wrap",
        "condition": "default"
      }
    ]
  },
  {
    "id": "bolna-support-demo",
    "name": "Customer Support – Order Status (D2C, India)",
    "description": "Self-serve order status flow for a D2C brand using WhatsApp + voice.",
    "type": "Customer Support",
    "language": "Hinglish, Hindi, English (IN)",
    "vertical": "D2C / Ecommerce",
    "nodes": [
      {
        "id": "su_greet_channel_pick",
        "type": "system",
        "entry": true,
        "prompt": "Hi! Main Bolna voice assistant bol raha hoon, {{brand_name}} ki taraf se. Aap apne order ka status check karna chahte hain, ya kisi aur cheez mein help chahiye?",
        "expectedIntent": "choose_intent",
        "languages": [
          "Hinglish",
          "Hindi",
          "English (IN)"
        ],
        "fallback": "Explain that they can say 'order status', 'return', or 'talk to agent'.",
        "tags": [
          "routing"
        ]
      },
      {
        "id": "su_collect_identifier",
        "type": "question",
        "prompt": "Please apna 10 digit mobile number bataye jo aapne order ke time use kiya tha.",
        "expectedIntent": "share_phone",
        "languages": [
          "Hinglish",
          "Hindi"
        ],
        "fallback": "If they don't remember, offer to use order ID instead.",
        "tags": [
          "pii",
          "lookup"
        ]
      },
      {
        "id": "su_read_status",
        "type": "system",
        "prompt": "Thanks. Aapka recent order {{order_id}} currently '{{order_status}}' stage par hai, expected delivery {{eta_date}}.",
        "expectedIntent": "acknowledge_status",
        "languages": [
          "Hinglish",
          "Hindi",
          "English (IN)"
        ],
        "fallback": "Repeat status more slowly if they sound confused.",
        "tags": [
          "status"
        ]
      },
      {
        "id": "su_post_status_options",
        "type": "question",
        "prompt": "Kya aapko delivery address change karna hai, delivery reschedule karni hai, ya bas itna hi kaafi hai?",
        "expectedIntent": "post_status_action",
        "languages": [
          "Hinglish",
          "Hindi"
        ],
        "fallback": "Offer to send a self-service link on WhatsApp.",
        "tags": [
          "self_serve"
        ]
      },
      {
        "id": "su_wrap",
        "type": "system",
        "terminal": true,
        "prompt": "Great, maine aapka request capture kar liya hai. Aapko updated details WhatsApp par mil jayenge. Kya main aapki kisi aur cheez mein help kar sakta hoon?",
        "expectedIntent": "questions",
        "languages": [
          "Hinglish",
          "Hindi",
          "English (IN)"
        ],
        "fallback": "If they have a complex issue, mark for human handoff.",
        "tags": [
          "wrap_up"
        ]
      }
    ],
    "edges": [
      {
        "id": "su_e1",
        "from": "su_greet_channel_pick",
        "to": "su_collect_identifier",
        "condition": "order_status"
      },
      {
        "id": "su_e2",
        "from": "su_collect_identifier",
        "to": "su_read_status",
        "condition": "validated_phone"
      },
      {
        "id": "su_e3",
        "from": "su_read_status",
        "to": "su_post_status_options",
        "condition": "default"
      },
      {
        "id": "su_e4",
        "from": "su_post_status_options",
        "to": "su_wrap",
        "condition": "default"
      }
    ]
  }
];

// --- State ---------------------------------------------------------

let activeFlowId = flows[0].id;
let selectedNodeId = flows[0].nodes[0].id;
let simulationHistory = [];
let simulationCurrentNodeId = null;
let logs = []; // used for diagnostics

// --- Helpers -------------------------------------------------------

function $(selector) {
  return document.querySelector(selector);
}

function create(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined && text !== null) el.textContent = text;
  return el;
}

function getActiveFlow() {
  return flows.find(f => f.id === activeFlowId) || flows[0];
}

function getNodesById(flow) {
  const map = {};
  (flow.nodes || []).forEach(n => (map[n.id] = n));
  return map;
}

function getEdgesByFrom(flow) {
  const map = {};
  (flow.edges || []).forEach(e => {
    if (!map[e.from]) map[e.from] = [];
    map[e.from].push(e);
  });
  return map;
}

function getEntryNode(flow) {
  return (flow.nodes || []).find(n => n.entry) || (flow.nodes || [])[0] || null;
}

// --- Rendering: sidebar & flows -----------------------------------

function renderFlowList() {
  const container = document.getElementById('flow-list');
  container.innerHTML = '';

  flows.forEach(f => {
    const btn = create('button', 'flow-item');
    if (f.id === activeFlowId) btn.classList.add('active');

    const pill = create('span', 'flow-pill', f.type || 'Voice Agent');
    const name = create('div', 'flow-name', f.name || 'Untitled flow');
    const meta = create('div', 'flow-meta', (f.language || 'Multi-lang') + ' · ' + ((f.nodes && f.nodes.length) || 0) + ' nodes');

    btn.appendChild(pill);
    btn.appendChild(name);
    btn.appendChild(meta);

    btn.addEventListener('click', function () {
      activeFlowId = f.id;
      const entry = getEntryNode(f);
      selectedNodeId = entry ? entry.id : (f.nodes[0] && f.nodes[0].id) || null;
      simulationHistory = [];
      simulationCurrentNodeId = entry ? entry.id : null;
      logs = [];
      renderAll();
    });

    container.appendChild(btn);
  });
}

function renderTopbar() {
  const flow = getActiveFlow();
  $('#flow-title').textContent = flow.name || 'Untitled flow';
  $('#flow-subtitle').textContent =
    flow.description || 'Debug and simulate your Bolna-style voice agents before going live.';
  $('#flow-language').textContent = flow.language || 'Multi-language (India-first)';
  $('#flow-vertical').textContent = flow.vertical || 'Generic use case';
}

// --- Rendering: conversation map ----------------------------------

function renderFlowGrid() {
  const flow = getActiveFlow();
  const nodes = flow.nodes || [];
  const edges = flow.edges || [];
  const outgoing = getEdgesByFrom(flow);

  const grid = document.getElementById('flow-grid');
  grid.innerHTML = '';

  $('#flow-metrics-badge').textContent = nodes.length + ' nodes · ' + edges.length + ' edges';

  nodes.forEach(function (node) {
    const card = create('button', 'flow-node');
    if (node.id === selectedNodeId) card.classList.add('selected');

    const header = create('div', 'flow-node-header');
    const type = create('span', 'flow-node-type', (node.type || 'message').toUpperCase());
    header.appendChild(type);
    if (node.entry) {
      header.appendChild(create('span', 'flow-node-entry', 'ENTRY'));
    }
    if (node.terminal) {
      header.appendChild(create('span', 'flow-node-terminal', 'END'));
    }

    const body = create('div', 'flow-node-body');
    const id = create('div', 'flow-node-id', node.id);
    var text = node.prompt || 'No prompt configured';
    if (text.length > 140) text = text.slice(0, 140) + '…';
    const prompt = create('div', 'flow-node-prompt', text);
    body.appendChild(id);
    body.appendChild(prompt);

    const footer = create('div', 'flow-node-footer');
    const flabel = create('div', 'flow-node-footer-label', 'BRANCHES');
    const branches = create('div', 'flow-node-branches');
    (outgoing[node.id] || []).forEach(function (edge) {
      const pill = create('span', 'branch-pill', (edge.condition || 'always') + ' → ' + edge.to);
      branches.appendChild(pill);
    });
    if (!(outgoing[node.id] || []).length) {
      branches.appendChild(create('span', 'branch-pill branch-pill-muted', 'No outgoing edges'));
    }
    footer.appendChild(flabel);
    footer.appendChild(branches);

    card.appendChild(header);
    card.appendChild(body);
    card.appendChild(footer);

    card.addEventListener('click', function () {
      selectedNodeId = node.id;
      renderNodeInspector();
      updateSimulationNodeFromSelection();
      renderFlowGrid();
    });

    grid.appendChild(card);
  });
}

// --- Rendering: node inspector ------------------------------------

function renderNodeInspector() {
  const flow = getActiveFlow();
  const nodesById = getNodesById(flow);
  const node = nodesById[selectedNodeId] || (flow.nodes && flow.nodes[0]);

  const container = document.getElementById('node-details-body');
  container.innerHTML = '';

  if (!node) {
    container.textContent = 'Select a node to inspect its configuration.';
    return;
  }

  function addField(labelText, value, isTextarea, placeholder) {
    const group = create('div', 'field-group');
    const label = create('label', 'field-label', labelText);
    const control = isTextarea ? create('textarea', 'field-textarea') : create('input', 'field-input');
    control.value = value || '';
    if (placeholder) control.placeholder = placeholder;
    control.disabled = true; // static prototype – read-only
    group.appendChild(label);
    group.appendChild(control);
    container.appendChild(group);
  }

  addField('NODE ID', node.id, false);
  addField('PROMPT / AGENT LINE', node.prompt, true);
  addField('EXPECTED USER INTENT', node.expectedIntent, false, 'e.g. confirm_address, share_pincode, decline_offer');
  addField('LANGUAGES & ACCENTS', (node.languages || []).join(', '), false, 'Hindi, Hinglish, English (IN)');
  addField('FALLBACK BEHAVIOUR', node.fallback, true, 'What should the agent do when ASR or intent confidence is low?');
  addField('OBSERVABILITY TAGS', (node.tags || []).join(', '), false, 'high_dropoff, payment_critical, escalation_candidate');
}

// --- Simulation ----------------------------------------------------

function resetSimulation() {
  const flow = getActiveFlow();
  const entry = getEntryNode(flow);
  simulationCurrentNodeId = entry ? entry.id : null;
  simulationHistory = [];
  logs = [];
  const agent = document.getElementById('sim-agent');
  agent.textContent = entry ? (entry.prompt || 'No prompt configured.') : 'No entry node configured.';

  const hist = document.getElementById('history-list');
  hist.innerHTML = '';
  hist.appendChild(create('div', 'history-empty', 'No turns yet. Type a response to start simulating.'));
}

function updateSimulationNodeFromSelection() {
  const flow = getActiveFlow();
  const nodesById = getNodesById(flow);
  const node = nodesById[selectedNodeId];
  if (!node) return;
  simulationCurrentNodeId = node.id;
  document.getElementById('sim-agent').textContent = node.prompt || 'No prompt configured.';
}

function stepSimulation() {
  const flow = getActiveFlow();
  const nodesById = getNodesById(flow);
  const edgesByFrom = getEdgesByFrom(flow);

  const currentNode = nodesById[simulationCurrentNodeId];
  if (!currentNode) return;

  const inputEl = document.getElementById('sim-input');
  const utterance = (inputEl.value || '').trim() || '<silence>';
  inputEl.value = '';

  const outgoing = edgesByFrom[currentNode.id] || [];
  let chosen = null;
  if (outgoing.length === 1) {
    chosen = outgoing[0];
  } else if (outgoing.length > 1) {
    chosen =
      outgoing.find(e => (e.condition || '').toLowerCase() === 'default') ||
      outgoing.find(e => utterance.toLowerCase().indexOf((e.condition || '').toLowerCase()) !== -1) ||
      outgoing[0];
  }

  const nextNode = chosen ? nodesById[chosen.to] : null;

  const stepRecord = {
    nodeId: currentNode.id,
    prompt: currentNode.prompt,
    user: utterance,
    edgeId: chosen ? chosen.id : null,
    to: nextNode ? nextNode.id : null
  };

  simulationHistory.push(stepRecord);
  logs.unshift({
    id: logs.length + 1,
    timestamp: new Date().toISOString(),
    kind: 'simulation-step',
    details: stepRecord
  });

  const hist = document.getElementById('history-list');
  hist.innerHTML = '';
  simulationHistory.slice().reverse().forEach(function (step) {
    const item = create('div', 'history-item');
    const meta = create('div', 'history-meta');
    meta.innerHTML = 'Node <span class="code-pill">' + step.nodeId + '</span> → ' + (step.to || 'end');
    const bubbles = create('div', 'history-bubbles');
    const bp = create('div', 'bubble bubble-agent');
    bp.textContent = step.prompt || '<no prompt>';
    const bu = create('div', 'bubble bubble-user');
    bu.textContent = step.user;
    bubbles.appendChild(bp);
    bubbles.appendChild(bu);
    item.appendChild(meta);
    item.appendChild(bubbles);
    hist.appendChild(item);
  });

  if (nextNode) {
    simulationCurrentNodeId = nextNode.id;
    document.getElementById('sim-agent').textContent = nextNode.prompt || 'No prompt configured.';
  } else {
    document.getElementById('sim-agent').textContent = 'Conversation ended at this node.';
  }
}

// --- Test suites ---------------------------------------------------

function defaultSuites(flow) {
  var len = (flow.nodes || []).length || 4;
  return [
    {
      id: 'happy-path',
      name: 'Happy path – ideal caller',
      description: 'Baseline call where everything goes as expected.',
      steps: len
    },
    {
      id: 'low-asr',
      name: 'Low ASR confidence',
      description: 'Stress test for noisy environments, accents, and silence.',
      steps: 6
    },
    {
      id: 'code-mix',
      name: 'Code-mixed Hinglish',
      description: 'Caller frequently switches between Hindi and English mid-sentence.',
      steps: 5
    }
  ];
}

let suiteState = defaultSuites(getActiveFlow()).map(function (s) {
  return Object.assign({}, s, { status: 'idle', lastRun: null });
});

function runSuite(suiteId) {
  suiteState = suiteState.map(function (s) {
    return s.id === suiteId ? Object.assign({}, s, { status: 'running' }) : s;
  });
  renderSuites();

  const suite = suiteState.find(function (s) { return s.id === suiteId; });
  const result = {
    passed: suite.id !== 'low-asr',
    latencyP95Ms: suite.id === 'low-asr' ? 820 : 540,
    asrConfidenceAvg: suite.id === 'low-asr' ? 0.82 : 0.93,
    turns: suite.steps
  };

  logs.unshift({
    id: logs.length + 1,
    timestamp: new Date().toISOString(),
    kind: 'test-suite-run',
    suiteId: suiteId,
    result: result
  });

  suiteState = suiteState.map(function (s) {
    return s.id === suiteId ? Object.assign({}, s, { status: result.passed ? 'passed' : 'failed', lastRun: result }) : s;
  });
  renderSuites();
  renderMetrics();
}

function renderSuites() {
  const container = document.getElementById('suite-list');
  container.innerHTML = '';
  suiteState.forEach(function (suite) {
    const card = create('div', 'suite-card');
    const header = create('div', 'suite-header');
    const left = document.createElement('div');
    const name = create('div', 'suite-name', suite.name);
    const desc = create('div', 'suite-description', suite.description);
    left.appendChild(name);
    left.appendChild(desc);

    const meta = create('div', 'suite-meta');
    const badge = create('span', 'suite-badge');
    badge.classList.add('status-' + suite.status);
    badge.textContent =
      suite.status === 'idle'
        ? 'Not run yet'
        : suite.status === 'running'
        ? 'Running'
        : suite.status === 'passed'
        ? 'Passed'
        : 'Attention';
    const btn = create('button', 'secondary-button', 'Run suite');
    btn.addEventListener('click', function () {
      runSuite(suite.id);
    });

    meta.appendChild(badge);
    meta.appendChild(btn);

    header.appendChild(left);
    header.appendChild(meta);
    card.appendChild(header);

    if (suite.lastRun) {
      const row = create('div', 'suite-metrics');
      function metric(label, value) {
        const m = create('div', 'metric-pill');
        m.appendChild(create('div', 'metric-label', label));
        m.appendChild(create('div', 'metric-value', value));
        return m;
      }
      row.appendChild(metric('P95 latency', suite.lastRun.latencyP95Ms + ' ms'));
      row.appendChild(metric('Avg. ASR confidence', (suite.lastRun.asrConfidenceAvg * 100).toFixed(1) + '%'));
      row.appendChild(metric('Turns per call', String(suite.lastRun.turns)));
      row.appendChild(metric('Result', suite.lastRun.passed ? 'Pass' : 'Investigate'));
      card.appendChild(row);
    }

    container.appendChild(card);
  });
}

// --- Metrics -------------------------------------------------------

function computeMetrics(flow, logsArr) {
  const totalNodes = (flow.nodes || []).length;
  const totalEdges = (flow.edges || []).length;
  const simSteps = logsArr.filter(function (l) { return l.kind === 'simulation-step'; });
  const testRuns = logsArr.filter(function (l) { return l.kind === 'test-suite-run'; });
  const failingSuites = testRuns.filter(function (r) { return !r.result.passed; }).length;
  const p95Latency = testRuns.length
    ? Math.max.apply(null, testRuns.map(function (r) { return r.result.latencyP95Ms; }))
    : null;

  return {
    totalNodes: totalNodes,
    totalEdges: totalEdges,
    totalSimSteps: simSteps.length,
    totalSuites: Array.from(new Set(testRuns.map(function (r) { return r.suiteId; }))).length,
    failingSuites: failingSuites,
    p95Latency: p95Latency
  };
}

function renderMetrics() {
  const flow = getActiveFlow();
  const metrics = computeMetrics(flow, logs);
  const grid = document.getElementById('metrics-grid');
  grid.innerHTML = '';

  function card(title, value, subtitle, extraClass) {
    const cardEl = create('div', 'metric-card');
    if (extraClass) cardEl.classList.add(extraClass);
    const label = create('div', 'metric-label', title);
    const val = create('div', 'metric-main-value', value);
    const sub = create('div', 'metric-main-sub', subtitle);
    cardEl.appendChild(label);
    cardEl.appendChild(val);
    cardEl.appendChild(sub);
    return cardEl;
  }

  grid.appendChild(
    card(
      'Flow complexity',
      metrics.totalNodes + ' nodes · ' + metrics.totalEdges + ' edges',
      'Make sure every branch has a defined fallback and escalation path.',
      'large'
    )
  );

  grid.appendChild(
    card(
      'Simulation coverage',
      metrics.totalSimSteps > 0 ? String(metrics.totalSimSteps) : 'No steps yet',
      'Use the inline simulator to walk through critical paths at least once.'
    )
  );

  grid.appendChild(
    card(
      'Scenario suites run',
      metrics.totalSuites + '/3',
      'Aim to run all suites before large hiring or collection drives.'
    )
  );

  const att = card(
    'Suites needing attention',
    String(metrics.failingSuites),
    'Fix these before going live to avoid caller frustration.'
  );
  att.querySelector('.metric-main-value').classList.add('accent');
  grid.appendChild(att);

  grid.appendChild(
    card(
      'Worst-case P95 latency',
      metrics.p95Latency ? metrics.p95Latency + ' ms' : 'Not measured',
      'Target < 700ms for natural, interruption-friendly conversations.'
    )
  );
}

// --- View switching & import --------------------------------------

function setView(view) {
  ['debugger', 'tests', 'metrics'].forEach(function (id) {
    document.getElementById('view-' + id).classList.toggle('hidden', id !== view);
  });
  document.querySelectorAll('.sidebar-nav-item').forEach(function (btn) {
    btn.classList.toggle('active', btn.dataset.view === view);
  });
}

function setupEvents() {
  document.querySelectorAll('.sidebar-nav-item').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setView(btn.dataset.view);
    });
  });

  document.getElementById('sim-reset').addEventListener('click', resetSimulation);
  document.getElementById('sim-send').addEventListener('click', stepSimulation);

  document.getElementById('toggle-import').addEventListener('click', function () {
    document.getElementById('import-panel').classList.toggle('hidden');
  });

  document.getElementById('import-btn').addEventListener('click', function () {
    const text = document.getElementById('import-text').value.trim();
    if (!text) return;
    try {
      const parsed = JSON.parse(text);
      if (!parsed.id) parsed.id = 'flow-' + Date.now();
      if (!parsed.name) parsed.name = 'Imported Flow';
      flows.push(parsed);
      activeFlowId = parsed.id;
      selectedNodeId = (parsed.nodes && parsed.nodes[0] && parsed.nodes[0].id) || null;
      suiteState = defaultSuites(parsed).map(function (s) {
        return Object.assign({}, s, { status: 'idle', lastRun: null });
      });
      resetSimulation();
      renderAll();
      document.getElementById('import-text').value = '';
      document.getElementById('import-panel').classList.add('hidden');
    } catch (e) {
      alert('Invalid JSON: ' + e.message);
    }
  });
}

function renderAll() {
  renderFlowList();
  renderTopbar();
  renderFlowGrid();
  renderNodeInspector();
  resetSimulation();
  suiteState = defaultSuites(getActiveFlow()).map(function (s) {
    return Object.assign({}, s, { status: 'idle', lastRun: null });
  });
  renderSuites();
  renderMetrics();
}

// --- Init ----------------------------------------------------------

window.addEventListener('DOMContentLoaded', function () {
  setupEvents();
  const entry = getEntryNode(getActiveFlow());
  simulationCurrentNodeId = entry ? entry.id : null;
  renderAll();
});
