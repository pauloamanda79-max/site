// Funções de comportamento do site movidas de mesite.html

function scrollToSection(sectionId) {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
}

function handleFormSubmit(event) {
    event.preventDefault();
    // Simula envio do formulário
    const form = event.target;
    const messageDiv = document.getElementById('form-message');

    // Mostra mensagem de sucesso
    if (messageDiv) {
        messageDiv.classList.remove('hidden');
    }
    form.reset();

    // Esconde a mensagem após 5 segundos
    setTimeout(() => {
        if (messageDiv) messageDiv.classList.add('hidden');
    }, 5000);
}

// Smooth scroll para links do menu
document.addEventListener('click', function(e) {
    const el = e.target.closest('a[href^="#"]');
    if (!el) return;
    e.preventDefault();
    const target = document.querySelector(el.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
});

// Animação de código MQL5
function animateCode() {
    const codeLines = [
        '<span class="text-blue-400">//+------------------------------------------------------------------+</span>',
    '<span class="text-blue-400">//| Expert Advisor - mql5meta                                         |</span>',
        '<span class="text-blue-400">//+------------------------------------------------------------------+</span>',
        '',
    '<span class="text-purple-400">#property</span> <span class="text-yellow-400">copyright</span> <span class="text-green-300">"mql5meta"</span>',
        '<span class="text-purple-400">#property</span> <span class="text-yellow-400">version</span> <span class="text-green-300">"1.00"</span>',
        '',
        '<span class="text-purple-400">input</span> <span class="text-cyan-400">double</span> <span class="text-white">LotSize</span> = <span class="text-orange-400">0.1</span>;',
        '<span class="text-purple-400">input</span> <span class="text-cyan-400">int</span> <span class="text-white">StopLoss</span> = <span class="text-orange-400">100</span>;',
        '<span class="text-purple-400">input</span> <span class="text-cyan-400">int</span> <span class="text-white">TakeProfit</span> = <span class="text-orange-400">200</span>;',
        '',
        '<span class="text-cyan-400">void</span> <span class="text-yellow-400">OnTick</span>()',
        '{',
        '&nbsp;&nbsp;<span class="text-purple-400">if</span>(<span class="text-yellow-400">CheckBuySignal</span>())',
        '&nbsp;&nbsp;{',
        '&nbsp;&nbsp;&nbsp;&nbsp;<span class="text-yellow-400">OpenBuyOrder</span>();',
        '&nbsp;&nbsp;}',
        '&nbsp;&nbsp;<span class="text-purple-400">else if</span>(<span class="text-yellow-400">CheckSellSignal</span>())',
        '&nbsp;&nbsp;{',
        '&nbsp;&nbsp;&nbsp;&nbsp;<span class="text-yellow-400">OpenSellOrder</span>();',
        '&nbsp;&nbsp;}',
        '}',
        '',
        '<span class="text-cyan-400">bool</span> <span class="text-yellow-400">CheckBuySignal</span>()',
        '{',
        '&nbsp;&nbsp;<span class="text-purple-400">return</span> <span class="text-white">iMA</span>(<span class="text-green-300">NULL</span>, <span class="text-orange-400">0</span>, <span class="text-orange-400">14</span>, <span class="text-orange-400">0</span>, <span class="text-white">MODE_SMA</span>, <span class="text-white">PRICE_CLOSE</span>, <span class="text-orange-400">1</span>) >',
        '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="text-white">iMA</span>(<span class="text-green-300">NULL</span>, <span class="text-orange-400">0</span>, <span class="text-orange-400">50</span>, <span class="text-orange-400">0</span>, <span class="text-white">MODE_SMA</span>, <span class="text-white">PRICE_CLOSE</span>, <span class="text-orange-400">1</span>);',
        '}'
    ];

    const codeElement = document.getElementById('code-animation');
    if (!codeElement) return;
    let currentLine = 0;

    function typeLine() {
        if (currentLine < codeLines.length) {
            const line = codeLines[currentLine];
            codeElement.innerHTML += line + '<br>';
            currentLine++;

            // Scroll para baixo suavemente
            codeElement.scrollTop = codeElement.scrollHeight;

            setTimeout(typeLine, Math.random() * 300 + 200);
        } else {
            // Adiciona cursor piscando no final
            codeElement.innerHTML += '<span class="blinking-cursor">|</span>';

            // Reinicia a animação após 3 segundos
            setTimeout(() => {
                codeElement.innerHTML = '';
                currentLine = 0;
                typeLine();
            }, 3000);
        }
    }

    typeLine();
}

// Inicia a animação quando a página carrega
window.addEventListener('load', () => {
    setTimeout(animateCode, 1000);
});

// Add interactive behavior to buttons and implement ripple + mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
    // Add btn-interactive class to most buttons (except the mobile menu button)
    document.querySelectorAll('button').forEach(btn => {
        if (btn.id === 'mobile-menu-button') return;
        btn.classList.add('btn-interactive');
    });

    // Ripple effect
    document.body.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-interactive');
        if (!btn) return;

        const rect = btn.getBoundingClientRect();
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        // position relative to button
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        btn.appendChild(ripple);
        // remove after animation
        setTimeout(() => ripple.remove(), 700);
    });

    // Mobile menu toggle
    const mobileBtn = document.getElementById('mobile-menu-button');
    const navLinks = document.getElementById('nav-links');
    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            const isHidden = navLinks.classList.toggle('hidden');
            const expanded = mobileBtn.getAttribute('aria-expanded') === 'true';
            mobileBtn.setAttribute('aria-expanded', String(!expanded));
            // when opening on mobile, set display block
            if (!isHidden) {
                navLinks.classList.remove('hidden');
            }
        });
    }
});

// Export nothing; script is loaded with defer in HTML
