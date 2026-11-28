(function () {
  const leafFrame = document.querySelector(".leaf-frame");
  const heroLeaf = document.getElementById("heroLeaf");
  const sadhyaTarget = document.getElementById("sadhyaTarget");
  const sadhyaCard = sadhyaTarget ? sadhyaTarget.closest(".menu-card") : null;

  function moveSadhyaLeaf() {
    if (!leafFrame || !heroLeaf || !sadhyaTarget) return;

    if (window.innerWidth <= 820) {
      heroLeaf.style.opacity = "1";
      heroLeaf.style.transform = "rotate(-15deg)";
      return;
    }

    if (sadhyaCard && sadhyaCard.classList.contains("hidden")) {
      heroLeaf.style.opacity = "0";
      return;
    } else {
      heroLeaf.style.opacity = "1";
    }

    const startRect = leafFrame.getBoundingClientRect();
    const targetRect = sadhyaTarget.getBoundingClientRect();
    if (startRect.width === 0 || targetRect.width === 0) return;

    const scrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
    const targetPageTop = targetRect.top + scrollY;
    const arrivalScrollY = Math.max(targetPageTop - window.innerHeight * 0.38, 180);
    const progress = Math.min(Math.max(scrollY / arrivalScrollY, 0), 1);

    const startX = startRect.width * 0.25;
    const startY = -10;
    const startScale = 1.45;
    const startRotate = -30;

    const endX = (targetRect.left + targetRect.width / 2) - (startRect.left + startRect.width / 2);
    const endY = (targetRect.top + targetRect.height / 2) - (startRect.top + startRect.height / 2);
    const endScale = Math.min((targetRect.width * 0.82) / startRect.width, (targetRect.height * 0.85) / startRect.height);
    const endRotate = 0;

    const x = startX + (endX - startX) * progress;
    const y = startY + (endY - startY) * progress;
    const scale = startScale + (endScale - startScale) * progress;
    const rotate = startRotate + (endRotate - startRotate) * progress;

    heroLeaf.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale}) rotate(${rotate}deg)`;
  }

  window.addEventListener("scroll", moveSadhyaLeaf, { passive: true });
  window.addEventListener("resize", moveSadhyaLeaf);
  window.addEventListener("load", moveSadhyaLeaf);

  document.addEventListener("DOMContentLoaded", () => {
    moveSadhyaLeaf();

    // 1. Mobile Navigation Toggle
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");
    if (menuToggle && navMenu) {
      menuToggle.addEventListener("click", () => navMenu.classList.toggle("open"));
      document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => navMenu.classList.remove("open"));
      });
    }

    // 2. Menu Category Filter
    const filterButtons = document.querySelectorAll(".filter-btn");
    const menuCards = document.querySelectorAll(".menu-card");
    filterButtons.forEach(button => {
      button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const category = button.getAttribute("data-filter");
        menuCards.forEach(card => {
          if (category === "all" || card.getAttribute("data-category") === category) {
            card.classList.remove("hidden");
          } else {
            card.classList.add("hidden");
          }
        });
        moveSadhyaLeaf();
      });
    });

    // 3. Enforce 03:00 PM – 10:00 PM range on native <input type="time">
    const timeInput = document.getElementById("time");
    const bookingMessage = document.getElementById("bookingMessage");

    if (timeInput) {
      timeInput.addEventListener("change", () => {
        if (!timeInput.value) return;
        if (timeInput.value < "15:00" || timeInput.value > "22:00") {
          bookingMessage.style.color = "#d9822b";
          bookingMessage.textContent = "🌿 Our kitchen stoves are warming up! Chef Arjun serves from 03:00 PM to 10:00 PM—pick a cosy slot between then!";
        } else {
          bookingMessage.textContent = "";
        }
      });
    }

    // 4. Enforce Booking At Least 1 Day Prior (Tomorrow onwards)
    const dateInput = document.getElementById("date");
    function getTomorrowISO() {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      return tomorrow.toISOString().slice(0, 10);
    }

    if (dateInput) {
      const minBookingDate = getTomorrowISO();
      dateInput.setAttribute("min", minBookingDate);
      dateInput.value = minBookingDate;
    }

    // 5. Restrict Phone Input to Only Numbers & '+'
    const phoneInput = document.getElementById("phone");
    if (phoneInput) {
      phoneInput.addEventListener("input", () => {
        let cleaned = phoneInput.value.replace(/[^0-9+]/g, "");
        if (cleaned.indexOf("+") > 0) {
          cleaned = cleaned.replace(/\+/g, "");
        }
        phoneInput.value = cleaned;
      });
    }

    // 6. Direct Email Delivery via Web3Forms
    const WEB3FORMS_KEY = "09a77d75-e9fa-49f0-84e6-50f2c9e6d17e";
    const bookingForm = document.getElementById("bookingForm");
    const bookBtn = document.getElementById("bookBtn");

    async function handleBooking(e) {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }

      const savedScroll = window.scrollY;
      const name = document.getElementById("name").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const guests = document.getElementById("guests").value;
      const date = document.getElementById("date").value;
      const timeValue = timeInput ? timeInput.value : "19:30";
      const notesInput = document.getElementById("notes");
      const notes = notesInput ? notesInput.value.trim() : "";

      if (!name) {
        bookingMessage.style.color = "#d9822b";
        bookingMessage.textContent = "👋 Tell us your name so Chef Arjun knows who to welcome!";
        window.scrollTo({ top: savedScroll, behavior: "instant" });
        return;
      }

      if (!phone || !/^\+?[0-9]{7,15}$/.test(phone)) {
        bookingMessage.style.color = "#d9822b";
        bookingMessage.textContent = "📱 Please enter a valid mobile number (7–15 digits; + is optional) so we can confirm your table!";
        window.scrollTo({ top: savedScroll, behavior: "instant" });
        return;
      }

      if (!date || date < getTomorrowISO()) {
        bookingMessage.style.color = "#d9822b";
        bookingMessage.textContent = "🍛 Good spices take time! Please book at least 1 day ahead so Chef Arjun's team can prep your feast fresh.";
        window.scrollTo({ top: savedScroll, behavior: "instant" });
        return;
      }

      if (!timeValue || timeValue < "15:00" || timeValue > "22:00") {
        bookingMessage.style.color = "#d9822b";
        bookingMessage.textContent = "🌿 Our kitchen stoves are warming up! Chef Arjun serves from 03:00 PM to 10:00 PM—pick a cosy slot between then!";
        window.scrollTo({ top: savedScroll, behavior: "instant" });
        return;
      }

      bookBtn.disabled = true;
      bookBtn.textContent = "Sending Booking...";
      bookingMessage.style.color = "#57615b";
      bookingMessage.textContent = "Sending your table request to Chef Arjun's kitchen...";

      try {
        const response = await fetch("https://web3forms.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `New Table Booking: ${name} (${guests} Guests) - Arjun's Kitchen`,
            from_name: "Arjun's Kitchen Website",
            Customer_Name: name,
            UK_Mobile: phone,
            Guests: guests,
            Reservation_Date: date,
            Reservation_Time: timeValue,
            Remarks_And_Dietary_Notes: notes || "None"
          })
        });

        const result = await response.json();

        if (result.success) {
          bookingMessage.style.color = "#5E8351";
          bookingMessage.textContent = `✨ Yay, ${name}! Your table for ${guests} guests on ${date} at ${timeValue} has been emailed to Chef Arjun's team!`;
          document.getElementById("name").value = "";
          document.getElementById("phone").value = "";
          if (notesInput) notesInput.value = "";
          if (dateInput) dateInput.value = getTomorrowISO();
          if (timeInput) timeInput.value = "19:30";
        } else {
          throw new Error(result.message || "Email failed");
        }
      } catch (err) {
        bookingMessage.style.color = "#b91c1c";
        bookingMessage.textContent = "⚠️ Couldn't reach the mail server right now—please call Chef Arjun directly on +44 20 872 232 77.";
      } finally {
        bookBtn.disabled = false;
        bookBtn.textContent = "Confirm Booking";
        window.scrollTo({ top: savedScroll, behavior: "instant" });
      }
    }

    if (bookBtn && bookingMessage) {
      bookBtn.addEventListener("click", handleBooking);
    }
    if (bookingForm) {
      bookingForm.addEventListener("submit", handleBooking);
    }
  });
})();
