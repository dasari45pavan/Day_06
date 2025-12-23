document.addEventListener('DOMContentLoaded', function() {
    function calculateSI() {
        const p = parseFloat(document.getElementById('principal').value);
        const r = parseFloat(document.getElementById('rate').value);
        const t = parseFloat(document.getElementById('time').value);
        const typeEl = document.getElementById('type');
        const type = typeEl ? typeEl.value : 'simple';

        if (!p || !r || !t) {
            document.getElementById('output').textContent = 'Please fill all fields';
            return;
        }

        if (type === 'simple') {
            const si = (p * r * t) / 100;
            document.getElementById('output').textContent = si.toFixed(2);
        } else {
            const A = p * Math.pow(1 + r / 100, t);
            document.getElementById('output').textContent = (A - p).toFixed(2);
        }
    }

    document.getElementById('calc').addEventListener('click', calculateSI);
    document.getElementById('reset').addEventListener('click', function() {
        document.getElementById('principal').value = '';
        document.getElementById('rate').value = '';
        document.getElementById('time').value = '';
        document.getElementById('output').textContent = '—';
    });
});