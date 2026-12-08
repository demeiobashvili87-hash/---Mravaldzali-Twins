
// მობილური მენიუ
const menuToggle = document.getElementById('mobileMenu');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// ლინკზე დაჭერისას მობილური მენიუს დახურვა
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// ფასის კალკულატორი (400 ლარი / ღამე)
const checkInInput = document.getElementById('checkIn');
const checkOutInput = document.getElementById('checkOut');
const nightsCountEl = document.getElementById('nightsCount');
const calcFormulaEl = document.getElementById('calcFormula');
const totalPriceEl = document.getElementById('totalPrice');
const PRICE_PER_NIGHT = 400;

// ჩასვი შენი WhatsApp ნომერი (მაგ: 995599123456)
const OWNER_WHATSAPP = '995555000000';

const today = new Date().toISOString().split('T')[0];
checkInInput.setAttribute('min', today);
checkOutInput.setAttribute('min', today);

function calculateTotal() {
    if (!checkInInput.value || !checkOutInput.value) {
        resetPrice();
        return;
    }

    const start = new Date(checkInInput.value);
    const end = new Date(checkOutInput.value);
    const diffDays = Math.round((end - start) / (1000 * 60 * 60 * 24));

    if (diffDays > 0) {
        const total = diffDays * PRICE_PER_NIGHT;
        nightsCountEl.textContent = diffDays;
        calcFormulaEl.textContent = `${diffDays} × ${PRICE_PER_NIGHT} ₾`;
        totalPriceEl.textContent = `${total} ₾`;
    } else {
        resetPrice();
    }
}

function resetPrice() {
    nightsCountEl.textContent = '0';
    calcFormulaEl.textContent = `0 × ${PRICE_PER_NIGHT} ₾`;
    totalPriceEl.textContent = '0 ₾';
}

checkInInput.addEventListener('change', () => {
    checkOutInput.setAttribute('min', checkInInput.value || today);
    if (checkOutInput.value && checkOutInput.value <= checkInInput.value) {
        checkOutInput.value = '';
    }
    calculateTotal();
});

checkOutInput.addEventListener('change', calculateTotal);

// ჯავშნის გაგზავნა WhatsApp-ზე
const bookingForm = document.getElementById('bookingForm');
const bookingMessage = document.getElementById('bookingMessage');

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('guestName').value.trim();
    const phone = document.getElementById('guestPhone').value.trim();
    const checkIn = checkInInput.value;
    const checkOut = checkOutInput.value;

    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const nights = Math.round((end - start) / (1000 * 60 * 60 * 24));

    if (!nights || nights <= 0) {
        bookingMessage.style.color = '#ff6b6b';
        bookingMessage.textContent = 'გასვლის თარიღი შესვლის თარიღზე გვიან უნდა იყოს.';
        return;
    }

    const total = nights * PRICE_PER_NIGHT;

    const text =
        `გამარჯობა! მინდა კოტეჯის (mravaldzali.twins) დაჯავშნა:\n` +
        `• სახელი: ${name}\n` +
        `• ტელეფონი: ${phone}\n` +
        `• შესვლა: ${checkIn}\n` +
        `• გასვლა: ${checkOut}\n` +
        `• ღამეები: ${nights} (${nights} × 400 ₾)\n` +
        `• პარკინგი: უფასო\n` +
        `• ჯამური ფასი: ${total} ₾`;

    bookingMessage.style.color = '#d4af37';
    bookingMessage.textContent = `იხსნება WhatsApp (${nights} ღამე — ${total} ₾)...`;

    const waUrl = `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
});

// გალერეის მოდალი
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImg');
const closeModal = document.querySelector('.close-modal');

document.querySelectorAll('.gallery-item').forEach(img => {
    img.addEventListener('click', () => {
        modal.style.display = 'flex';
        modalImg.src = img.src;
        modalImg.alt = img.alt;
    });
});

function hideModal() {
    modal.style.display = 'none';
}

closeModal.addEventListener('click', hideModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) hideModal();
});

<FollowUp label="გინდა დავამატოთ ქართული/ინგლისური ენის გადართვის ღილაკი ტურისტებისთვის?" query="დაამატე საიტზე mravaldzali.twins ქართული და ინგლისური ენის გადართვის ღილაკი." />