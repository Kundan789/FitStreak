// ============================================================
//  FitStreak – Weekly Fat-Loss Exercise PWA
//  app.js  –  data + streak logic + UI rendering
// ============================================================

const GIF_BASE = './gifs/';

// ────────────────────────────────────────────────
// GIF / VIDEO TOGGLE
// ────────────────────────────────────────────────
let mediaMode = localStorage.getItem('fitstreak-media') || 'gif';

function toggleMediaMode() {
    mediaMode = mediaMode === 'gif' ? 'video' : 'gif';
    localStorage.setItem('fitstreak-media', mediaMode);
    updateToggleBtn();
    if (state && state.activeView === 'today') renderToday();
    else if (state && state.sheetDay !== null) openDaySheet(state.sheetDay);
}

function updateToggleBtn() {
    const btn = document.getElementById('media-toggle-btn');
    if (!btn) return;
    btn.textContent = mediaMode === 'gif' ? '🎬 Video' : '🖼️ GIF';
    btn.title = mediaMode === 'gif' ? 'Switch to YouTube Video' : 'Switch to Offline GIF';
}

/** Returns gif <img> or YouTube <iframe> HTML */
function buildMediaHTML(ex) {
    if (mediaMode === 'video' && ex.videoId) {
        return `<div class="gif-wrapper video-wrapper">
      <iframe
        src="https://www.youtube.com/embed/${ex.videoId}?rel=0&modestbranding=1&playsinline=1"
        title="${ex.name}"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen loading="lazy"
      ></iframe>
    </div>`;
    }
    const gifSrc = `${GIF_BASE}${ex.gifId}.gif`;
    return `<div class="gif-wrapper">
    <img src="${gifSrc}" alt="${ex.name}" loading="lazy"
      onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
    <div class="gif-placeholder" style="display:none">💪</div>
  </div>`;
}
// GIF IDs sourced from exercisedb_v1_open_source
// ────────────────────────────────────────────────
const WORKOUT_PLAN = [
    {
        day: 1,
        name: 'Full Body Strength + Cardio',
        type: 'strength',
        emoji: '🟢',
        duration: '~50 min',
        calories: 'Fat Burn',
        note: 'Burns fat + builds muscle',
        exercises: [
            {
                name: 'Squats',
                sets: '3 × 15',
                gifId: 'DhMl549', videoId: 'psbZy1cWgqd2z28p',
                target: 'Quads, Glutes',
                instructions: [
                    'Stand feet shoulder-width, toes slightly out.',
                    'Keep your chest up and core tight.',
                    'Bend knees and hips until thighs are parallel to floor.',
                    'Drive through heels to stand back up.',
                    'Repeat for 15 reps. Rest 30–45 sec between sets.'
                ]
            },
            {
                name: 'Push-ups',
                sets: '3 × 10–12',
                gifId: 'gw9PqGk', videoId: 'IODxDxX7oi4',
                target: 'Chest, Triceps, Shoulders',
                instructions: [
                    'Start in high plank, hands slightly wider than shoulders.',
                    'Keep your body in a straight line from head to heels.',
                    'Lower chest to just above the floor, elbows at 45°.',
                    'Push through palms and extend arms back up.',
                    'Repeat for 10–12 reps. Keep core engaged throughout.'
                ]
            },
            {
                name: 'Dumbbell Bent-Over Row',
                sets: '3 × 12',
                gifId: 'VPPtusI', videoId: 'G8l_8chR5BE',
                target: 'Upper Back, Lats, Biceps',
                instructions: [
                    'Hold dumbbells, hinge at hips 45° with back flat.',
                    'Let arms hang straight toward the floor.',
                    'Pull dumbbells toward your hips, squeezing shoulder blades.',
                    'Lower slowly to starting position.',
                    'Repeat 12 reps each side.'
                ]
            },
            {
                name: 'Plank',
                sets: '3 × 30–40 sec',
                gifId: 'VBAWRPG', videoId: 'ASdvN_XEl_c',
                target: 'Core, Abs, Shoulders',
                instructions: [
                    'Place forearms on floor, elbows under shoulders.',
                    'Lift hips to form a straight line head to heels.',
                    'Engage core, glutes, and quads.',
                    'Hold without letting hips sag or rise.',
                    'Hold 30–40 seconds. Rest and repeat 3 times.'
                ]
            },
            {
                name: 'Skipping Rope',
                sets: '5–8 min continuous',
                gifId: 'H1PESYI', videoId: 'HpHuxkgpQH7Y1rby',
                target: 'Cardio, Calves, Shoulders',
                instructions: [
                    'Hold rope handles, swing over head and under feet.',
                    'Jump lightly on balls of feet, small controlled jumps.',
                    'Maintain steady rhythm without stopping.',
                    'Keep elbows close to your sides.',
                    'Skip continuously for 5–8 minutes.'
                ]
            }
        ]
    },
    {
        day: 2,
        name: 'Upper Body + Core',
        type: 'strength',
        emoji: '🔵',
        duration: '~45 min',
        calories: 'Upper Body',
        note: 'Build upper body strength',
        exercises: [
            {
                name: 'Pull-ups (or negatives)',
                sets: '3 × max reps',
                gifId: '72BC5Za', videoId: 'eGo4IYlbE5g',
                target: 'Lats, Biceps, Upper Back',
                instructions: [
                    'Hang from bar with overhand grip, slightly wider than shoulders.',
                    'Pull yourself up until chin clears the bar.',
                    'Squeeze your shoulder blades at the top.',
                    'Lower slowly for negatives if you cannot do a full pull-up.',
                    'Do max reps, rest 30-45 sec, repeat 3 sets.'
                ]
            },
            {
                name: 'Dumbbell Shoulder Press',
                sets: '3 × 12',
                gifId: '84RyJf8', videoId: 'qEwKCR5JCog',
                target: 'Deltoids, Triceps',
                instructions: [
                    'Sit or stand with dumbbells at shoulder height, palms forward.',
                    'Press dumbbells overhead until arms are fully extended.',
                    'Do not lock elbows at the top.',
                    'Lower slowly back to shoulder level.',
                    'Repeat 12 reps, 3 sets.'
                ]
            },
            {
                name: 'Bicep Curls',
                sets: '3 × 12',
                gifId: 'F3xgbjF', videoId: 'ykJmrZ5v0Oo',
                target: 'Biceps, Forearms',
                instructions: [
                    'Stand with dumbbells at your sides, palms facing forward.',
                    'Keep upper arms stationary against your sides.',
                    'Curl weights up to shoulder level, squeezing biceps.',
                    'Lower slowly to starting position.',
                    'Repeat 12 reps each arm.'
                ]
            },
            {
                name: 'Tricep Extensions',
                sets: '3 × 12',
                gifId: 'iaapw0g', videoId: 'nRiJVZDpdL0',
                target: 'Triceps',
                instructions: [
                    'Hold one dumbbell overhead with both hands.',
                    'Keep upper arms vertical and close to head.',
                    'Lower the dumbbell behind your head by bending elbows.',
                    'Extend arms back up to start position.',
                    'Repeat 12 reps, 3 sets.'
                ]
            },
            {
                name: 'Leg Raises',
                sets: '3 × 15',
                gifId: 'UGhRD1A', videoId: 'l4kQd9eWclE',
                target: 'Lower Abs, Hip Flexors',
                instructions: [
                    'Lie flat on your back, legs straight, hands under lower back.',
                    'Keeping legs straight, raise them to 90° using your core.',
                    'Lower slowly without letting feet touch the floor.',
                    'Do not swing — controlled movement only.',
                    'Repeat 15 reps, 3 sets.'
                ]
            }
        ]
    },
    {
        day: 3,
        name: 'Cardio + Abs (Fat Burner)',
        type: 'cardio',
        emoji: '🟠',
        duration: '~40 min',
        calories: 'High Calorie Burn',
        note: '🔥 High calorie burn day',
        exercises: [
            {
                name: 'Skipping Rope',
                sets: '10 min continuous',
                gifId: 'H1PESYI', videoId: 'HpHuxkgpQH7Y1rby',
                target: 'Full Body Cardio',
                instructions: [
                    'Warm up slow for first 2 minutes.',
                    'Increase speed and maintain a steady rhythm.',
                    'If rope is unavailable, do jumping jacks.',
                    'Target: non-stop 10 minutes.'
                ]
            },
            {
                name: 'Mountain Climbers',
                sets: '3 × 30 sec',
                gifId: 'RJgzwny', videoId: 'nmwgirgXLYM',
                target: 'Core, Hip Flexors, Cardio',
                instructions: [
                    'Start in high plank with wrists under shoulders.',
                    'Drive right knee toward chest, then quickly switch.',
                    'Keep hips low and level — do not bounce them up.',
                    'Move as fast as possible while maintaining form.',
                    'Go for 30 seconds continuous, rest 30-45 sec, repeat 3 sets.'
                ]
            },
            {
                name: 'Bicycle Crunch',
                sets: '3 × 20 reps',
                gifId: 'tZkGYZ9', videoId: '9FGilxCbdz8',
                target: 'Abs, Obliques',
                instructions: [
                    'Lie on your back, hands lightly behind head, knees bent.',
                    'Lift shoulders off ground, bring right knee to chest.',
                    'Simultaneously twist left elbow to meet right knee.',
                    'Switch sides in a pedaling motion.',
                    'Do 20 reps total, controlled speed.'
                ]
            },
            {
                name: 'Russian Twists',
                sets: '3 × 20 reps',
                gifId: 'IpONWYv', videoId: 'wkD8rjkodUI',
                target: 'Obliques, Core',
                instructions: [
                    'Sit on floor, knees bent, lean back 45° with back straight.',
                    'Hold hands together or a dumbbell in front of you.',
                    'Twist torso to right, touch the floor beside your hip.',
                    'Twist back to center and to the left.',
                    'Do 20 reps total.'
                ]
            }
        ]
    },
    {
        day: 4,
        name: 'Lower Body + Core',
        type: 'strength',
        emoji: '🟢',
        duration: '~45 min',
        calories: 'Leg Sculpt',
        note: 'Sculpt legs and abs',
        exercises: [
            {
                name: 'Lunges',
                sets: '3 × 12 each leg',
                gifId: 'ecl28tP', videoId: 'c1WZ4Mqq129FP2xc',
                target: 'Quads, Glutes, Hamstrings',
                instructions: [
                    'Stand with feet together, hands on hips or hold dumbbells.',
                    'Step right foot forward, lower left knee toward floor.',
                    'Right thigh should be parallel to floor at bottom.',
                    'Push through right heel to return to standing.',
                    'Alternate legs. 12 reps each.'
                ]
            },
            {
                name: 'Goblet Squats',
                sets: '3 × 15',
                gifId: 'ZA8b5hc', videoId: 'CzM7DxrZMNc',
                target: 'Quads, Glutes, Core',
                instructions: [
                    'Hold a dumbbell or kettlebell vertically at chest.',
                    'Stand feet slightly wider than shoulder-width, toes out.',
                    'Squat down keeping chest up and elbows inside knees.',
                    'Lower until thighs parallel or below, then stand up.',
                    'Repeat 15 reps, 3 sets.'
                ]
            },
            {
                name: 'Glute Bridges',
                sets: '3 × 15',
                gifId: 'qKBpF7I', videoId: 'wPM8icPu6H8',
                target: 'Glutes, Hamstrings, Core',
                instructions: [
                    'Lie on your back, knees bent, feet flat, hip-width apart.',
                    'Place arms at your sides for stability.',
                    'Drive through heels and squeeze glutes to raise hips.',
                    'Form a straight line from knees to shoulders at top.',
                    'Lower slowly and repeat. 15 reps, 3 sets.'
                ]
            },
            {
                name: 'Wall Sit',
                sets: '3 × 40 sec',
                gifId: 'T2fA5Ir', videoId: 'y-wV4Venusw',
                target: 'Quads, Glutes, Calves',
                instructions: [
                    'Stand with your back flat against a wall.',
                    'Slide down until thighs are parallel to the floor.',
                    'Feet should be shoulder width, knees directly over feet.',
                    'Keep back flat against wall. Do NOT rest hands on thighs.',
                    'Hold for 40 seconds. Stand up, rest, repeat 3 sets.'
                ]
            }
        ]
    },
    {
        day: 5,
        name: 'Upper Body Strength',
        type: 'strength',
        emoji: '🔵',
        duration: '~45 min',
        calories: 'Upper Body',
        note: 'Build a strong upper body',
        exercises: [
            {
                name: 'Chin-ups / Pull-ups',
                sets: '3 × max reps',
                gifId: '72BC5Za', videoId: 'eGo4IYlbE5g',
                target: 'Lats, Biceps, Upper Back',
                instructions: [
                    'For chin-ups: underhand grip (palms facing you).',
                    'Pull up until chin clears the bar.',
                    'Use full range of motion — lower all the way down.',
                    'Max reps per set, 3 sets, rest 30-45 sec.'
                ]
            },
            {
                name: 'Dumbbell Floor Chest Press',
                sets: '3 × 12',
                gifId: 'vtusOWT', videoId: 'IODxDxX7oi4',
                target: 'Chest, Triceps, Deltoids',
                instructions: [
                    'Lie on the floor holding dumbbells at chest level.',
                    'Feet flat on floor, knees bent.',
                    'Press dumbbells upward until arms are extended.',
                    'Lower slowly until elbows touch the floor.',
                    'Repeat 12 reps, 3 sets.'
                ]
            },
            {
                name: 'Lateral Raises',
                sets: '3 × 15',
                gifId: 'AQ0mC4Y', videoId: 'XPPfnSEATJA',
                target: 'Lateral Deltoids',
                instructions: [
                    'Stand with dumbbells at your sides, slight bend in elbows.',
                    'Raise arms to the sides until parallel to the floor.',
                    'Keep a slight bend in elbows — do not lock them.',
                    'Lower slowly and controlled.',
                    'Repeat 15 reps, 3 sets. Use light weight.'
                ]
            },
            {
                name: 'Plank Shoulder Taps',
                sets: '3 × 20 taps',
                gifId: 'yRpV5TC', videoId: 'hhT3xvLhPVQ',
                target: 'Core, Shoulder Stability',
                instructions: [
                    'Start in high plank with wrists under shoulders.',
                    'Feet slightly wider than hip-width for stability.',
                    'Lift right hand and tap left shoulder, then switch.',
                    'Minimize hip rotation — keep hips square to floor.',
                    '20 taps total. Control the movement.'
                ]
            }
        ]
    },
    {
        day: 6,
        name: 'HIIT + Rope (Max Fat Loss)',
        type: 'hiit',
        emoji: '🟠',
        duration: '~35–40 min',
        calories: 'Maximum Fat Loss',
        note: '🔥 This day melts fat fast (Repeat 3-4 Rounds)',
        exercises: [
            {
                name: 'Burpees',
                sets: '10 reps',
                gifId: 'dK9394r', videoId: 'auBLPXO8Fww',
                target: 'Full Body, Cardio',
                instructions: [
                    'Stand tall, then jump feet back to push-up position.',
                    'Perform one push-up (optional for beginners).',
                    'Jump feet back toward hands.',
                    'Explosively jump up and clap hands overhead.',
                    'Repeat 10 times, straight into next exercise.'
                ]
            },
            {
                name: 'Skipping Rope',
                sets: '1 min continuous',
                gifId: 'H1PESYI', videoId: 'a2l9zEXHOVQ',
                target: 'Cardio, Calves',
                instructions: [
                    'Jump rope at medium-high intensity.',
                    'Maintain rhythm — don\'t rush.',
                    'If no rope: do 1 min of high jumps in place.',
                    '1 minute continuous. Move straight to High Knees after.'
                ]
            },
            {
                name: 'High Knees',
                sets: '30 sec',
                gifId: 'ealLwvX', videoId: 'ZZZoCNMU48U',
                target: 'Hip Flexors, Core, Cardio',
                instructions: [
                    'Stand tall with arms bent at 90°.',
                    'Drive knees alternately up to hip height.',
                    'Pump arms in sync with your legs.',
                    '30 seconds non-stop. Move straight to Mountain Climbers.'
                ]
            },
            {
                name: 'Mountain Climbers',
                sets: '30 sec',
                gifId: 'RJgzwny', videoId: 'nmwgirgXLYM',
                target: 'Core, Shoulders, Cardio',
                instructions: [
                    'High plank position, core tight.',
                    'Drive knees to chest alternately at speed.',
                    'Keep hips low and steady.',
                    '30 seconds. REST 30-45 sec before next round.',
                    'Complete 3-4 rounds total.'
                ]
            }
        ]
    },
    {
        day: 7,
        name: 'Active Rest Day',
        type: 'rest',
        emoji: '🔴',
        duration: '20–30 min light activity',
        calories: 'Recovery',
        note: 'NO skipping rope, NO heavy training',
        exercises: []
    }
];

// ────────────────────────────────────────────────
// STRICT RULES & DIET DATA
// ────────────────────────────────────────────────
const STRICT_RULES = [
    { icon: '✔️', text: 'Workout 5–6 days/week only' },
    { icon: '⏱️', text: 'Rest between sets: 30–45 sec' },
    { icon: '📈', text: 'Increase reps or weight every 2 weeks' },
    { icon: '😴', text: 'Sleep 7+ hours' },
    { icon: '💧', text: 'Drink 2.5–3 liters water/day' }
];

const DIET_TIPS = [
    { icon: '❌', text: 'Cut sugar, fried food, cold drinks' },
    { icon: '🍳', text: 'Eat protein daily (dal, eggs, paneer, curd)' },
    { icon: '🫓', text: 'Roti is better than rice (good choice 👍)' },
    { icon: '🕗', text: 'Dinner before 8:30 PM' }
];

// ────────────────────────────────────────────────
// STREAK & STORAGE
// ────────────────────────────────────────────────
const STORE_KEY = 'fitstreak-data';

function loadData() {
    try {
        return JSON.parse(localStorage.getItem(STORE_KEY)) || {};
    } catch { return {}; }
}

function saveData(data) {
    localStorage.setItem(STORE_KEY, JSON.stringify(data));
}

function getToday() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getTodayDayIndex() {
    // 0=Sun,1=Mon,...6=Sat → map to plan day index (0-based)
    const jsDay = new Date().getDay(); // 0=Sun
    const map = { 1: 0, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5, 0: 6 }; // Mon=Day1, Sun=Day7
    return map[jsDay];
}

function calcStreak(data) {
    const completedDates = data.completedDates || [];
    if (completedDates.length === 0) return 0;
    const sorted = [...completedDates].sort().reverse();
    const today = getToday();
    const yesterday = (() => {
        const d = new Date(); d.setDate(d.getDate() - 1);
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    })();

    // Must have completed today or yesterday to have active streak
    if (sorted[0] !== today && sorted[0] !== yesterday) return 0;

    let streak = 0;
    let check = new Date(sorted[0]);

    for (let i = 0; i < sorted.length; i++) {
        const d = new Date(sorted[i]);
        const expected = new Date(check);
        expected.setDate(expected.getDate() - streak);
        if (d.toDateString() === expected.toDateString()) {
            // Skip rest days (day 7) in streak calculation
            const dayIdx = d.getDay(); // If Sunday, that's rest day
            if (d.getDay() !== 0) streak++; // skip Sunday
            else streak++; // still count, just light activity
        } else {
            break;
        }
    }
    return streak;
}

// ────────────────────────────────────────────────
// APP STATE
// ────────────────────────────────────────────────
let state = {
    activeView: 'today',
    viewingDay: getTodayDayIndex(),
    sheetDay: null,
    data: loadData()
};

// ────────────────────────────────────────────────
// DOM REFS
// ────────────────────────────────────────────────
const $ = (id) => document.getElementById(id);
const $$ = (sel) => document.querySelectorAll(sel);

// ────────────────────────────────────────────────
// RENDER HELPERS
// ────────────────────────────────────────────────
function dayTypeClass(type) {
    return { strength: 'strength', cardio: 'cardio', hiit: 'hiit', rest: 'rest' }[type] || 'strength';
}
function dayTypeLabel(type) {
    return { strength: 'Strength', cardio: 'Cardio + Abs', hiit: 'HIIT', rest: 'Active Rest' }[type] || type;
}

function isTodayCompleted() {
    const today = getToday();
    return (state.data.completedDates || []).includes(today);
}

function isDayCompleted(dayIndex) {
    // Check if specific day was completed this week
    const completed = state.data.weeklyCompleted || {};
    const weekKey = getWeekKey();
    return (completed[weekKey] || []).includes(dayIndex);
}

function getWeekKey() {
    const d = new Date();
    const start = new Date(d);
    start.setDate(d.getDate() - d.getDay() + 1); // Monday
    return `${start.getFullYear()}-${String(start.getMonth() + 1).padStart(2, '0')}-${String(start.getDate()).padStart(2, '0')}`;
}

function getStreak() {
    return calcStreak(state.data);
}

function getBestStreak() {
    return state.data.bestStreak || 0;
}

// ────────────────────────────────────────────────
// RENDER TODAY VIEW
// ────────────────────────────────────────────────
function renderToday() {
    const todayIdx = getTodayDayIndex();
    const plan = WORKOUT_PLAN[todayIdx];
    const completed = isTodayCompleted();
    const isRest = plan.type === 'rest';

    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const today = new Date();
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const greeting = today.getHours() < 12 ? 'Good Morning' : today.getHours() < 17 ? 'Good Afternoon' : 'Good Evening';

    let html = `
    <div class="today-header">
      <div class="today-greeting">${greeting} 👋</div>
      <div class="today-day-title">${plan.emoji} Day ${plan.day} — ${plan.name}</div>
      <div class="today-subtitle">
        <span class="day-tag ${dayTypeClass(plan.type)}">${dayTypeLabel(plan.type)}</span>
        <span>${plan.duration}</span>
        <span>•</span>
        <span>${plan.calories}</span>
      </div>
    </div>`;

    // Media toggle bar (only for workout days)
    if (!isRest) {
        const modeLabel = mediaMode === 'gif' ? '🎬 Video' : '🖼️ GIF';
        const modeHint = mediaMode === 'gif' ? 'Offline GIF' : 'YouTube Video';
        html += `<div class="media-toggle-bar">
      <span class="media-mode-hint">📺 ${modeHint} mode</span>
      <button id="media-toggle-btn" class="btn-media-toggle" onclick="toggleMediaMode()">${modeLabel}</button>
    </div>`;
    }

    // Status banner
    if (isRest) {
        html += `<div class="status-banner rest-day">
      <div><div class="status-text">🌿 Rest & Recover</div><div class="status-sub">Light activity only today</div></div>
      <span style="font-size:24px">🛌</span>
    </div>`;
    } else if (completed) {
        html += `<div class="status-banner completed">
      <div><div class="status-text" style="color:#34d399">✅ Workout Complete!</div><div class="status-sub">Great job! You crushed it today 🔥</div></div>
      <span style="font-size:24px">🏆</span>
    </div>`;
    } else {
        html += `<div class="status-banner">
      <div><div class="status-text">⚡ Ready to Train?</div><div class="status-sub">${plan.exercises.length} exercises · ${plan.note}</div></div>
      <span style="font-size:24px">💪</span>
    </div>`;
    }

    // Rest day content
    if (isRest) {
        html += `<div class="rest-card">
      <div class="rest-icon">🧘‍♂️</div>
      <div class="rest-title">Active Rest Day</div>
      <div class="rest-desc">Your muscles need rest to grow stronger.<br>Light activity helps recovery without strain.</div>
      <div class="rest-tips">
        <h4>🔆 TODAY'S ACTIVITIES</h4>
        <ul>
          <li>🚶 Light walking – 20–30 minutes</li>
          <li>🧘 Stretching or yoga – 15–20 minutes</li>
          <li>🚴 Easy cycling or swimming (optional)</li>
          <li>💧 Stay hydrated – 3 liters water</li>
          <li>😴 Sleep 7–8 hours tonight</li>
        </ul>
      </div>
    </div>`;
    } else {
        // Exercise list
        html += `<div class="section-header">Exercises</div><div class="exercises-list">`;
        plan.exercises.forEach((ex, i) => {
            const mediaHTML = buildMediaHTML(ex);
            const stepsHtml = ex.instructions.map((step, si) =>
                `<div class="instruction-step"><span class="step-num">${si + 1}</span><span>${step}</span></div>`
            ).join('');
            html += `
      <div class="exercise-card" data-idx="${i}">
        <div class="card-top" onclick="toggleCard(${i})">
          ${mediaHTML}
          <div class="card-info">
            <div class="card-name">${ex.name}</div>
            <span class="card-sets">${ex.sets}</span>
            <div style="font-size:11px;color:var(--text-muted);margin-top:4px">${ex.target}</div>
          </div>
          <span class="card-chevron">▼</span>
        </div>
        <div class="card-instructions">
          <div style="padding-top:12px">${stepsHtml}</div>
        </div>
      </div>`;
        });
        html += `</div>`;

        // Complete button
        if (!completed) {
            html += `<button class="btn-complete" id="btn-complete" onclick="markTodayComplete()">
        ✅ Mark Today's Workout Complete
      </button>`;
        } else {
            html += `<button class="btn-complete" disabled>✅ Workout Completed Today</button>`;
        }
    }

    $('view-today').innerHTML = html;
}

// ────────────────────────────────────────────────
// RENDER SCHEDULE VIEW
// ────────────────────────────────────────────────
function renderSchedule() {
    const todayIdx = getTodayDayIndex();
    const weekKey = getWeekKey();
    const weekDone = state.data.weeklyCompleted?.[weekKey] || [];

    let html = `<div class="schedule-view-title">📅 Weekly Plan</div><div class="week-grid">`;

    WORKOUT_PLAN.forEach((plan, i) => {
        const isToday = i === todayIdx;
        const isDone = weekDone.includes(i);
        const isRest = plan.type === 'rest';
        const exCount = isRest ? 'Light activity' : `${plan.exercises.length} exercises`;

        html += `<div class="day-card ${isToday ? 'today-card' : ''} ${isDone ? 'completed-card' : ''}" onclick="openDaySheet(${i})">
      <div class="day-number d${i + 1}">${i + 1}</div>
      <div class="day-info-card">
        <div class="day-name-card">${plan.emoji} ${plan.name}</div>
        <div class="day-exercises-count">${exCount} · ${plan.duration}</div>
      </div>
      ${isToday ? '<span class="today-pill">TODAY</span>' : ''}
    </div>`;
    });

    html += `</div>`;
    $('view-schedule').innerHTML = html;
}

// ────────────────────────────────────────────────
// RENDER STATS VIEW
// ────────────────────────────────────────────────
function renderStats() {
    const streak = getStreak();
    const best = getBestStreak();
    const total = (state.data.completedDates || []).length;
    const todayIdx = getTodayDayIndex();
    const weekKey = getWeekKey();
    const weekDone = state.data.weeklyCompleted?.[weekKey] || [];

    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

    let dotsHtml = `<div class="dot-row">`;
    days.forEach((d, i) => {
        const isDone = weekDone.includes(i);
        const isToday = i === todayIdx;
        const isRest = i === 6;
        let cls = '';
        if (isDone) cls = 'done';
        else if (isToday) cls = 'today-dot';
        else if (isRest) cls = 'rest-dot';
        dotsHtml += `<div class="workout-dot ${cls}">${isDone ? '✓' : isRest ? '🌿' : d}</div>`;
    });
    dotsHtml += `</div>`;
    dotsHtml += `<div class="week-dots">${days.map(d => `<span style="width:38px;display:inline-block;text-align:center">${d}</span>`).join('')}</div>`;

    const rulesHtml = STRICT_RULES.map(r =>
        `<div class="rule-item"><span class="rule-icon">${r.icon}</span><span>${r.text}</span></div>`
    ).join('');

    const dietHtml = DIET_TIPS.map(d =>
        `<div class="diet-item"><span>${d.icon}</span><span>${d.text}</span></div>`
    ).join('');

    $('view-stats').innerHTML = `
    <div class="stats-title">📊 Your Progress</div>
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-num orange">🔥${streak}</div>
        <div class="stat-label">Current Streak</div>
      </div>
      <div class="stat-card">
        <div class="stat-num blue">⭐${best}</div>
        <div class="stat-label">Best Streak</div>
      </div>
      <div class="stat-card">
        <div class="stat-num green">${total}</div>
        <div class="stat-label">Total Workouts</div>
      </div>
      <div class="stat-card">
        <div class="stat-num purple">${weekDone.length}</div>
        <div class="stat-label">This Week</div>
      </div>
    </div>

    <div class="streak-history-title">This Week</div>
    ${dotsHtml}

    <div class="rules-card">
      <div class="rules-title">📌 Strict Rules</div>
      ${rulesHtml}
    </div>

    <div class="diet-card">
      <div class="diet-title">🥗 Diet Tips</div>
      ${dietHtml}
    </div>`;
}

// ────────────────────────────────────────────────
// DAY SHEET (bottom sheet for schedule view)
// ────────────────────────────────────────────────
function openDaySheet(dayIdx) {
    state.sheetDay = dayIdx;
    const plan = WORKOUT_PLAN[dayIdx];
    const sheet = $('day-sheet');
    const panel = $('sheet-panel');
    const todayIdx = getTodayDayIndex();
    const isToday = dayIdx === todayIdx;
    const isRest = plan.type === 'rest';
    const modeLabel = mediaMode === 'gif' ? '🎬 Video' : '🖼️ GIF';

    let html = `
    <div class="sheet-handle"></div>
    <button class="sheet-close" onclick="closeDaySheet()">✕</button>
    <div style="margin-bottom:16px">
      <div style="font-size:22px;font-weight:800;margin-bottom:6px">${plan.emoji} Day ${plan.day}</div>
      <div style="font-weight:700;font-size:17px;margin-bottom:6px">${plan.name}</div>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
        <span class="day-tag ${dayTypeClass(plan.type)}">${dayTypeLabel(plan.type)}</span>
        <span style="font-size:13px;color:var(--text-secondary)">${plan.duration}</span>
        ${!isRest ? `<button id="media-toggle-btn" class="btn-media-toggle" onclick="toggleMediaMode()" style="margin-left:auto">${modeLabel}</button>` : ''}
      </div>
    </div>`;

    if (isRest) {
        html += `<div class="rest-tips" style="margin-bottom:8px">
      <h4>🌿 Activities</h4>
      <ul>
        <li>🚶 Light walking – 20–30 min</li>
        <li>🧘 Stretching / mobility – 15–20 min</li>
        <li>💧 Stay extra hydrated</li>
        <li>No heavy training today</li>
      </ul>
    </div>`;
    } else {
        html += `<div class="exercises-list" style="margin-bottom:16px">`;
        plan.exercises.forEach((ex, i) => {
            const mediaHTML = buildMediaHTML(ex);
            html += `<div class="exercise-card" data-sheet-idx="${i}">
        <div class="card-top" onclick="toggleSheetCard(${i})">
          ${mediaHTML}
          <div class="card-info">
            <div class="card-name">${ex.name}</div>
            <span class="card-sets">${ex.sets}</span>
          </div>
          <span class="card-chevron">▼</span>
        </div>
        <div class="card-instructions">
          <div style="padding-top:12px">
            ${ex.instructions.map((s, si) => `<div class="instruction-step"><span class="step-num">${si + 1}</span><span>${s}</span></div>`).join('')}
          </div>
        </div>
      </div>`;
        });
        html += `</div>`;
    }

    if (isToday && !isRest && !isTodayCompleted()) {
        html += `<button class="btn-complete" onclick="markTodayComplete();closeDaySheet()">✅ Mark Today Complete</button>`;
    }

    panel.innerHTML = html;
    sheet.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeDaySheet() {
    $('day-sheet').classList.remove('open');
    document.body.style.overflow = '';
}

function toggleSheetCard(idx) {
    const cards = document.querySelectorAll('[data-sheet-idx]');
    cards.forEach((card, i) => {
        if (i === idx) card.classList.toggle('expanded');
        else card.classList.remove('expanded');
    });
}

// ────────────────────────────────────────────────
// EXERCISE CARD TOGGLE
// ────────────────────────────────────────────────
function toggleCard(idx) {
    const cards = document.querySelectorAll('[data-idx]');
    cards.forEach((card, i) => {
        if (i === idx) card.classList.toggle('expanded');
        else card.classList.remove('expanded');
    });
}

// ────────────────────────────────────────────────
// MARK COMPLETE
// ────────────────────────────────────────────────
function markTodayComplete() {
    const today = getToday();
    const todayIdx = getTodayDayIndex();
    let data = state.data;

    // Add today
    if (!data.completedDates) data.completedDates = [];
    if (!data.completedDates.includes(today)) {
        data.completedDates.push(today);
    }

    // Weekly tracker
    const weekKey = getWeekKey();
    if (!data.weeklyCompleted) data.weeklyCompleted = {};
    if (!data.weeklyCompleted[weekKey]) data.weeklyCompleted[weekKey] = [];
    if (!data.weeklyCompleted[weekKey].includes(todayIdx)) {
        data.weeklyCompleted[weekKey].push(todayIdx);
    }

    // Update best streak
    const currentStreak = calcStreak(data);
    if (currentStreak > (data.bestStreak || 0)) {
        data.bestStreak = currentStreak;
    }

    saveData(data);
    state.data = data;

    // UI updates
    renderToday();
    updateStreakBadge();
    showConfetti();
    showToast(`🔥 Streak: ${currentStreak} day${currentStreak !== 1 ? 's' : ''}! Keep going!`);
}

// ────────────────────────────────────────────────
// STREAK BADGE
// ────────────────────────────────────────────────
function updateStreakBadge() {
    const streak = getStreak();
    const badge = $('streak-badge');
    $('streak-num').textContent = streak;
    if (streak >= 3) badge.classList.add('on-fire');
    else badge.classList.remove('on-fire');
}

// ────────────────────────────────────────────────
// CONFETTI
// ────────────────────────────────────────────────
function showConfetti() {
    const container = $('confetti-container');
    const colors = ['#ff6b35', '#fbbf24', '#34d399', '#4facfe', '#a78bfa', '#f7c59f'];
    container.innerHTML = '';
    for (let i = 0; i < 60; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.cssText = `
      left: ${Math.random() * 100}%;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      width: ${6 + Math.random() * 8}px;
      height: ${6 + Math.random() * 8}px;
      animation-duration: ${1.5 + Math.random() * 2}s;
      animation-delay: ${Math.random() * 0.5}s;
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
    `;
        container.appendChild(piece);
    }
    setTimeout(() => container.innerHTML = '', 4000);
}

// ────────────────────────────────────────────────
// TOAST
// ────────────────────────────────────────────────
function showToast(msg) {
    const toast = $('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// ────────────────────────────────────────────────
// NAVIGATION
// ────────────────────────────────────────────────
function switchView(view) {
    state.activeView = view;
    $$('.view').forEach(v => v.classList.remove('active'));
    $$('.nav-item').forEach(n => n.classList.remove('active'));
    $(`view-${view}`).classList.add('active');
    $(`nav-${view}`).classList.add('active');

    if (view === 'today') renderToday();
    else if (view === 'schedule') renderSchedule();
    else if (view === 'stats') renderStats();
}

// ────────────────────────────────────────────────
// INIT
// ────────────────────────────────────────────────
function init() {
    // Register service worker
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('./sw.js').catch(() => { });
    }
    // First render
    switchView('today');
    updateStreakBadge();

    // Close sheet on backdrop click
    $('sheet-backdrop').addEventListener('click', closeDaySheet);

    // Swipe to close sheet
    let startY = 0;
    $('sheet-panel').addEventListener('touchstart', e => { startY = e.touches[0].clientY; });
    $('sheet-panel').addEventListener('touchend', e => {
        if (e.changedTouches[0].clientY - startY > 80) closeDaySheet();
    });
}

document.addEventListener('DOMContentLoaded', init);


