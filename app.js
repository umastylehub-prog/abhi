window.addEventListener('load', () => {
  // Splash screen hide
  setTimeout(() => {
    document.querySelector('.splash').style.display = 'none';
    document.querySelector('.app').style.display = 'flex';
  }, 2000); // 2 seconds splash

  // Bottom nav page switch
  const buttons = document.querySelectorAll('.bottom-nav button');
  const pages = document.querySelectorAll('.page');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-target');
      pages.forEach(p => p.classList.remove('active'));
      document.getElementById(target).classList.add('active');
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
  if(document.querySelector('.bottom-nav button[data-target="home"]')){
    document.querySelector('.bottom-nav button[data-target="home"]').classList.add('active');
  }
});

// --- Live Search Functionality ---
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      performSearch(this.value);
    });
  }
});

function performSearch(query) {
  if(!query) return;
  query = query.toLowerCase().trim();
  let cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    let name = card.getAttribute("data-name").toLowerCase();
    if (name.includes(query)) {
      card.style.display = "block";   // show matching card
    } else {
      card.style.display = "none";    // hide non-matching card
    }
  });
}

// === Voice Recognition Feature ===
window.addEventListener("load", () => {
  const micBtn = document.getElementById("micBtn");
  const micBtnModal = document.getElementById("micBtnModal");
  const searchInput = document.getElementById("searchInput");
  const langSelect = document.getElementById("langSelect");
  const voiceModal = document.getElementById("voiceModal");
  const waveform = document.getElementById("waveform");
  const tryAgainBtn = document.getElementById("tryAgainBtn");
  const voiceStatus = document.getElementById("voiceStatus");

  if (!micBtn || !searchInput || !voiceModal) return;

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    console.log("SpeechRecognition not supported in this browser.");
    return;
  }
  const recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = false;

  // Mic button click (search bar)
  micBtn.addEventListener("click", (e) => {
    e.preventDefault();
    let selectedLang = langSelect ? langSelect.value : "en-US";
    recognition.lang = selectedLang;

    // Reset modal to normal state
    voiceStatus.innerText = "Listening...";
    tryAgainBtn.style.display = "none";
    micBtnModal.classList.remove("error");
    waveform.classList.remove("error");

    voiceModal.classList.add("active");
    recognition.start();
  });

  // Mic button click (inside modal)
  if (micBtnModal) {
    micBtnModal.addEventListener("click", (e) => {
      e.preventDefault();
      let selectedLang = langSelect ? langSelect.value : "en-US";
      recognition.lang = selectedLang;

      voiceStatus.innerText = "Listening...";
      tryAgainBtn.style.display = "none";
      micBtnModal.classList.remove("error");
      waveform.classList.remove("error");

      recognition.start();
    });
  }

  // Voice result
  recognition.onresult = (event) => {
    let transcript = event.results[0][0].transcript;
    searchInput.value = transcript;
    voiceModal.classList.remove("active");
    performSearch(transcript);
  };

  // Error
  recognition.onerror = (err) => {
    console.log("Speech recognition error:", err.error);
    voiceStatus.innerText = "Didn't catch that!";
    tryAgainBtn.style.display = "block";

    // 🔴 turn red
    micBtnModal.classList.add("error");
    waveform.classList.add("error");
  };

  // End
  recognition.onend = () => {
    if (!searchInput.value) {
      voiceStatus.innerText = "No voice detected";
      tryAgainBtn.style.display = "block";

      // 🔴 turn red
      micBtnModal.classList.add("error");
      waveform.classList.add("error");
    } else {
      voiceModal.classList.remove("active");
    }
  };

  // Try Again button
  if (tryAgainBtn) {
    tryAgainBtn.addEventListener("click", () => {
      tryAgainBtn.style.display = "none";
      voiceStatus.innerText = "Listening...";

      // back to blue
      micBtnModal.classList.remove("error");
      waveform.classList.remove("error");

      recognition.start();
    });
  }
});
