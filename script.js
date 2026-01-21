document.addEventListener('DOMContentLoaded', () => {
    const timeDisplay = document.getElementById('time-display');
    const dateDisplay = document.getElementById('date-display');
    const settingsPanel = document.getElementById('settings-panel');
    const settingsToggle = document.getElementById('settings-toggle');
    const closeSettings = document.getElementById('close-settings');
    const setTimeBtn = document.getElementById('set-time-btn');
    const resetTimeBtn = document.getElementById('reset-time-btn');
    const fullscreenBtn = document.getElementById('fullscreen-btn');

    const inputDate = document.getElementById('input-date');
    const inputHours = document.getElementById('input-hours');
    const inputMinutes = document.getElementById('input-minutes');
    const inputSeconds = document.getElementById('input-seconds');

    let timeOffset = 0; // Difference between custom time and real time in ms

    // Initialize inputs with current time
    function initInputs() {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        
        inputDate.value = `${year}-${month}-${day}`;
        inputHours.value = now.getHours();
        inputMinutes.value = now.getMinutes();
        inputSeconds.value = now.getSeconds();
    }

    // Main Clock Loop
    function updateClock() {
        const now = new Date(Date.now() + timeOffset);
        
        // Format Time: HH:MM:SS
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        
        // Format Date: YYYY-MM-DD
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');

        timeDisplay.textContent = `${hours}:${minutes}:${seconds}`;
        dateDisplay.textContent = `${year}-${month}-${day}`;
    }

    // Toggle Settings
    settingsToggle.addEventListener('click', () => {
        settingsPanel.classList.remove('hidden');
        initInputs(); // Refresh inputs when opening
    });

    closeSettings.addEventListener('click', () => {
        settingsPanel.classList.add('hidden');
    });

    // Set Custom Time
    setTimeBtn.addEventListener('click', () => {
        const dateVal = inputDate.value; // YYYY-MM-DD
        const h = parseInt(inputHours.value) || 0;
        const m = parseInt(inputMinutes.value) || 0;
        const s = parseInt(inputSeconds.value) || 0;

        if (!dateVal) return;

        const [year, month, day] = dateVal.split('-').map(Number);
        
        // Create custom date object using local time
        const targetDate = new Date(year, month - 1, day, h, m, s);
        
        // Calculate offset: Target Time - Current Real Time
        timeOffset = targetDate.getTime() - Date.now();
        
        settingsPanel.classList.add('hidden');
    });

    // Reset to Real Time
    resetTimeBtn.addEventListener('click', () => {
        timeOffset = 0;
        settingsPanel.classList.add('hidden');
        initInputs();
    });

    // Fullscreen Toggle
    fullscreenBtn.addEventListener('click', () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.log(`Error attempting to enable fullscreen: ${err.message}`);
            });
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }
    });

    // Smooth tick
    setInterval(updateClock, 1000);
    updateClock(); // Initial call
});
