try { const v = localStorage.getItem('intervene-demo-theme'); if (v === 'light' || v === 'dark') document.documentElement.dataset.theme = v; } catch {}
