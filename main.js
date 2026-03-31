import './style.css';

// Subtle text reveal effect for headers
document.addEventListener('DOMContentLoaded', () => {
    const glitchedElements = document.querySelectorAll('.glitch-reveal');
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!#$*+";
    
    function runGlitch(el, delay = 0) {
        if (el.dataset.isGlitching === 'true') return;
        el.dataset.isGlitching = 'true';

        const originalText = el.getAttribute('data-text') || el.innerText;
        el.setAttribute('data-text', originalText);
        let iter = 0;
        
        setTimeout(() => {
            const interval = setInterval(() => {
                el.innerText = originalText.split('').map((char, index) => {
                    if (char === ' ') return ' ';
                    if (index < iter) {
                        return originalText[index];
                    }
                    if (index < iter + 5) {
                        return letters[Math.floor(Math.random() * letters.length)];
                    }
                    return originalText[index];
                }).join('');
                
                if (iter >= originalText.length) {
                    clearInterval(interval);
                    el.innerText = originalText;
                    el.dataset.isGlitching = 'false';
                }
                iter += 1;
            }, 30);
        }, delay);
    }

    // Initial load stagger
    glitchedElements.forEach((el, ind) => {
        runGlitch(el, ind * 150 + 50);
    });

    // Hover effect trigger on panels
    const panels = document.querySelectorAll('.panel');
    panels.forEach(panel => {
        panel.addEventListener('mouseenter', () => {
            const header = panel.querySelector('.glitch-reveal');
            if (header) {
                runGlitch(header, 0);
            }
        });
    });

    // Interactive Terminal Logic
    const termInput = document.getElementById('term-input');
    const termBody = document.getElementById('term-body');
    const termInputContainer = document.querySelector('.term-input-line');

    if (termInput && termBody && termInputContainer) {
        // Hide terminal internals initially
        termInputContainer.style.display = 'none';
        termBody.querySelectorAll('.term-line').forEach(l => l.style.display = 'none');

        let hasBooted = false;
        const bootSequence = [
            "Mounting /dev/nvme0n1p1.......... [OK]",
            "Starting networking services..... [OK]",
            "Loading kernel modules........... [OK]",
            "Initializing security protocols.. [OK]",
            "Connecting to ASM array.......... [OK]",
            "Welcome to AGENTIC OS v1.0.1",
            "System initialized. Type 'help' to see available commands."
        ];

        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !hasBooted) {
                hasBooted = true;
                let i = 0;
                const bootInterval = setInterval(() => {
                    if (i < bootSequence.length) {
                        const line = document.createElement('div');
                        line.className = 'term-line';
                        line.innerText = bootSequence[i];
                        termBody.insertBefore(line, termInputContainer);
                        termBody.scrollTop = termBody.scrollHeight;
                        i++;
                    } else {
                        clearInterval(bootInterval);
                        termInputContainer.style.display = 'flex';
                        termBody.scrollTop = termBody.scrollHeight;
                    }
                }, 250);
            }
        }, { threshold: 0.2 });
        
        const terminalSection = document.querySelector('.terminal-container');
        if (terminalSection) observer.observe(terminalSection);

        termInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const command = termInput.value.trim().toLowerCase();
                const pastCmd = document.createElement('div');
                pastCmd.className = 'term-line';
                pastCmd.innerHTML = `<span class="prompt">root@alias:~$</span> ${termInput.value}`;
                termBody.insertBefore(pastCmd, termInput.parentElement);
                
                termInput.value = '';
                
                let response = '';
                switch(command) {
                    case 'help':
                        response = "Available commands: \n  whoami  - display user info\n  skills  - display core competencies\n  contact - display contact info\n  clear   - clear terminal\n  ls      - list available assets";
                        break;
                    case 'whoami':
                        response = "Patrick Williams. Cybersecurity Consultant. OSCP & CAISP Certified. AI Security Specialist.";
                        break;
                    case 'skills':
                        response = "-> Penetration Testing\n-> Vibe Coding\n-> DevSecOps\n-> AI Red Teaming";
                        break;
                    case 'contact':
                        response = "Email locally at: patrick.williams022@gmail.com";
                        break;
                    case 'ls':
                        response = "index.html  main.js  style.css  .classified/";
                        break;
                    case 'clear':
                        const lines = termBody.querySelectorAll('.term-line');
                        lines.forEach(line => line.remove());
                        return;
                    case '':
                        return;
                    default:
                        response = `bash: ${command}: command not found`;
                }

                const resDiv = document.createElement('div');
                resDiv.className = 'term-line';
                resDiv.innerText = response;
                termBody.insertBefore(resDiv, termInput.parentElement);
                
                termBody.scrollTop = termBody.scrollHeight;
            }
        });
        
        // Focus terminal on click anywhere in body
        termBody.addEventListener('click', () => {
            termInput.focus();
        });
    }
});
