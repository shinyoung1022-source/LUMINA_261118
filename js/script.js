
const dialog = document.getElementById("bookingDialog");
const form = document.getElementById("bookingForm");
const date = document.getElementById("visitDate");
const type = document.getElementById("ticketType");
const count = document.getElementById("ticketCount");
const total = document.getElementById("totalPrice");
const result = document.getElementById("bookingResult");

function updateTotal() {
  const n = Number(count.value);
  total.textContent = "합계 " +
    (Number(type.value) * (Number.isFinite(n) ? n : 0))
      .toLocaleString("ko-KR") + "원";
}

type.addEventListener("change", updateTotal);
count.addEventListener("input", updateTotal);

document.getElementById("bookingOpen").addEventListener("click", () => {
  result.textContent = "";
  dialog.showModal();
});

document.getElementById("bookingClose").addEventListener("click", () => {
  dialog.close();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (new Date(date.value + "T12:00:00").getDay() === 1) {
    result.textContent = "월요일은 휴관일입니다. 공휴일 여부를 확인해 주세요.";
    return;
  }

  result.textContent =
    "선택 날짜: " + date.value + " / " +
    type.options[type.selectedIndex].text + " / " +
    count.value + "명 / " + total.textContent +
    " · 프로젝트용 예매 안내이며 실제 예약 및 결제는 진행되지 않습니다.";
});
const heroVideos = document.querySelectorAll(".hero-video");

if (heroVideos.length === 2) {
  let active = 0;
  let switching = false;

  setInterval(() => {
    const current = heroVideos[active];
    const next = heroVideos[1 - active];

    if (
      !switching &&
      !current.paused &&
      Number.isFinite(current.duration) &&
      current.duration - current.currentTime <= 1
    ) {
      switching = true;
      next.currentTime = 0;

      next.play().then(() => {
        next.classList.add("active");
        current.classList.remove("active");

        setTimeout(() => {
          current.pause();
          current.currentTime = 0;
          active = 1 - active;
          switching = false;
        }, 1000);
      }).catch(() => {
        switching = false;
      });
    }
  }, 100);
}
const orb = document.querySelector(".hero-orb");

if (orb) {
  const orbNext = orb.cloneNode(true);
  orb.after(orbNext);

  let current = orb;
  let next = orbNext;
  let switching = false;

  current.style.opacity = "1";
  next.style.opacity = "0";
  next.removeAttribute("autoplay");

  setInterval(() => {
    if (switching || !Number.isFinite(current.duration)) return;
    if (current.duration - current.currentTime > 1) return;

    switching = true;
    next.currentTime = 0;

    next.play().then(() => {
      next.style.opacity = "1";
      current.style.opacity = "0";

      setTimeout(() => {
        current.pause();
        current.currentTime = 0;

        [current, next] = [next, current];
        switching = false;
      }, 1000);
    }).catch(() => {
      switching = false;
    });
  }, 100);
}
// EXPERIENCE 이미지 확대 보기
const lightbox = document.createElement("dialog");
lightbox.id = "image-lightbox";

lightbox.innerHTML = `
  <button type="button" class="lightbox-close"
          aria-label="이미지 닫기">×</button>
  <img alt="">
`;

document.body.appendChild(lightbox);

const lightboxImage = lightbox.querySelector("img");
const closeButton = lightbox.querySelector(".lightbox-close");

document.querySelectorAll("#experience .zone-image").forEach((image) => {
  image.tabIndex = 0;
  image.setAttribute("role", "button");
  image.setAttribute("aria-label", `${image.alt} 크게 보기`);

  function openImage() {
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    lightbox.showModal();
  }

  image.addEventListener("click", openImage);

  image.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openImage();
    }
  });
});

closeButton.addEventListener("click", () => lightbox.close());

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    lightbox.close();
  }
});