
const senderInput = document.getElementById("sender-name");
const senderDisplay = document.querySelector(".sender-name");
const sendButton = document.getElementById("send-card");
const shareButton = document.getElementById("share-card");
const copyButton = document.getElementById("copy-link");
const becomeSenderButton = document.getElementById("become-sender");
const senderControls = document.getElementById("sender-controls");
const shareInvitation = document.getElementById("share-invitation");
const confirmationMessage = document.getElementById("confirmation-message");
const confettiContainer = document.getElementById("confetti-container");

const params = new URLSearchParams(window.location.search);
const sharedName = params.get("from");

if (sharedName && sharedName.trim() !== "") {
  document.body.classList.add("recipient-view");

  senderDisplay.textContent = sharedName.trim();

  senderControls.style.setProperty("display", "none", "important");
  shareInvitation.style.setProperty("display", "block", "important");

  showConfetti();
}

senderInput.addEventListener("input", function () {
  senderDisplay.textContent = senderInput.value.trim() || "Your Name";
});

becomeSenderButton.addEventListener("click", function () {
  senderControls.style.setProperty("display", "block", "important");
  shareInvitation.style.setProperty("display", "none", "important");

  senderControls.classList.add("show");
  shareInvitation.classList.add("hide");

  senderInput.value = "";
  senderDisplay.textContent = "Your Name";
  confirmationMessage.textContent = "";
});

function getCardLink() {
  const senderName = senderInput.value.trim();

  if (senderName === "") {
    confirmationMessage.textContent = "Please enter your name first.";
    return null;
  }

  const cardLink = new URL(window.location.href);
  cardLink.searchParams.set("from", senderName);

  return cardLink.href;
}

function showConfetti() {
  const colors = ["#b22222", "#228b22", "#d4af37", "#ff69b4", "#4169e1"];

  for (let i = 0; i < 100; i++) {
    const piece = document.createElement("span");

    piece.classList.add("confetti-piece");
    piece.style.left = Math.random() * 100 + "%";
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = 3 + Math.random() * 3 + "s";
    piece.style.animationDelay = Math.random() * 1.5 + "s";

    confettiContainer.appendChild(piece);

    piece.addEventListener("animationend", function () {
      piece.remove();
    });
  }
}

async function shareCard(message) {
  const link = getCardLink();

  if (!link) return;

  if (!navigator.share) {
    confirmationMessage.textContent =
      "Sharing is not supported by this browser. Please use Copy Link.";
    return;
  }

  try {
    await navigator.share({
      title: "Merry Christmas!",
      text: message,
      url: link
    });

    confirmationMessage.textContent =
      "Your Christmas greeting has been shared!";

    showConfetti();

  } catch (error) {
    if (error.name !== "AbortError") {
      confirmationMessage.textContent =
        "Unable to share your card. Please try again.";
    }
  }
}

sendButton.addEventListener("click", function () {
  shareCard("Sending you warm Christmas wishes!");
});

shareButton.addEventListener("click", function () {
  shareCard("Share this beautiful Christmas greeting with your loved ones!");
});

copyButton.addEventListener("click", async function () {
  const link = getCardLink();

  if (!link) return;

  try {
    await navigator.clipboard.writeText(link);

    confirmationMessage.textContent =
      "Your Christmas card link has been copied!";

    showConfetti();

  } catch (error) {
    confirmationMessage.textContent =
      "Unable to copy the link. Please try again.";
  }
});
