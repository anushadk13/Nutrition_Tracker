import { useEffect, useMemo, useState } from 'react';
import NutritionPageView from './pages/NutritionPage.jsx';
import FitnessPageView from './pages/FitnessPage.jsx';
import MorningRoutinePageView from './pages/MorningRoutinePage.jsx';
import ProgressPageView from './pages/ProgressPage.jsx';
import FoodPageView from './pages/FoodPage.jsx';
import MorePageView from './pages/MorePage.jsx';
import { loadAppData, saveAppData } from './firebaseData.js';

const meals = ['Pre-workout', 'Post-workout', 'Evening', 'Fruits'];
const categories = ['Protein', 'Dairy', 'Grains & carbs', 'Fruit', 'Vegetables', 'Nuts & seeds', 'Fats', 'Other'];
const foods = [
  ['Tofu', 0, '100 g', 140, 15.1, .8, 5.9, 7.2], ['Tempeh', 0, '100 g', 129, 9.5, 13.4, 8.6, 2.2], ['Faba bean powder', 0, '15 g', 60.9, 12.6, null, .63, .9], ['Greek yogurt', 1, '100 g', 55, 10.8, 3.7, 0, .2],
  ['Eggs', 0, '2 eggs', 127, 12.6, .3, 0, 8.5], ['Lentils', 0, '100 g', 360, 24, 40.3, 19.3, 2.3],
  ['High-protein bread', 2, '2 slices', 200, 13.3, 22.2, 7.3, 4.6], ['Rice', 2, '100 g', 340, 7, 74, 1, 1],
  ['Oats', 2, '100 g', 380, 13, 55.3, 10.8, 9], ['Protein pasta', 2, '100 g', 343, 24.9, 50.5, 10, 2.2],
  ['Rice cakes', 2, '4 slices', 100, 2.1, 20, .5, .5], ['High-protein almond milk', 1, '100 ml', 39, 4.1, .3, .3, 2.3],
  ['Almond milk', 1, '100 ml', 13, 1, 1, 1, null],
  ['Almond', 5, '1 whole (2 halves)', 7, .26, .25, .15, .61], ['Walnut', 5, '1 half', 13, .30, .27, .14, 1.30],
  ['Pumpkin seeds', 5, '5 g', 29.2, 1.75, .18, null, 2.33], ['Chia seeds', 5, '5 g', 19.9, 1.14, null, null, .99],
  ['Dates', 5, '10 g', 34.2, .21, 7.64, .92, .06], ['Raisins', 5, '5 g', 15, .15, 3.95, .19, .03],
  ['Carrot', 4, '100 g', 41, .93, 9.58, 2.8, .24], ['Green beans', 4, '100 g', 31, 1.83, 6.97, 2.7, .22],
  ['Cabbage', 4, '100 g', 25, 1.28, 5.8, 2.5, .1], ['Broccoli', 4, '100 g', 34, 2.82, 6.64, 2.6, .37],
  ['Cauliflower', 4, '100 g', 25, 1.92, 4.97, 2, .28], ['Tomato', 4, '100 g', 18, .88, 3.89, 1.2, .2],
  ['Onion', 4, '100 g', 40, 1.1, 9.34, 1.7, .1], ['Spinach', 4, '100 g', 23, 2.86, 3.63, 2.2, .39],
  ['Sweet potato', 4, '100 g', 86, 1.57, 20.12, 3, .05], ['Potato', 4, '100 g', 77, 2.05, 17.49, 2.1, .09],
  ['Pumpkin', 4, '100 g', 26, 1, 6.5, .5, .1],
  ['Apple', 3, '100 g', 52, .26, 13.81, 2.4, .17], ['Kiwi', 3, '1 fruit', 42, .8, 10.1, 2.1, .4], ['Papaya', 3, '100 g', 43, .47, 10.82, 1.7, .26],
  ['Watermelon', 3, '100 g', 30, .61, 7.55, .4, .15], ['Banana', 3, '100 g', 89, 1.09, 22.84, 2.6, .33],
  ['Strawberry', 3, '100 g', 32, .67, 7.68, 2, .3], ['Mixed berries', 3, '100 g', 50, .7, 12, 4, .3],
  ['Honey', 7, '25 g', 84, 0, 20.5, 0, 0], ['Cocoa powder', 7, '10 g', 34, 2.3, 1.16, 3.36, .5], ['Ghee', 6, '0.5 tsp (2.5 g)', 22.5, 0, 0, 0, 2.5], ['Coffee shot', 7, '1 shot', 2, .3, 0, 0, 0], ['Tea', 7, '1 cup', 2, 0, .4, 0, 0],
  ['Olive oil', 6, '15 ml', 121, .2, 0, 0, 13.8],
  ['Rice flour', 2, '100 g', 360, 6, 80, null, 1.4],
  ['Coconut cream', 7, '40 ml', 71, .224, 1.24, null, 7.3],
  ['Wheat flour', 2, '100 g', 362, 14.4, 71.8, 13, 1.9],
  ['Idli dosa batter', 2, '50 g', 180, 3, 41, 3, null],
  ['Besan', 2, '30 g', 116, 6.6, 17.4, null, 2.1],
  ['Caramel syrup', 7, '25 ml', 9, null, null, null, null],
  ['Organic coconut flour', 2, '50 g', 206, 10, 7.4, 16.8, 7],
  ['Basil pesto', 7, '45 g', 167, 1.6, 2.3, null, 16.8],
  ['Nutritional flakes', 0, '15 g', 51, 7.2, 1.5, 4, null],
  ['Soy crisps', 0, '30 g', 108, 17.6, 8.49, null, null],
  ['Spaghetti', 2, '80 g', 287, 16, 50.4, 2.5, 1.4],
  ['Red lentil pasta', 2, '100 g', 360, 23, 58, 6, 2],
  ['Pulse pasta', 2, '100 g', 360, 21.3, 56.7, 7.8, 3.2],
  ['Egg whites', 0, '1 egg white', 17, 3.6, .2, 0, .1],
  ['Dosa batter', 2, '50 g', 79.2, 2.4, 16.65, null, .2],
  ['Rava', 2, '100 g', 360, 12.7, 72.8, 3.9, 1.1],
  ['Sprouted green grams', 0, '100 g', 30, 3.04, 5.94, 1.8, .18],
  ['Makhana', 2, '100 g', 347, 9.7, 76.9, 14.5, .1],
  ['Rice puffs', 2, '100 g', 402, 6.3, 90.8, 1.4, .5],
];
const predefinedItems = [
  {
    name: 'Post-workout meal',
    description: 'Oats 25 g · almond · walnut · pumpkin seeds 10 g · chia seeds 5 g · Greek yogurt 100 g · soy crisps 12 g · high-protein almond milk 100 ml · mixed berries 100 g · ghee · 2 eggs',
    items: [['Oats', .25], ['Almond', 1], ['Walnut', 1], ['Pumpkin seeds', 2], ['Chia seeds', 1], ['Greek yogurt', 1], ['Soy crisps', .4], ['High-protein almond milk', 1], ['Mixed berries', 1], ['Ghee', 1], ['Eggs', 1]],
  },
  {
    name: 'Greek yogurt bowl',
    description: 'Greek yogurt 60 g · pumpkin seeds 3 g · 1 almond · 1 walnut',
    items: [['Greek yogurt', .6], ['Pumpkin seeds', .6], ['Almond', 1], ['Walnut', 1]],
  },
  {
    name: 'Eggs & sweet potato',
    description: '2 eggs · sweet potato 150 g',
    items: [['Eggs', 1], ['Sweet potato', 1.5]],
  },
];
const dataVersion = 8;
const initialPlan = [[], [], [], []];
const initialWellness = { water: 2.1, waterGoal: 2.5, sleep: 7.5, sleepGoal: 8, steps: 8420, stepsGoal: 10000, workouts: 4, workoutGoal: 4 };
const initialMorningActivities = [
  { name: 'Get up', time: '5:00 AM', duration: 0, complete: false },
  { name: 'Freshen up', time: 'Morning', duration: 0, complete: false },
  { name: 'Yoga', time: 'Morning', duration: 0, complete: false },
  { name: 'Facial massage', time: 'Morning', duration: 0, complete: false },
  { name: 'Tea', time: 'Morning', duration: 0, complete: false },
  { name: 'Manifest + prayer', time: 'Morning', duration: 0, complete: false },
  { name: 'Pre-workout shake', time: '6:00 AM', duration: 0, complete: false },
  { name: 'Workout', time: '6:30–8:30 AM', duration: 120, complete: false },
  { name: 'Post-workout meal', time: '9:00 AM', duration: 0, complete: false },
  { name: 'Fruits + carrot', time: 'Afternoon', duration: 0, complete: false },
  { name: 'Evening meal', time: '4:30–6:30 PM', duration: 0, complete: false },
  { name: 'Kiwi + pumpkin + tea', time: 'Night', duration: 0, complete: false },
  { name: 'Visualise + go to sleep', time: 'Night', duration: 0, complete: false },
];
const initialActivities = [{ name: '10,000–12,000 steps', duration: 0, complete: false }, { name: 'Gym · 4x per week', duration: 45, complete: false }];
const initialGoals = { weight: 53, weightGoal: 58, protein: 100, calories: 1600 };
const initialProfile = { name: 'Anusha', age: 25, weight: 53, height: 165, email: 'anusha@example.com', gender: 'Female' };
const toPlan = () => initialPlan.map(items => items.map(([name, quantity]) => ({ food: foods.findIndex(([foodName]) => foodName === name), quantity })));
const normalizePlan = plan => initialPlan.map((_, index) => Array.isArray(plan?.[index]) ? plan[index] : []);
const totals = items => items.reduce((r, item) => { const f = foods[item.food]; return f ? [0, 1, 2, 3, 4].map(i => r[i] + f[i + 3] * item.quantity) : r; }, [0, 0, 0, 0, 0]);
const format = value => Math.round(value * 10) / 10;

export default function App() {
  const [tab, setTab] = useState('home'); const [plan, setPlan] = useState(toPlan); const [picker, setPicker] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date('2026-11-07T12:00:00'));
  const [wellness, setWellness] = useState(initialWellness); const [activities, setActivities] = useState(initialActivities); const [morningActivities, setMorningActivities] = useState(initialMorningActivities); const [goals, setGoals] = useState(initialGoals);
  const [profile, setProfile] = useState(initialProfile);
  const [dailyLogs, setDailyLogs] = useState([]);
  const [hydrated, setHydrated] = useState(false); const [syncStatus, setSyncStatus] = useState('loading');
  const day = useMemo(() => totals(plan.flat()), [plan]); const updateMeal = (meal, update) => setPlan(current => current.map((items, i) => i === meal ? update(items) : items));
  const updateWellness = (field, amount) => setWellness(current => ({ ...current, [field]: Math.max(0, current[field] + amount) }));
  const toggleActivity = index => setActivities(current => current.map((activity, i) => i === index ? { ...activity, complete: !activity.complete } : activity));
  const toggleMorningActivity = index => setMorningActivities(current => current.map((activity, i) => i === index ? { ...activity, complete: !activity.complete } : activity));
  const nav = ['home', 'nutrition', 'routine', 'fitness', 'progress', 'food', 'more'];
  const dateLabel = selectedDate.toLocaleDateString('en-AU', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  const shiftDate = amount => setSelectedDate(current => new Date(current.getTime() + amount * 86400000));
  const submitDay = () => { const date = selectedDate.toISOString().slice(0, 10); setDailyLogs(current => [...current.filter(log => log.date !== date), { date, label: dateLabel, calories: Math.round(day[0]), weight: goals.weight }]); };
  const resetHome = () => { setPlan(toPlan()); setWellness(initialWellness); setActivities(initialActivities); setGoals(initialGoals); };
  useEffect(() => { let active = true; loadAppData().then(data => { if (!active) return; const migrated = !data || data.dataVersion < dataVersion; if (data && !migrated) { if (data.plan) setPlan(normalizePlan(data.plan)); if (data.wellness) setWellness(current => ({ ...current, ...data.wellness })); if (data.activities) setActivities(data.activities); if (data.morningActivities) setMorningActivities(data.morningActivities); if (data.goals) setGoals(current => ({ ...current, ...data.goals })); if (data.profile) setProfile(current => ({ ...current, ...data.profile })); if (data.dailyLogs) setDailyLogs(data.dailyLogs); if (data.selectedDate) setSelectedDate(new Date(data.selectedDate)); } else if (data?.goals || data?.profile || data?.dailyLogs || data?.selectedDate) { setPlan(data?.plan ? normalizePlan(data.plan) : toPlan()); if (data.goals) setGoals(current => ({ ...current, ...data.goals })); if (data.profile) setProfile(current => ({ ...current, ...data.profile })); if (data.dailyLogs) setDailyLogs(data.dailyLogs); if (data.selectedDate) setSelectedDate(new Date(data.selectedDate)); } setHydrated(true); setSyncStatus('synced'); }).catch(error => { console.warn('Firebase load failed; using saved local data.', error); if (active) { setHydrated(true); setSyncStatus('offline'); } }); return () => { active = false; }; }, []);
  useEffect(() => { if (!hydrated) return undefined; const payload = { dataVersion, plan, wellness, activities, morningActivities, goals, profile, dailyLogs, selectedDate: selectedDate.toISOString() }; const timer = setTimeout(() => saveAppData(payload).then(() => setSyncStatus('synced')).catch(error => { console.warn('Firebase save failed; local data was retained.', error); setSyncStatus('offline'); }), 500); return () => clearTimeout(timer); }, [hydrated, plan, wellness, activities, morningActivities, goals, profile, dailyLogs, selectedDate]);
  return <main className="app-shell"><header className="hero"><div className="brand"><span className="brand-icon" aria-hidden="true">✦</span><strong>NutriPlan AI</strong></div><div className="date-switcher"><button onClick={() => shiftDate(-1)}>‹</button><span><b>{dateLabel}</b></span><button onClick={() => shiftDate(1)}>›</button></div></header>
    {tab === 'home' && <><Dashboard day={day} goals={goals} setGoals={setGoals} wellness={wellness} updateWellness={updateWellness} activities={activities} toggleActivity={toggleActivity} plan={plan} add={setPicker} remove={(meal, item) => updateMeal(meal, items => items.filter((_, i) => i !== item))} /><HomeActions goals={goals} setGoals={setGoals} onSubmit={submitDay} onReset={resetHome} syncStatus={syncStatus} /></>}
    {tab === 'nutrition' && <NutritionPageView day={day} goals={goals} plan={plan} foods={foods} add={setPicker} updateQuantity={(meal, item, amount) => updateMeal(meal, items => items.map((entry, i) => i === item ? { ...entry, quantity: Math.max(1, entry.quantity + amount) } : entry))} setQuantity={(meal, item, value) => updateMeal(meal, items => items.map((entry, i) => i === item ? { ...entry, quantity: Math.max(0.1, Number(value) || 0.1) } : entry))} duplicate={(source, target) => setPlan(current => current.map((items, i) => i === target ? [...items, ...current[source].map(item => ({ ...item }))] : items))} remove={(meal, item) => updateMeal(meal, items => items.filter((_, i) => i !== item))} />}
    {tab === 'routine' && <MorningRoutinePageView activities={morningActivities} toggleActivity={toggleMorningActivity} />}
    {tab === 'fitness' && <FitnessPageView activities={activities} toggleActivity={toggleActivity} wellness={wellness} updateWellness={updateWellness} />}
    {tab === 'progress' && <ProgressPageView day={day} goals={goals} wellness={wellness} logs={dailyLogs} />}
    {tab === 'food' && <FoodPageView foods={foods} />}
    {tab === 'more' && <MorePageView profile={profile} setProfile={setProfile} goals={goals} setGoals={setGoals} />}
    <nav className="bottom-nav">{nav.map(item => <button key={item} className={tab === item ? 'selected' : ''} onClick={() => setTab(item)}><span className="nav-icon">{({ home: '⌂', nutrition: '♜', routine: '☀', fitness: '♧', progress: '▥', food: '▢', more: '⊞' })[item]}</span><small>{item[0].toUpperCase() + item.slice(1)}</small></button>)}</nav>
    {picker !== null && <FoodPicker onClose={() => setPicker(null)} add={entries => { updateMeal(picker, items => [...items, ...entries]); setPicker(null); }} />}</main>;
}

function Dashboard({ day, goals, setGoals, wellness, updateWellness, activities, toggleActivity, plan, add, remove }) { const nutrients = [['Protein', format(day[1]), goals.protein + ' g', goals.protein, '♧', 'pink'], ['Carbs', format(day[2]), '170 g', 170, '⌁', 'yellow'], ['Fat', format(day[4]), '50 g', 50, '◯', 'purple'], ['Fibre', format(day[3]), '25–30 g', 30, '♧', 'blue']]; const wellnessItems = [['♢', 'Water', `${format(wellness.water)} / ${wellness.waterGoal} L`, wellness.water / wellness.waterGoal * 100, 'water', .1], ['⌁', 'Sleep', `${Math.floor(wellness.sleep)} h ${wellness.sleep % 1 ? 30 : 0} m`, wellness.sleep / wellness.sleepGoal * 100, 'sleep', .5], ['⌁', 'Steps', `${wellness.steps.toLocaleString()} / ${wellness.stepsGoal.toLocaleString()}`, wellness.steps / wellness.stepsGoal * 100, 'steps', 500], ['♧', 'Workout', `✓ ${wellness.workouts} / week`, wellness.workouts / wellness.workoutGoal * 100, 'workouts', 1]]; return <div className="dashboard"><section className="summary card"><div className="calorie-ring" style={{ '--progress': `${Math.min(100, day[0] / goals.calories * 100)}%` }}><div><strong>{Math.round(day[0])}</strong><span>/ {goals.calories} kcal</span><i>⌁</i></div></div><div className="summary-right"><b className="remaining">{Math.max(0, goals.calories - Math.round(day[0]))} kcal left</b><div className="nutrient-grid">{nutrients.map(([name, value, target, targetValue, icon, color]) => <div className={`nutrient ${color}`} key={name}><span className="nutrient-icon">{icon}</span><b>{name}</b><strong>{value} g</strong><small>/ {target}</small><em><i style={{ width: `${Math.min(100, value / targetValue * 100)}%` }} /></em></div>)}</div></div></section><section className="wellness-grid">{wellnessItems.map(([icon, label, value, progress, field, step]) => <div className="wellness card" key={label}><span className="line-icon">{icon}</span><b>{label}</b><strong>{value}</strong><em><i style={{ width: `${Math.min(100, progress)}%` }} /></em><div className="value-controls"><button onClick={() => updateWellness(field, -step)}>−</button><button onClick={() => updateWellness(field, step)}>+</button></div></div>)}</section><div className="section-tabs"><button className="active">⚑ &nbsp; Today's Plan</button><button>♧ &nbsp; Fitness</button><button>▥ &nbsp; Progress</button></div><div className="content-grid"><MealPlan plan={plan} add={add} remove={remove} /><Aside activities={activities} toggleActivity={toggleActivity} goals={goals} day={day} /></div></div>; }

function HomeActions({ onSubmit, onReset, syncStatus }) { return <section className="home-actions card"><span className={`sync-status ${syncStatus}`}>{syncStatus === 'synced' ? 'Synced' : syncStatus === 'loading' ? 'Connecting…' : 'Offline'}</span><button className="secondary reset-home" onClick={onReset}>Reset home</button><button className="primary submit-day" onClick={onSubmit}>Submit day</button></section>; }

function MealPlan({ plan, add, remove }) { return <section className="meal-card card"><div className="card-title"><h2>♨ &nbsp; Meal Plan</h2><b>{Math.round(totals(plan.flat())[0])} kcal</b></div>{plan.map((items, meal) => <div className="meal-row" key={meals[meal]}><div className={`meal-thumb thumb-${meal}`}>{['◒', '🥗', '☕', '🍎'][meal]}</div><div className="meal-info"><div><b>{meals[meal]}</b></div><p>{items.map(item => foods[item.food][0]).join(', ') || 'Add something delicious...'}</p><strong>{Math.round(totals(items)[0]) || 0} kcal <small> | P {format(totals(items)[1])} g &nbsp; C {format(totals(items)[2])}</small></strong></div><button className={`check ${items.length ? 'done' : ''}`} onClick={() => items.length && remove(meal, 0)}>{items.length ? '✓' : '○'}</button></div>)} </section>; }
function Aside() { return null; }
function Page({ title, eyebrow, children }) { return <section className="page card"><span className="page-eyebrow">{eyebrow}</span><h2>{title}</h2>{children}</section>; }
function NutritionPage({ day, goals, plan }) { return <Page title="Nutrition" eyebrow="Your daily intake"><div className="page-stats"><div><b>{Math.round(day[0])}</b><small>kcal consumed</small></div><div><b>{format(day[1])} g</b><small>protein</small></div><div><b>{format(day[3])} g</b><small>fibre</small></div></div><h3>Daily nutrients</h3>{[['Calories', day[0], goals.calories], ['Protein', day[1], goals.protein], ['Carbohydrates', day[2], 170], ['Fat', day[4], 50], ['Fibre', day[3], 30, '25–30']].map(([label, value, target, displayTarget]) => <div className="progress-row" key={label}><span>{label}</span><b>{format(value)} / {displayTarget || target} g</b><em><i style={{ width: `${Math.min(100, value / target * 100)}%` }} /></em></div>)}<h3>Meals logged</h3><p>{plan.filter(Boolean).length} meal slots are in your plan. Add foods from Home to update these totals.</p></Page>; }
function FitnessPage({ activities, toggleActivity, wellness, updateWellness }) { const burned = activities.filter(activity => activity.complete).reduce((total, activity) => total + activity.duration * 5, 0); return <Page title="Fitness" eyebrow="Movement & recovery"><div className="page-stats"><div><b>{burned}</b><small>kcal burned</small></div><div><b>{wellness.steps.toLocaleString()}</b><small>steps</small></div><div><b>{wellness.sleep} h</b><small>sleep</small></div></div><h3>Today's activities</h3>{activities.map((activity, index) => <button className="page-activity" key={activity.name} onClick={() => toggleActivity(index)}><b>{activity.name}</b><span>{activity.duration} min</span><i>{activity.complete ? 'Completed ✓' : 'Mark complete'}</i></button>)}<div className="page-control"><span>Steps</span><button onClick={() => updateWellness('steps', -500)}>−</button><b>{wellness.steps.toLocaleString()}</b><button onClick={() => updateWellness('steps', 500)}>+</button></div></Page>; }
function ProgressPage({ day, goals, wellness }) { return <Page title="Progress" eyebrow="Your consistency at a glance"><div className="progress-highlight"><strong>{Math.round(day[0] / goals.calories * 100)}%</strong><span>of today's calorie goal</span></div><div className="progress-row"><span>Protein goal</span><b>{Math.round(day[1] / goals.protein * 100)}%</b><em><i style={{ width: `${Math.min(100, day[1] / goals.protein * 100)}%` }} /></em></div><div className="progress-row"><span>Steps goal</span><b>{Math.round(wellness.steps / wellness.stepsGoal * 100)}%</b><em><i style={{ width: `${Math.min(100, wellness.steps / wellness.stepsGoal * 100)}%` }} /></em></div><div className="progress-row"><span>Weekly workouts</span><b>{wellness.workouts} / {wellness.workoutGoal}</b><em><i style={{ width: `${Math.min(100, wellness.workouts / wellness.workoutGoal * 100)}%` }} /></em></div><p className="muted">Keep checking in each day to build a reliable picture of your progress.</p></Page>; }
function FoodPage({ foods: foodItems }) { const [query, setQuery] = useState(''); const visible = foodItems.filter(food => food[0].toLowerCase().includes(query.toLowerCase())); return <Page title="Food" eyebrow="Food items & nutritional values"><input className="food-search" placeholder="Search food items..." value={query} onChange={event => setQuery(event.target.value)} /><div className="food-list">{visible.map(food => <article className="food-card" key={food[0]}><div className="food-card-heading"><b>{food[0]}</b><small>{food[2]}</small></div><div className="food-values"><span><b>{food[3]}</b> kcal</span><span><b>{food[4]}</b> g protein</span><span><b>{food[5]}</b> g carbs</span><span><b>{food[6]}</b> g fibre</span><span><b>{food[7]}</b> g fat</span></div></article>)}</div></Page>; }
function MorePage({ goals, setGoals }) { return <Page title="More" eyebrow="Personalise NutriPlan"><h3>Profile</h3><label className="setting">Name<input defaultValue="Anusha" /></label><button className="primary setting-button">Save preferences</button></Page>; }
function FoodPicker({ onClose, add }) { const [filter, setFilter] = useState('all'); const [selected, setSelected] = useState([]); const visible = foods.filter(f => filter === 'all' || f[1] === Number(filter)); const toggleFood = foodIndex => setSelected(current => current.includes(foodIndex) ? current.filter(index => index !== foodIndex) : [...current, foodIndex]); const addPreset = preset => add(preset.items.map(([name, quantity]) => ({ food: foods.findIndex(([foodName]) => foodName === name), quantity }))); return <div className="modal" onClick={e => e.target === e.currentTarget && onClose()}><div className="sheet"><div className="row"><h2>Add food</h2><select value={filter} onChange={e => setFilter(e.target.value)}><option value="all">All categories</option>{categories.map((c, i) => <option value={i} key={c}>{c}</option>)}</select></div><div className="food-picker-list"><h3 className="picker-section-title">Quick add</h3>{predefinedItems.map(preset => <button className="food-line" key={preset.name} onClick={() => addPreset(preset)}><span><b>{preset.name}</b> <small>{preset.description}</small></span></button>)}<h3 className="picker-section-title">Food items</h3>{visible.map(food => { const foodIndex = foods.indexOf(food); const isSelected = selected.includes(foodIndex); return <button className={`food-line ${isSelected ? 'selected' : ''}`} key={food[0]} aria-pressed={isSelected} onClick={() => toggleFood(foodIndex)}><span>{food[0]} <small>{food[2]}</small></span><small>{isSelected ? '✓ ' : ''}{food[3]} kcal</small></button>; })}</div><div className="picker-actions"><button className="picker-cancel" onClick={onClose}>Cancel</button><button className="primary" disabled={!selected.length} onClick={() => add(selected.map(food => ({ food, quantity: 1 })))}>Add {selected.length || ''} food{selected.length === 1 ? '' : 's'}</button></div></div></div>; }
