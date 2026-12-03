(function () {
  const menuBtn = document.getElementById('box137');
  const navEl = document.getElementById('box136');
  const courseButtons = document.querySelectorAll('.box138');
 
  const courseSelect = document.getElementById('box144');
  const branchSelect = document.getElementById('box145');
  const faqContainer = document.getElementById('box140');
  const formEl = document.getElementById('box141');
  const nameInput = document.getElementById('box142');
  const phoneInput = document.getElementById('box143');
  const resultBox = document.getElementById('box146');
  const btn = document.getElementById("box139")

  if (menuBtn && navEl) {
    menuBtn.addEventListener('click', function () {
      navEl.classList.toggle('box135');
    });

    navEl.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navEl.classList.remove('box135');
      });
    });
  }

  function scrollToRegistration() {
    const target = document.getElementById('royxat');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  courseButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const courseValue = btn.getAttribute('data-course');
      if (courseSelect && courseValue) {
        courseSelect.value = courseValue;
      }
      scrollToRegistration();
    });
  });

  branchButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const branchValue = btn.getAttribute('data-branch');
      if (branchSelect && branchValue) {
        branchSelect.value = branchValue;
      }
      scrollToRegistration();
    });
  });

  if (faqContainer) {
    const items = faqContainer.querySelectorAll('.box103');
    items.forEach(function (item) {
      const trigger = item.querySelector('.box104');
      const icon = item.querySelector('.box105');
      if (!trigger) return;

      trigger.addEventListener('click', function () {
        const isOpen = item.classList.contains('box107');
        items.forEach(function (other) {
          other.classList.remove('box107');
          const otherIcon = other.querySelector('.box105');
          if (otherIcon) otherIcon.textContent = '+';
        });

        if (!isOpen) {
          item.classList.add('box107');
          if (icon) icon.textContent = '−';
        }
      });
    });
  }

  if (formEl && resultBox) {
    formEl.addEventListener('submit', function (e) {
      e.preventDefault();

      const nameVal = nameInput ? nameInput.value.trim() : '';
      const phoneVal = phoneInput ? phoneInput.value.trim() : '';
      const courseVal = courseSelect ? courseSelect.value : '';
      const branchVal = branchSelect ? branchSelect.value : '';

      resultBox.classList.add('box124');

      if (!nameVal || !phoneVal || phoneVal === '+998' || !courseVal || !branchVal) {
        resultBox.style.background = 'rgba(127, 29, 29, 0.25)';
        resultBox.style.borderColor = 'rgba(248, 113, 113, 0.5)';
        resultBox.style.color = '#fca5a5';
        resultBox.textContent = "Iltimos, ismingiz, telefon raqamingiz, kurs va filialni to'liq tanlang.";
        return;
      }

      resultBox.style.background = 'rgba(229, 195, 134, 0.14)';
      resultBox.style.borderColor = 'rgba(229, 195, 134, 0.55)';
      resultBox.style.color = '#f4d79e';
      resultBox.textContent =
        "Rahmat, " +
        nameVal +
        "! Arizangiz qabul qilindi (" +
        courseVal +
        " • " +
        branchVal +
        "). Mutaxassisimiz tez orada " +
        phoneVal +
        " raqamiga bog'lanadi.";

      formEl.reset();
      if (phoneInput) {
        phoneInput.value = '+998 ';
      }
    });
  }
})();
document.querySelectorAll(".box101").forEach(button => {
    button.addEventListener("click", function () {
        if (this.classList.contains("loading")) return;

        const oldText = this.innerHTML;

        this.classList.add("loading");
        this.disabled = true;
        this.innerHTML = `
            <span class="loader"></span>
            Yuklanmoqda...
        `;

        setTimeout(() => {
            this.innerHTML = oldText;
            this.classList.remove("loading");
            this.disabled = false;
        }, 2000);
        
    });
});
