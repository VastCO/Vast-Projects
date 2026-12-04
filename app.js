document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('open');
        });
    }

    // 2. Live Rate Calculator (Home Page)
    const calcAmount = document.getElementById('calcAmount');
    const calcCurrency = document.getElementById('calcCurrency');
    const calcRate = document.getElementById('calcRate');
    const calcResult = document.getElementById('calcResult');

    function updateEstimator() {
        if (!calcAmount || !calcCurrency) return;
        const amount = parseFloat(calcAmount.value) || 0;
        const option = calcCurrency.options[calcCurrency.selectedIndex];
        const code = option.value;
        const rate = parseFloat(option.dataset.rate);
        const converted = amount * rate;

        calcRate.textContent = `1 USD = ${rate.toLocaleString('en-US', { minimumFractionDigits: 2 })} ${code}`;
        calcResult.textContent = `${converted.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${code}`;
    }

    if (calcAmount && calcCurrency) {
        calcAmount.addEventListener('input', updateEstimator);
        calcCurrency.addEventListener('change', updateEstimator);
        updateEstimator();
    }

    // 3. FAQ Accordion (Home Page)
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            item.classList.toggle('open');
        });
    });

    // 4. Interactive Card Freeze Demo (Features Page)
    const freezeToggleBtn = document.getElementById('freezeToggleBtn');
    const demoCardPreview = document.getElementById('demoCardPreview');
    const cardStatusTitle = document.getElementById('cardStatusTitle');
    const cardStatusSub = document.getElementById('cardStatusSub');
    let isFrozen = false;

    if (freezeToggleBtn && demoCardPreview) {
        freezeToggleBtn.addEventListener('click', () => {
            isFrozen = !isFrozen;
            demoCardPreview.classList.toggle('is-frozen', isFrozen);
            freezeToggleBtn.classList.toggle('frozen', isFrozen);
            freezeToggleBtn.textContent = isFrozen ? 'Unfreeze Card' : 'Freeze Card';
            cardStatusTitle.textContent = isFrozen ? 'Card is Frozen' : 'Card is Active';
            cardStatusSub.textContent = isFrozen
                ? 'All online charges are temporarily blocked'
                : 'Ready for online payments';
        });
    }

    // 5. Contact Form (Contact Page)
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('senderName').value.trim();
            formStatus.textContent = `Thank you, ${name}. Your note has been routed to Vast Enterprise (vastenterprise@gmail.com).`;
            contactForm.reset();
        });
    }
});