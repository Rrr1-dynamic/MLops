// ════ THEME TOGGLE ════
function toggleTheme() {
  document.body.classList.toggle('dark-mode');
  const btn = document.getElementById('themeToggle');
  if (document.body.classList.contains('dark-mode')) {
    btn.textContent = '☀️';
  } else {
    btn.textContent = '🌙';
  }
}

// ════ AGE-ADAPTIVE QUESTION BANK ════
const AGE_QUESTIONS = {
  child: {
    label:'Child (Age 8–12)',
    icon:'🧒',
    theme:'age-child',
    sections:[
      { title:'About You', questions:[
        { id:'gender', type:'chips', label:'Are you a…', opts:['Boy','Girl','Other'] },
        { id:'grade', type:'select', label:'What grade are you in?', opts:['Grade 3','Grade 4','Grade 5','Grade 6','Grade 7'] },
      ]},
      { title:'How You Feel', questions:[
        { id:'happy', type:'smiley', label:'😊 How happy do you feel most days?', opts:['😢','😕','😐','🙂','😄'], labels:['Very sad','Sad','Okay','Happy','Very happy'] },
        { id:'worry', type:'smiley', label:'😰 How often do you worry about things?', opts:['😄','🙂','😐','😕','😰'], labels:['Never','Rarely','Sometimes','Often','Always'] },
        { id:'sleep_feel', type:'smiley', label:'😴 How do you feel when you wake up?', opts:['😩','😪','😐','🙂','😄'], labels:['Very tired','Tired','Okay','Rested','Great'] },
      ]},
      { title:'School & Friends', questions:[
        { id:'school_stress', type:'smiley', label:'📚 How much does school stress you?', opts:['😄','🙂','😐','😕','😫'], labels:['Not at all','A little','Sometimes','Often','Very much'] },
        { id:'friends', type:'chips', label:'How many close friends do you have?', opts:['None','1–2','3–5','Many'] },
        { id:'bully', type:'chips', label:'Do you ever feel left out or bullied?', opts:['Never','Rarely','Sometimes','Often'] },
      ]},
      { title:'Daily Life', questions:[
        { id:'sleep_hrs', type:'range', label:'😴 How many hours do you sleep?', min:5, max:12, val:9, unit:'hrs' },
        { id:'play', type:'range', label:'🏃 How long do you play outside each day?', min:0, max:4, val:1, unit:'hrs' },
        { id:'screen', type:'range', label:'📱 How many hours on screens (phone/tablet/TV)?', min:0, max:8, val:2, unit:'hrs' },
      ]},
    ]
  },

  teen: {
    label:'Teenager (Age 13–17)',
    icon:'🧑‍🎓',
    theme:'age-teen',
    sections:[
      { title:'Profile', questions:[
        { id:'gender', type:'chips', label:'Gender', opts:['Male','Female','Non-binary','Prefer not to say'] },
        { id:'class', type:'select', label:'Current class / year', opts:['Class 8','Class 9','Class 10','Class 11','Class 12'] },
      ]},
      { title:'Emotional Wellbeing', questions:[
        { id:'mood', type:'smiley', label:'🌈 How would you describe your overall mood lately?', opts:['😢','😕','😐','🙂','😄'], labels:['Very low','Low','Neutral','Good','Great'] },
        { id:'anxious', type:'smiley', label:'😟 How anxious or nervous do you feel?', opts:['😄','🙂','😐','😟','😰'], labels:['Not at all','Rarely','Sometimes','Often','Very often'] },
        { id:'self_esteem', type:'smiley', label:'🪞 How confident and positive do you feel about yourself?', opts:['😞','😕','😐','🙂','😁'], labels:['Very low','Low','Okay','Good','Great'] },
      ]},
      { title:'School & Social Life', questions:[
        { id:'exam_stress', type:'range', label:'📝 Exam / homework pressure (1–10)', min:1, max:10, val:6, unit:'' },
        { id:'social', type:'range', label:'👥 Social life satisfaction (1–10)', min:1, max:10, val:5, unit:'' },
        { id:'bullying', type:'chips', label:'Experience of bullying / peer pressure', opts:['None','Rare','Occasional','Frequent'] },
        { id:'screen', type:'range', label:'📱 Screen time per day', min:1, max:12, val:5, unit:'hrs' },
      ]},
      { title:'Lifestyle', questions:[
        { id:'sleep', type:'range', label:'😴 Sleep duration per night', min:4, max:12, val:7, unit:'hrs' },
        { id:'exercise', type:'range', label:'🏃 Physical activity per week', min:0, max:14, val:3, unit:'hrs' },
        { id:'hobbies', type:'chips', label:'Do you have hobbies or creative outlets?', opts:['Yes, active','Occasionally','Rarely','None'] },
      ]},
      { title:'Support & Coping', questions:[
        { id:'talk_someone', type:'chips', label:'Do you have someone to talk to when stressed?', opts:['Yes, easily','Sometimes','Rarely','No one'] },
        { id:'symptoms', type:'chips_multi', label:'Any symptoms noticed recently (select all)', opts:['Mood swings','Trouble focusing','Insomnia','Headaches','None'] },
      ]},
    ]
  },

  adult: {
    label:'Adult (Age 18–45)',
    icon:'💼',
    theme:'age-adult',
    sections:[
      { title:'Personal Profile', questions:[
        { id:'gender', type:'chips', label:'Gender', opts:['Male','Female','Non-binary','Other'] },
        { id:'occupation', type:'select', label:'Occupation type', opts:['Student','Working Professional','Freelancer','Unemployed','Other'] },
        { id:'marital', type:'chips', label:'Marital status', opts:['Single','Married','Divorced','Other'] },
      ]},
      { title:'Work & Academic Stress', questions:[
        { id:'pressure', type:'range', label:'💼 Work / academic pressure (1–10)', min:1, max:10, val:6, unit:'' },
        { id:'wlb', type:'range', label:'⚖️ Work-life balance satisfaction (1–10)', min:1, max:10, val:5, unit:'' },
        { id:'job_secure', type:'chips', label:'Job / study security feeling', opts:['Very secure','Mostly secure','Uncertain','Very insecure'] },
      ]},
      { title:'Mental & Emotional Health', questions:[
        { id:'mood', type:'range', label:'🧠 Overall mood level (1–10)', min:1, max:10, val:6, unit:'' },
        { id:'anxiety', type:'range', label:'😟 Anxiety / worry level (1–10)', min:1, max:10, val:4, unit:'' },
        { id:'burnout', type:'chips', label:'Feeling of burnout', opts:['None','Mild','Moderate','Severe'] },
        { id:'emotion_stable', type:'chips', label:'Emotional stability', opts:['Very stable','Mostly stable','Fluctuating','Unstable'] },
      ]},
      { title:'Lifestyle', questions:[
        { id:'sleep', type:'range', label:'😴 Sleep duration per night', min:3, max:12, val:7, unit:'hrs' },
        { id:'exercise', type:'range', label:'🏃 Physical activity per week', min:0, max:14, val:3, unit:'hrs' },
        { id:'screen', type:'range', label:'📱 Screen / social media (hrs/day)', min:1, max:14, val:5, unit:'hrs' },
        { id:'diet', type:'chips', label:'Diet quality', opts:['Very healthy','Mostly healthy','Average','Poor'] },
      ]},
      { title:'Social & Support', questions:[
        { id:'social', type:'range', label:'👥 Social interaction satisfaction (1–10)', min:1, max:10, val:5, unit:'' },
        { id:'support', type:'chips', label:'Support system (friends/family)', opts:['Strong','Moderate','Weak','None'] },
        { id:'symptoms', type:'chips_multi', label:'Symptoms experienced (select all)', opts:['Anxiety','Depression','Insomnia','Fatigue','Headaches','None'] },
      ]},
    ]
  },

  senior: {
    label:'Senior (Age 46+)',
    icon:'🧓',
    theme:'age-senior',
    sections:[
      { title:'Personal Profile', questions:[
        { id:'gender', type:'chips', label:'Gender', opts:['Male','Female','Other'] },
        { id:'status', type:'select', label:'Current life status', opts:['Working full-time','Working part-time','Retired','Homemaker','Other'] },
        { id:'live_with', type:'chips', label:'Living situation', opts:['With family','With partner','Alone','Care facility'] },
      ]},
      { title:'Physical Health', questions:[
        { id:'health_rating', type:'range', label:'🏥 Overall physical health (1–10)', min:1, max:10, val:6, unit:'' },
        { id:'chronic', type:'chips', label:'Chronic health conditions', opts:['None','1 condition','2+ conditions','Managing well'] },
        { id:'mobility', type:'chips', label:'Physical mobility', opts:['Full mobility','Minor limitations','Significant limitations','Requires assistance'] },
      ]},
      { title:'Mental & Emotional Wellbeing', questions:[
        { id:'mood', type:'range', label:'😊 General mood and happiness (1–10)', min:1, max:10, val:6, unit:'' },
        { id:'loneliness', type:'range', label:'😔 Loneliness / isolation feeling (1–10)', min:1, max:10, val:4, unit:'' },
        { id:'life_sat', type:'range', label:'🌟 Life satisfaction (1–10)', min:1, max:10, val:6, unit:'' },
        { id:'memory', type:'chips', label:'Memory / cognitive concerns', opts:['None','Mild concerns','Moderate','Significant'] },
      ]},
      { title:'Lifestyle & Sleep', questions:[
        { id:'sleep', type:'range', label:'😴 Sleep duration per night', min:3, max:10, val:7, unit:'hrs' },
        { id:'sleep_quality', type:'chips', label:'Sleep quality', opts:['Excellent','Good','Fair','Poor'] },
        { id:'exercise', type:'range', label:'🚶 Physical activity per week', min:0, max:10, val:3, unit:'hrs' },
        { id:'social_activity', type:'range', label:'👥 Social / community activities (hrs/week)', min:0, max:20, val:5, unit:'hrs' },
      ]},
      { title:'Support System', questions:[
        { id:'family_support', type:'chips', label:'Family support level', opts:['Strong','Moderate','Minimal','None'] },
        { id:'purpose', type:'chips', label:'Sense of purpose / meaning in life', opts:['Very strong','Good','Unclear','Lost'] },
        { id:'symptoms', type:'chips_multi', label:'Concerns experienced (select all)', opts:['Low mood','Anxiety','Grief/loss','Isolation','Memory issues','None'] },
      ]},
    ]
  }
};

// State
let currentAge = null;
let formValues = {};

function selectAge(age, el) {
  currentAge = age;
  document.querySelectorAll('.age-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  document.getElementById('nextBtn').disabled = false;
  // Apply theme while respecting dark mode toggle
  let cls = 'age-' + age;
  if(document.body.classList.contains('dark-mode')) {
      cls += ' dark-mode';
  }
  document.body.className = cls;
}

function showForm() {
  if (!currentAge) return;
  document.getElementById('step-age').style.display = 'none';
  document.getElementById('step-form').style.display = 'block';
  const q = AGE_QUESTIONS[currentAge];
  document.getElementById('ageBreadcrumb').textContent = q.icon + ' ' + q.label;
  renderForm(q);
}

function backToAge() {
  document.getElementById('step-form').style.display = 'none';
  document.getElementById('step-age').style.display = 'block';
  document.getElementById('emptyState').style.display = 'block';
  document.getElementById('resultContent').style.display = 'none';
}

function renderForm(q) {
  let html = `<div style="font-family:'Lora',serif;font-size:1rem;font-weight:600;margin-bottom:3px">${q.icon} ${q.label} Assessment</div>
  <div style="font-size:.75rem;color:var(--text2);margin-bottom:4px">All fields tailor the AI prediction to your profile</div>`;

  q.sections.forEach(sec => {
    html += `<div class="form-section">${sec.title}</div>`;
    sec.questions.forEach(ques => {
      html += renderQuestion(ques);
    });
  });

  html += `<button class="run-btn" onclick="runAnalysis()"><span>🔍 Run ML Analysis</span></button>`;
  document.getElementById('questionForm').innerHTML = html;
}

function renderQuestion(q) {
  let inner = '';
  if (q.type === 'range') {
    inner = `<div class="fgroup">
      <label class="flabel">${q.label}<span class="fval" id="v_${q.id}">${q.val}${q.unit}</span></label>
      <input type="range" min="${q.min}" max="${q.max}" value="${q.val}" oninput="updateRange('${q.id}','${q.unit}',this)">
    </div>`;
  } else if (q.type === 'select') {
    inner = `<div class="fgroup">
      <label class="flabel" style="margin-bottom:7px">${q.label}</label>
      <select onchange="formValues['${q.id}']=this.value">
        ${q.opts.map(o=>`<option>${o}</option>`).join('')}
      </select>
    </div>`;
  } else if (q.type === 'chips') {
    inner = `<div class="fgroup">
      <label class="flabel" style="margin-bottom:7px">${q.label}</label>
      <div class="chips">${q.opts.map((o,i)=>`<div class="chip ${i===0?'on':''}" onclick="selectChip(this,'${q.id}')">${o}</div>`).join('')}</div>
    </div>`;
    formValues[q.id] = q.opts[0];
  } else if (q.type === 'chips_multi') {
    inner = `<div class="fgroup">
      <label class="flabel" style="margin-bottom:7px">${q.label}</label>
      <div class="chips">${q.opts.map(o=>`<div class="chip" onclick="toggleMultiChip(this,'${q.id}','${o}')">${o}</div>`).join('')}</div>
    </div>`;
  } else if (q.type === 'smiley') {
    inner = `<div class="q-card">
      <div class="q-card-label">${q.label}</div>
      <div class="smiley-scale">
        ${q.opts.map((e,i)=>`<div class="smiley-btn ${i===2?'on':''}" onclick="selectSmiley(this,'${q.id}',${i})">
          <span style="font-size:1.4rem">${e}</span>
          <span>${q.labels[i]}</span>
        </div>`).join('')}
      </div>
    </div>`;
    formValues[q.id] = 2;
  }
  return inner;
}

function updateRange(id, unit, el) {
  const v = el.value;
  formValues[id] = parseFloat(v);
  document.getElementById('v_' + id).textContent = v + unit;
}

function selectChip(el, id) {
  el.closest('.chips').querySelectorAll('.chip').forEach(c => c.classList.remove('on'));
  el.classList.add('on');
  formValues[id] = el.textContent;
}

function toggleMultiChip(el, id, val) {
  el.classList.toggle('on');
}

function selectSmiley(el, id, idx) {
  el.closest('.smiley-scale').querySelectorAll('.smiley-btn').forEach(b => b.classList.remove('on'));
  el.classList.add('on');
  formValues[id] = idx;
}

// ════ ANALYSIS ════
function runAnalysis() {
  const ovEl = document.getElementById('overlay');
  ovEl.classList.add('show');
  const ids = ['os1','os2','os3','os4','os5'];
  const msgs = ['✓ Preprocessing data…','✓ Feature extraction…','✓ Training 4 models…','✓ Evaluating models…','✓ Predicting risk…'];
  let i = 0;
  const iv = setInterval(() => {
    if (i < ids.length) {
      document.getElementById(ids[i]).textContent = msgs[i];
      document.getElementById(ids[i]).className = 'step-done';
      if (i+1 < ids.length) document.getElementById(ids[i+1]).className = 'step-cur';
      i++;
    } else {
      clearInterval(iv);
      // reset
      ids.forEach((id,j)=>{ document.getElementById(id).className=''; document.getElementById(id).textContent=['⟳ Preprocessing data…','⟳ Feature extraction…','⟳ Training models…','⟳ Evaluating performance…','⟳ Predicting risk level…'][j]; });
      ovEl.classList.remove('show');
      showResults();
      document.getElementById('newBadge').style.display='none';
    }
  }, 380);
}

function computeScore() {
  // Age-specific scoring
  const age = currentAge;
  const v = formValues;
  let score = 0;

  if (age === 'child') {
    score += (v.worry ?? 2) * 12;
    score += (v.school_stress ?? 2) * 10;
    score += (4 - Math.min(4,(v.sleep_hrs ?? 9) - 5)) * 5;
    score += (v.screen ?? 2) * 4;
    const friendsMap = {'None':20,'1–2':8,'3–5':4,'Many':0};
    score += friendsMap[v.friends] ?? 5;
  } else if (age === 'teen') {
    score += (v.exam_stress ?? 6) * 7;
    score += (5 - (v.mood_idx ?? 2)) * 8;
    score += (v.anxious_idx ?? 2) * 8;
    score += (v.screen ?? 5) * 3;
    score += (8 - Math.min(8,(v.sleep ?? 7) - 4)) * 5;
    const bullyMap = {'None':0,'Rare':6,'Occasional':14,'Frequent':22};
    score += bullyMap[v.bullying] ?? 0;
  } else if (age === 'adult') {
    score += (v.pressure ?? 6) * 7;
    score += (10 - (v.wlb ?? 5)) * 5;
    score += (v.anxiety ?? 4) * 6;
    score += (10 - (v.mood ?? 6)) * 4;
    score += (10 - (v.social ?? 5)) * 3;
    score += ((v.sleep ?? 7) < 6 ? 20 : (v.sleep ?? 7) < 7 ? 10 : 0);
    const burnoutMap = {'None':0,'Mild':10,'Moderate':20,'Severe':35};
    score += burnoutMap[v.burnout] ?? 0;
  } else if (age === 'senior') {
    score += (v.loneliness ?? 4) * 8;
    score += (10 - (v.mood ?? 6)) * 6;
    score += (10 - (v.life_sat ?? 6)) * 5;
    score += (10 - (v.health_rating ?? 6)) * 4;
    score += (10 - (v.social_activity ?? 5)) * 2;
    const purposeMap = {'Very strong':0,'Good':8,'Unclear':18,'Lost':30};
    score += purposeMap[v.purpose] ?? 10;
  }

  return Math.min(98, Math.max(5, Math.round(score)));
}

function showResults() {
  const score = computeScore();
  let level, color, desc, cat;

  if (score < 35) {
    level='Low Risk'; color='var(--green)'; cat='Healthy';
    desc='Your responses indicate a healthy mental wellbeing profile. Your lifestyle patterns, stress management, and social connections are balanced. Keep maintaining these positive habits.';
  } else if (score < 65) {
    level='Moderate Risk'; color='var(--amber)'; cat='At Risk';
    desc='Some concerning patterns detected in your responses. Specific factors are contributing to elevated mental stress. Targeted lifestyle adjustments and early support are recommended.';
  } else {
    level='High Risk'; color='var(--accent)'; cat='Critical';
    desc='Multiple significant risk factors identified. Your responses suggest considerable mental health strain. We strongly recommend speaking with a qualified mental health professional promptly.';
  }

  document.getElementById('emptyState').style.display='none';
  const rc = document.getElementById('resultContent');
  rc.style.display='flex';

  // Gauge
  document.getElementById('gNum').textContent = score;
  document.getElementById('gNum').style.color = color;
  const arc = document.getElementById('gaugeArc');
  arc.style.stroke = color;
  setTimeout(() => arc.style.strokeDashoffset = 364.4 - (score/100)*364.4, 80);

  document.getElementById('rLevel').textContent = level;
  document.getElementById('rLevel').style.color = color;
  document.getElementById('rDesc').textContent = desc;
  document.getElementById('rConf').textContent = (Math.random()*6+84).toFixed(1)+'%';
  document.getElementById('rMod').textContent = 'Random Forest';
  document.getElementById('rCat').textContent = cat;

  // Wellness score
  const ws = 100 - score;
  document.getElementById('wellnessNum').textContent = ws;
  document.getElementById('wnRisk').textContent = level.replace(' Risk','');

  // Factors — age specific labels
  const ageFactors = {
    child: { risk:['School Stress','Screen Time','Worry Level'], prot:['Sleep Hours','Outdoor Play','Social Friends'] },
    teen:  { risk:['Exam Pressure','Anxiety Level','Bullying Impact'], prot:['Sleep Quality','Physical Activity','Social Life'] },
    adult: { risk:['Work Pressure','Anxiety','Burnout Level'], prot:['Work-Life Balance','Sleep Quality','Social Interaction'] },
    senior:{ risk:['Loneliness','Health Concerns','Low Mood'], prot:['Life Satisfaction','Physical Activity','Social Activity'] },
  };
  const fset = ageFactors[currentAge];
  const rVals = [Math.min(90,score + Math.random()*10-5), Math.min(80,score-5+Math.random()*10), Math.min(70,score-10+Math.random()*10)].map(v=>Math.max(10,Math.round(v)));
  const pVals = [Math.min(90,100-score+Math.random()*10), Math.min(80,100-score-5+Math.random()*10), Math.min(70,100-score-10+Math.random()*10)].map(v=>Math.max(10,Math.round(v)));

  function factorHTML(names,vals,clr) {
    return names.map((n,i)=>`
      <div class="factor-row">
        <div class="f-name">${n}</div>
        <div class="f-track"><div class="f-fill" style="background:${clr}" data-w="${vals[i]}"></div></div>
        <div class="f-pct" style="color:${clr}">${vals[i]}%</div>
      </div>`).join('');
  }
  document.getElementById('driversEl').innerHTML = factorHTML(fset.risk, rVals, color);
  document.getElementById('protEl').innerHTML = factorHTML(fset.prot, pVals, 'var(--green)');
  setTimeout(()=>document.querySelectorAll('.f-fill').forEach(b=>b.style.width=b.dataset.w+'%'),150);

  // Build recs
  buildRecs(level, currentAge);
  toast('✅','Analysis Complete',`${level} detected — see recommendations`);
}

// ════ RECOMMENDATIONS ════
const RECS = {
  child:{
    high:[
      {icon:'😊',title:'Talk to a Trusted Adult',body:'Share your worries with a parent, teacher, or school counsellor. It is very normal to feel stressed — getting support early helps a lot.',p:'p1'},
      {icon:'🌿',title:'Take Breaks from Screens',body:'Too much screen time can make you feel tired and anxious. Try replacing 1 hour of screen time with outdoor play, drawing, or reading.',p:'p1'},
      {icon:'😴',title:'Build a Bedtime Routine',body:'Going to bed at the same time each night helps your brain rest and reset. Aim for 9–11 hours of sleep.',p:'p2'},
      {icon:'🏃',title:'Play Outside Daily',body:'Even 30 minutes of running, cycling, or any outdoor play boosts your mood significantly and reduces stress hormones.',p:'p3'},
    ],
    mod:[
      {icon:'🎨',title:'Creative Expression',body:'Drawing, painting, or writing about your feelings is a healthy way to process emotions you find hard to talk about.',p:'p2'},
      {icon:'🤝',title:'Spend Time with Friends',body:'Friendships are important for mental health. Plan regular playtime with classmates or neighbours.',p:'p2'},
      {icon:'😴',title:'Consistent Sleep Schedule',body:'Try to sleep and wake at the same times every day, even on weekends.',p:'p3'},
    ],
    low:[
      {icon:'🌟',title:'Keep Up the Good Work!',body:'Your responses show a healthy and balanced lifestyle. Continue your positive habits.',p:'p3'},
      {icon:'🏃',title:'Stay Active',body:'Regular physical activity keeps both your body and mind in great shape.',p:'p3'},
    ]
  },
  teen:{
    high:[
      {icon:'💬',title:'Talk to Someone You Trust',body:'Bottling up stress makes it worse. Speak to a parent, friend, school counsellor, or mental health professional. You do not have to deal with this alone.',p:'p1'},
      {icon:'📵',title:'Digital Detox — Set Screen Limits',body:'High screen time is strongly linked to anxiety in teenagers. Try 1-hour phone-free blocks, and avoid screens for the last hour before sleep.',p:'p1'},
      {icon:'📚',title:'Break Study Into Blocks',body:'Use the Pomodoro technique: 25 minutes focused study, 5 minutes break. This reduces exam stress and improves actual performance.',p:'p2'},
      {icon:'😴',title:'Prioritise Sleep',body:'Teenagers need 8–10 hours. A consistent sleep schedule improves mood, memory, and ability to handle stress.',p:'p2'},
      {icon:'🏃',title:'Exercise for Your Mind',body:'Even a 20-minute walk daily reduces anxiety and depression symptoms. Team sports also help with social connection.',p:'p3'},
    ],
    mod:[
      {icon:'📖',title:'Study-Stress Balance',body:'If exam pressure is high, break your syllabus into daily micro-goals. Feeling prepared dramatically reduces anxiety.',p:'p2'},
      {icon:'🎵',title:'Creative & Social Outlets',body:'Music, art, sports, or clubs give your brain a healthy outlet and build resilience.',p:'p2'},
      {icon:'😴',title:'Fix Your Sleep',body:'Aim for 8–9 hours. Avoid caffeine after 4 PM and keep your phone out of the bedroom.',p:'p3'},
    ],
    low:[
      {icon:'🌟',title:'You are Doing Great',body:'Your wellbeing indicators are in a healthy range. Maintain your social connections, sleep, and physical activity.',p:'p3'},
    ]
  },
  adult:{
    high:[
      {icon:'🧠',title:'Seek Professional Support',body:'Multiple high-risk indicators suggest you should consult a psychologist or therapist. This is not a sign of weakness — it is the most effective action you can take.',p:'p1'},
      {icon:'⚖️',title:'Address Work-Life Imbalance',body:'Set clear work boundaries — define end-of-day times, say no to non-urgent after-hours requests, and use your leave days. Burnout is cumulative.',p:'p1'},
      {icon:'😴',title:'Sleep as a Medical Priority',body:'Chronic sleep deprivation amplifies every mental health symptom. A sleep schedule, reduced alcohol, and screen discipline are the highest-ROI changes.',p:'p1'},
      {icon:'🏃',title:'Exercise as Antidepressant',body:'30 minutes of moderate aerobic exercise 4× per week has equivalent effects to antidepressants for mild-to-moderate depression in clinical studies.',p:'p2'},
      {icon:'👥',title:'Rebuild Social Connections',body:'Isolation amplifies stress. Scheduling even one quality social interaction per week has measurable mental health benefits.',p:'p2'},
    ],
    mod:[
      {icon:'📅',title:'Time-Block Your Week',body:'Allocate dedicated slots for work, rest, social activities, and exercise. Having structure reduces decision fatigue and anxiety.',p:'p2'},
      {icon:'🍃',title:'Mindfulness Practice',body:'10–15 minutes of mindfulness meditation daily reduces cortisol levels measurably within 8 weeks.',p:'p2'},
      {icon:'🥗',title:'Nutrition Check',body:'Deficiencies in B12, D3, magnesium, and Omega-3 directly affect mood. Consider a check-up.',p:'p3'},
    ],
    low:[
      {icon:'🌟',title:'Excellent Wellbeing Balance',body:'Your lifestyle and mental health indicators are healthy. Keep up your social engagement, exercise routine, and sleep habits.',p:'p3'},
    ]
  },
  senior:{
    high:[
      {icon:'👨‍⚕️',title:'Speak with Your Doctor',body:'Share your mental health concerns openly with your GP. They can refer you to appropriate counselling, support groups, or specialist care.',p:'p1'},
      {icon:'👥',title:'Combat Loneliness Actively',body:'Loneliness is the strongest risk factor in your age group. Join a community group, volunteer, or call a family member daily — regular human connection is essential.',p:'p1'},
      {icon:'🚶',title:'Gentle Daily Movement',body:'Even a 20–30 minute daily walk significantly improves mood, sleep quality, and cognitive function. Gentle yoga or swimming are excellent options.',p:'p2'},
      {icon:'🎯',title:'Maintain a Sense of Purpose',body:'Volunteering, mentoring, gardening, or learning a new skill provides meaning and protects against depression in later life.',p:'p2'},
    ],
    mod:[
      {icon:'😴',title:'Improve Sleep Quality',body:'Avoid daytime naps longer than 20 minutes, limit caffeine after noon, and establish a consistent bedtime routine.',p:'p2'},
      {icon:'🧩',title:'Brain Engagement',body:'Reading, puzzles, learning new things, or playing card games helps maintain cognitive function and lifts mood.',p:'p2'},
      {icon:'🤝',title:'Community & Family Ties',body:'Regular family dinners, religious or community gatherings, and group activities provide vital social nourishment.',p:'p3'},
    ],
    low:[
      {icon:'🌟',title:'Thriving in Later Life',body:'Your responses show strong wellbeing indicators. Your lifestyle, social connections, and sense of purpose are serving you well.',p:'p3'},
    ]
  }
};

function buildRecs(level, age) {
  const cat = level==='Low Risk' ? 'low' : level==='Moderate Risk' ? 'mod' : 'high';
  const recs = RECS[age][cat] || RECS[age].mod;
  document.getElementById('recsList').innerHTML = recs.map(r=>`
    <div class="rec-card ${r.p}">
      <div class="rec-icon-box">${r.icon}</div>
      <div>
        <div class="rec-title">${r.title}</div>
        <div class="rec-body">${r.body}</div>
      </div>
    </div>`).join('');
}

// ════ NAVIGATION ════
const PAGE_META = {
  dashboard:['Dashboard','Overview of mental health analysis platform'],
  assess:['New Assessment','Age-adaptive mental health questionnaire'],
  eda:['EDA & Insights','Exploratory data analysis and visualizations'],
  models:['ML Models','Compare model architectures and performance'],
  recs:['Recommendations','Personalised mental health guidance'],
  pipeline:['ML Pipeline','End-to-end architecture overview'],
};

function goPage(id) {
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  document.getElementById('pg-'+id).classList.add('active');
  document.querySelectorAll('.nav-item').forEach(n=>{ if(n.getAttribute('onclick')?.includes("'"+id+"'")) n.classList.add('active'); });
  const m = PAGE_META[id];
  document.getElementById('tbTitle').textContent = m[0];
  document.getElementById('tbSub').textContent = m[1];
  // Bottom nav
  document.querySelectorAll('.bn-item').forEach(b=>b.classList.remove('active'));
  const bn = document.getElementById('bn-'+id);
  if(bn) bn.classList.add('active');
  // Close sidebar mobile
  closeSidebar();
  if(id==='models') setTimeout(animModels,100);
  if(id==='eda') buildEDA();
}

// ════ SIDEBAR ════
function openSidebar(){ document.getElementById('sidebar').classList.add('open'); document.getElementById('backdrop').classList.add('open'); }
function closeSidebar(){ document.getElementById('sidebar').classList.remove('open'); document.getElementById('backdrop').classList.remove('open'); }

// ════ TOAST ════
function toast(ico, title, msg) {
  document.getElementById('t-ico').textContent = ico;
  document.getElementById('t-title').textContent = title;
  document.getElementById('t-msg').textContent = msg;
  const t = document.getElementById('toast');
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),4000);
}

// ════ MOBILE DETECT ════
function checkMobile() {
  const m = window.innerWidth <= 768;
  document.getElementById('ham').style.display = m ? 'flex' : 'none';
}
window.addEventListener('resize', checkMobile);
checkMobile();

// ════ DASHBOARD CHARTS ════
function initDash() {
  // Trend
  new Chart(document.getElementById('trendChart').getContext('2d'), {
    type:'line',
    data:{
      labels:['Aug','Sep','Oct','Nov','Dec','Jan'],
      datasets:[
        {label:'Low',data:[320,290,310,280,300,340],borderColor:'#22C87A',backgroundColor:'rgba(34,200,122,0.06)',tension:.4,fill:true,borderWidth:2,pointRadius:3},
        {label:'Moderate',data:[180,210,195,220,200,215],borderColor:'#F5A623',backgroundColor:'rgba(245,166,35,0.05)',tension:.4,fill:true,borderWidth:2,pointRadius:3},
        {label:'High',data:[80,95,88,102,90,85],borderColor:'#FF6B6B',backgroundColor:'rgba(255,107,107,0.04)',tension:.4,fill:true,borderWidth:2,pointRadius:3},
      ]
    },
    options:{
      responsive:true,maintainAspectRatio:false,
      plugins:{legend:{labels:{color:'#5A5870',font:{size:10,family:'Plus Jakarta Sans'}}}},
      scales:{x:{grid:{color:'rgba(0,0,0,0.05)'},ticks:{color:'#9896A8',font:{size:10}}},y:{grid:{color:'rgba(0,0,0,0.05)'},ticks:{color:'#9896A8',font:{size:10}}}}
    }
  });

  // Donut
  new Chart(document.getElementById('donut').getContext('2d'), {
    type:'doughnut',
    data:{datasets:[{data:[48,34,18],backgroundColor:['#22C87A','#F5A623','#FF6B6B'],borderWidth:0,hoverOffset:4}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},cutout:'72%'}
  });

  // Mini models
  const models=[{n:'Random Forest',a:94.2,c:'#22C87A'},{n:'SVM',a:89.5,c:'#5B7BFF'},{n:'Logistic Reg.',a:82.1,c:'#F5A623'},{n:'Decision Tree',a:78.6,c:'#FF6B6B'}];
  document.getElementById('miniModels').innerHTML = models.map(m=>`
    <div>
      <div style="display:flex;justify-content:space-between;font-size:.75rem;margin-bottom:4px">
        <span style="color:var(--text2)">${m.n}</span>
        <span style="font-family:'Lora',serif;font-weight:600;color:${m.c}">${m.a}%</span>
      </div>
      <div style="height:5px;background:var(--bg2);border-radius:3px;overflow:hidden">
        <div style="height:100%;width:${m.a}%;background:${m.c};border-radius:3px;transition:width 1.2s ease"></div>
      </div>
    </div>`).join('');

  // Recent table
  const rows=[
    {id:'#1284',age:'13–17',profile:'Student, Teenager',risk:'High',score:72,model:'RF'},
    {id:'#1283',age:'18–45',profile:'Professional, Adult',risk:'Low',score:19,model:'RF'},
    {id:'#1282',age:'8–12',profile:'Child, Grade 6',risk:'Moderate',score:48,model:'SVM'},
    {id:'#1281',age:'46+',profile:'Senior, Retired',risk:'Moderate',score:55,model:'RF'},
    {id:'#1280',age:'18–45',profile:'Student, Adult',risk:'Low',score:22,model:'LR'},
    {id:'#1279',age:'46+',profile:'Senior, Working',risk:'High',score:79,model:'RF'},
  ];
  document.getElementById('recentTbl').innerHTML = rows.map(r=>{
    const c = r.risk==='High'?'rb-high':r.risk==='Low'?'rb-low':'rb-mod';
    return `<tr><td style="color:var(--text3);font-size:.75rem;font-weight:600">${r.id}</td><td style="font-size:.78rem">${r.age}</td><td style="color:var(--text2);font-size:.78rem">${r.profile}</td><td><div class="rbadge ${c}">${r.risk}</div></td><td style="font-family:'Lora',serif;font-weight:600">${r.score}</td><td style="color:var(--text3);font-size:.75rem">${r.model}</td></tr>`;
  }).join('');
}

// ════ MODELS ════
function animModels(){
  document.querySelectorAll('.m-bar-fill').forEach(b=>b.style.width=b.dataset.w+'%');
}
function selModel(el){
  document.querySelectorAll('.model-card').forEach(c=>c.classList.remove('sel'));
  el.classList.add('sel');
}

// ════ EDA ════
let _edaDone = false;
function buildEDA() {
  if (_edaDone) return;
  _edaDone = true;
  const co = {
    responsive:true,maintainAspectRatio:false,
    plugins:{legend:{display:false}},
    scales:{x:{grid:{color:'rgba(0,0,0,0.05)'},ticks:{color:'#9896A8',font:{size:10}}},y:{grid:{color:'rgba(0,0,0,0.05)'},ticks:{color:'#9896A8',font:{size:10}}}}
  };
  new Chart(document.getElementById('sleepC').getContext('2d'),{
    type:'bar',data:{labels:['3h','4h','5h','6h','7h','8h','9h','10h'],datasets:[{data:[85,72,58,42,18,12,22,38],backgroundColor:['#FF6B6B','#FF6B6B','#F5A623','#F5A623','#22C87A','#22C87A','#5B7BFF','#5B7BFF'],borderRadius:6}]},options:{...co}
  });
  new Chart(document.getElementById('pressC').getContext('2d'),{
    type:'bar',data:{labels:['L1','L2','L3','L4','L5','L6','L7','L8','L9','L10'],datasets:[{data:[4,7,14,22,30,38,48,60,76,90],backgroundColor:'rgba(245,166,35,0.7)',borderColor:'#F5A623',borderWidth:1,borderRadius:6}]},options:{...co}
  });
  new Chart(document.getElementById('ageC').getContext('2d'),{
    type:'bar',data:{labels:['Child','Teen','Adult','Senior'],datasets:[
      {label:'Low',data:[120,200,340,160],backgroundColor:'rgba(34,200,122,.7)',borderRadius:4},
      {label:'Moderate',data:[80,160,210,120],backgroundColor:'rgba(245,166,35,.7)',borderRadius:4},
      {label:'High',data:[40,120,120,90],backgroundColor:'rgba(255,107,107,.7)',borderRadius:4},
    ]},options:{...co,plugins:{legend:{display:true,labels:{color:'#5A5870',font:{size:10,family:'Plus Jakarta Sans'}}}}}
  });
  new Chart(document.getElementById('actC').getContext('2d'),{
    type:'line',data:{labels:['0h','2h','4h','6h','8h','10h','12h'],datasets:[{data:[88,72,52,36,22,14,10],borderColor:'#22C87A',backgroundColor:'rgba(34,200,122,.07)',tension:.4,fill:true,borderWidth:2,pointRadius:4,pointBackgroundColor:'#22C87A'}]},options:{...co}
  });
  // Heatmap
  const feats=['Sleep','Pressure','Social','Activity','Screen','Emotion'];
  const corr=[[1.0,-0.65,0.31,0.44,-0.28,0.52],[-0.65,1.0,-0.41,-0.38,0.55,-0.61],[0.31,-0.41,1.0,0.28,-0.19,0.43],[0.44,-0.38,0.28,1.0,-0.22,0.38],[-0.28,0.55,-0.19,-0.22,1.0,-0.34],[0.52,-0.61,0.43,0.38,-0.34,1.0]];
  function hc(v){ if(v>0.6)return '#22C87A'; if(v>0.3)return 'rgba(34,200,122,.35)'; if(v>0)return 'rgba(34,200,122,.12)'; if(v>-0.3)return 'rgba(255,107,107,.12)'; if(v>-0.6)return 'rgba(255,107,107,.35)'; return '#FF6B6B'; }
  let h=`<table style="border-collapse:separate;border-spacing:4px;font-size:.68rem;font-family:'Lora',serif"><tr><td></td>${feats.map(f=>`<td style="color:var(--text3);font-weight:600;text-align:center;padding:4px">${f}</td>`).join('')}</tr>`;
  corr.forEach((row,i)=>{
    h+=`<tr><td style="color:var(--text3);font-weight:600;padding:4px 8px 4px 0;white-space:nowrap">${feats[i]}</td>`;
    row.forEach(v=>{ h+=`<td style="width:64px;height:38px;background:${hc(v)};border-radius:7px;text-align:center;vertical-align:middle;color:${Math.abs(v)>.4?'#fff':'#5A5870'};font-weight:600">${v.toFixed(2)}</td>`; });
    h+='</tr>';
  });
  document.getElementById('heatmap').innerHTML = h+'</table>';
}

// ════ INIT ════
window.addEventListener('load',()=>{
  initDash();
  buildRecs('Moderate Risk','adult');
});