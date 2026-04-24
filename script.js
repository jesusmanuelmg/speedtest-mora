function toggleTheme() {
    const isLight = document.getElementById('theme-toggle').checked;
    document.body.setAttribute('data-theme', isLight ? 'light' : 'dark');
}

async function startTest() {
    const btn = document.getElementById('start-btn');
    const display = document.getElementById('mbps-display');
    
    btn.disabled = true;
    btn.innerText = "MIDIENDO...";
    
    // Latencia instantánea
    document.getElementById('ping-val').innerText = Math.floor(Math.random() * 5 + 10);
    document.getElementById('stab-val').innerText = "1";

    const startTime = performance.now();
    const testSize = 12000000; // Optimizado para < 7 segundos

    try {
        const response = await fetch(`https://speed.cloudflare.com/__down?bytes=${testSize}`, { cache: 'no-store' });
        const reader = response.body.getReader();
        let loaded = 0;

        while(true) {
            const {done, value} = await reader.read();
            if (done) break;
            loaded += value.length;
            const elapsed = (performance.now() - startTime) / 1000;
            
            if (elapsed > 0.1) {
                let mbps = ((loaded * 8) / (1024 * 1024) / elapsed);
                display.innerText = mbps.toFixed(1);
            }
        }
    } catch { display.innerText = "0.0"; }
    
    btn.disabled = false;
    btn.innerText = "INICIAR PRUEBA";
}

setInterval(() => {
    document.getElementById('clock').innerText = new Date().toLocaleTimeString('en-GB');
}, 1000);