let active = false;

/* Add Activity Logs */
function addLog(message){
    const log = document.getElementById("log");
    const item = document.createElement("div");
    item.className = "log";
    item.innerText = `${new Date().toLocaleTimeString()} - ${message}`;
    log.prepend(item);
}

/* System Toggle */
function toggleSystem(){
    active = !active;
    const status = document.getElementById("status");
    const btn = document.getElementById("sysBtn");

    if(active){
        status.innerHTML = `Status: <span class="badge active">Active</span>`;
        btn.innerText = "Deactivate System";
        addLog("System Activated");
    }else{
        status.innerHTML = `Status: <span class="badge idle">Idle</span>`;
        btn.innerText = "Activate System";
        addLog("System Deactivated");
    }
}

/* Theme Toggle */
function toggleTheme(){
    document.body.classList.toggle("light");
    const btn = document.querySelector(".theme-btn");

    if(document.body.classList.contains("light")){
        btn.innerHTML = "☀️ Light Mode";
    }else{
        btn.innerHTML = "🌙 Dark Mode";
    }
    addLog("Theme Changed");
}

/* Initial Log */
window.onload = () => {
    addLog("Dashboard Initialized");
};