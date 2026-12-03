const STORAGE_KEY = "studyflow.tasks.v1";
const starterTasks = [
  {id:"demo-1",title:"Review database normalization notes",category:"Study",priority:"High",date:"",done:false},
  {id:"demo-2",title:"Finish the web development assignment",category:"Assignment",priority:"Medium",date:"",done:false},
  {id:"demo-3",title:"Revise Python functions and loops",category:"Exam",priority:"Low",date:"",done:true}
];

let tasks = loadTasks();
let currentFilter = "all";
const $ = (id) => document.getElementById(id);

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === null ? starterTasks : JSON.parse(saved);
  } catch (error) {
    console.error("Could not load saved tasks:", error);
    return starterTasks;
  }
}
function saveTasks() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }
  catch (error) { showToast("Could not save tasks in this browser."); }
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function formatDate(value) {
  if (!value) return "No deadline";
  return new Date(value + "T00:00:00").toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"});
}
function render() {
  const total = tasks.length, completed = tasks.filter(t=>t.done).length, pending = total-completed;
  const percent = total ? Math.round(completed/total*100) : 0;
  $("total-count").textContent = total;
  $("pending-count").textContent = pending;
  $("completed-count").textContent = completed;
  $("progress-number").textContent = percent;
  $("progress-fill").style.width = percent + "%";
  const visible = tasks.filter(t => currentFilter==="all" || (currentFilter==="pending" ? !t.done : t.done));
  $("task-list").innerHTML = visible.map(task => `
    <article class="task-item ${task.done ? "is-complete" : ""}">
      <button class="check-btn" data-action="toggle" data-id="${escapeHTML(task.id)}" aria-label="${task.done ? "Mark pending" : "Mark completed"}">${task.done ? "✓" : ""}</button>
      <div class="task-main">
        <div class="task-title">${escapeHTML(task.title)}</div>
        <div class="task-meta"><span><i class="category-dot"></i>${escapeHTML(task.category)}</span><span>◷ ${escapeHTML(formatDate(task.date))}</span></div>
      </div>
      <span class="priority ${task.priority.toLowerCase()}">${escapeHTML(task.priority)} priority</span>
      <button class="delete-btn" data-action="delete" data-id="${escapeHTML(task.id)}" aria-label="Delete ${escapeHTML(task.title)}" title="Delete task">×</button>
    </article>`).join("");
  $("empty-state").style.display = visible.length ? "none" : "block";
  $("task-list").style.display = visible.length ? "grid" : "none";
  $("tasks-heading").textContent = currentFilter==="all" ? "Your tasks" : currentFilter==="pending" ? "Pending tasks" : "Completed tasks";
  $("page-label").textContent = currentFilter==="all" ? "Overview" : currentFilter==="pending" ? "Pending tasks" : "Completed";
  document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.toggle("selected",btn.dataset.filter===currentFilter));
}
function setFilter(filter) {
  currentFilter=filter;
  document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.filter===filter));
  render();
}
function openModal() {
  $("modal-backdrop").classList.add("open");
  $("modal-backdrop").setAttribute("aria-hidden","false");
  $("task-title").focus();
}
function closeModal() {
  $("modal-backdrop").classList.remove("open");
  $("modal-backdrop").setAttribute("aria-hidden","true");
  $("task-form").reset();
}
function showToast(message) {
  const toast=$("toast"); toast.textContent=message; toast.classList.add("show");
  clearTimeout(showToast.timer); showToast.timer=setTimeout(()=>toast.classList.remove("show"),2200);
}
$("today-label").textContent = new Date().toLocaleDateString(undefined,{weekday:"short",day:"numeric",month:"short",year:"numeric"});
$("open-modal").addEventListener("click",openModal);
$("empty-add").addEventListener("click",openModal);
$("close-modal").addEventListener("click",closeModal);
$("cancel-modal").addEventListener("click",closeModal);
$("modal-backdrop").addEventListener("click",e=>{if(e.target===$("modal-backdrop"))closeModal();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
document.querySelectorAll("[data-filter]").forEach(btn=>btn.addEventListener("click",()=>setFilter(btn.dataset.filter)));
$("task-form").addEventListener("submit",e=>{
  e.preventDefault();
  const form=new FormData(e.currentTarget);
  const title=String(form.get("title")).trim();
  if(!title){$("task-title").focus();return;}
  tasks.unshift({id:crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2),title,category:form.get("category"),priority:form.get("priority"),date:form.get("date"),done:false});
  saveTasks(); closeModal(); setFilter("all"); showToast("Task added to your planner.");
});
$("task-list").addEventListener("click",e=>{
  const button=e.target.closest("button[data-action]"); if(!button)return;
  const {action,id}=button.dataset;
  if(action==="toggle"){
    tasks=tasks.map(t=>t.id===id?{...t,done:!t.done}:t);
    saveTasks();render();showToast("Task status updated.");
  } else if(action==="delete"){
    tasks=tasks.filter(t=>t.id!==id);
    saveTasks();render();showToast("Task deleted.");
  }
});
render();