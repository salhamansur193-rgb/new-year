const scenes = ["introScene", "travelScene", "gardenScene", "letterScene"];
const byId = (id) => document.getElementById(id);

const recordButton = byId("recordButton");
const startButton = byId("startButton");
const record = document.querySelector(".record");
const journeyAudio = byId("journeyAudio");
const pixelBoy = byId("pixelBoy");
const pixelCar = byId("pixelCar");
const travelProgress = byId("travelProgress");
const travelMessage = byId("travelMessage");
const treasureButton = byId("treasureButton");
const chestHint = byId("chestHint");
const envelopeStage = byId("envelopeStage");
const envelopeButton = byId("envelopeButton");
const letterPaper = byId("letterPaper");
const arabicLetter = byId("arabicLetter");
const arabicSignature = byId("arabicSignature");
const restartButton = byId("restartButton");

let journeyStarted = false;
let chestOpened = false;
let letterOpened = false;

function showScene(id) {
  scenes.forEach(sceneId => byId(sceneId).classList.toggle("active", sceneId === id));
}

function startJourney() {
  if (journeyStarted) return;
  journeyStarted = true;
  record.classList.add("spinning");

  if (journeyAudio) {
    journeyAudio.volume = 0.85;
    journeyAudio.play().then(() => {
      byId("introScene").classList.add("music-playing");
    }).catch(() => {
      const note = document.querySelector(".tiny-note");
      if (note) note.textContent = "TAP THE RECORD AGAIN TO PLAY MUSIC";
    });
  }

  showScene("travelScene");
  pixelBoy.classList.add("walking");
  travelMessage.textContent = "Getting into the car...";
  travelBubble.innerHTML = "LET'S GO...<br>TAKE A DRIVE! ♥";

  setTimeout(() => {
    pixelBoy.classList.remove("walking");
    pixelBoy.style.opacity = "0";
    travelMessage.textContent = "Seatbelt on. Let's go!";
    pixelCar.classList.add("driving");
    byId("travelScene").classList.add("road-moving", "drive-stage-1");
    // Keep the car large and fixed in the foreground. The road and scenery move beneath it.
    travelProgress.style.width = "15%";
  }, 1700);

  const stages = [
    { at: 7000, cls: "drive-stage-2", place: "THE CITY BY NIGHT", line: "Passing the city lights...", bubble: "LOOK AT THOSE LIGHTS!", progress: "30%" },
    { at: 13500, cls: "drive-stage-3", place: "THE OLD BRIDGE", line: "Crossing the old bridge...", bubble: "THE VIEW IS BEAUTIFUL!", progress: "50%" },
    { at: 20000, cls: "drive-stage-4", place: "THE FOREST ROAD", line: "A peaceful road through the trees...", bubble: "WE'RE GETTING CLOSER!", progress: "70%" },
    { at: 26500, cls: "drive-stage-5", place: "THE HILLTOP ROAD", line: "Almost there...", bubble: "JUST A LITTLE FARTHER!", progress: "88%" }
  ];
  stages.forEach(stage => setTimeout(() => {
    const scene = byId("travelScene");
    scene.classList.remove("drive-stage-1", "drive-stage-2", "drive-stage-3", "drive-stage-4", "drive-stage-5");
    scene.classList.add(stage.cls);
    byId("locationTag").textContent = stage.place;
    travelMessage.textContent = stage.line;
    travelBubble.textContent = stage.bubble;
    travelProgress.style.width = stage.progress;
  }, stage.at));

  setTimeout(() => {
    travelMessage.textContent = "We made it to the garden!";
    travelBubble.innerHTML = "HERE WE ARE!<br>THE SECRET GARDEN. ♥";
    travelProgress.style.width = "100%";
  }, 32500);

  setTimeout(() => {
    showScene("gardenScene");
    byId("gardenBubble").innerHTML = "WE MADE IT!<br>LET'S EXPLORE. ♥";
  }, 33800);
}

recordButton.addEventListener("click", startJourney);
recordButton.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") startJourney();
});
startButton.addEventListener("click", startJourney);

const gardenCharacter = byId("gardenCharacter");
const gardenBubble = byId("gardenBubble");
let characterX = 13;
let characterY = 18;
let characterMoving = false;
function moveCharacter(direction) {
  if (chestOpened) return;
  const step = 5;
  if (direction === "left") characterX = Math.max(3, characterX - step);
  if (direction === "right") characterX = Math.min(78, characterX + step);
  if (direction === "up") characterY = Math.min(31, characterY + 3);
  if (direction === "down") characterY = Math.max(8, characterY - 3);
  gardenCharacter.style.left = characterX + "%";
  gardenCharacter.style.bottom = characterY + "%";
  gardenCharacter.classList.add("walking");
  clearTimeout(characterMoving);
  characterMoving = setTimeout(() => gardenCharacter.classList.remove("walking"), 280);
  if (characterX > 52) {
    gardenBubble.innerHTML = "I FOUND A TREASURE!<br>LET'S OPEN IT! ♥";
    chestHint.innerHTML = "YOU FOUND IT!<br><b>CLICK THE BOX</b>";
  } else {
    gardenBubble.textContent = "LET'S SEE WHAT'S OVER THERE...";
  }
}
document.querySelectorAll("[data-move]").forEach(button => {
  button.addEventListener("click", () => moveCharacter(button.dataset.move));
});
document.addEventListener("keydown", event => {
  if (!byId("gardenScene").classList.contains("active")) return;
  const keys = { ArrowLeft: "left", a: "left", ArrowRight: "right", d: "right", ArrowUp: "up", w: "up", ArrowDown: "down", s: "down" };
  if (keys[event.key]) { event.preventDefault(); moveCharacter(keys[event.key]); }
});
treasureButton.addEventListener("click", () => {
  if (chestOpened) return;
  if (characterX < 48) {
    gardenBubble.textContent = "COME A LITTLE CLOSER!";
    chestHint.innerHTML = "WALK TOWARDS THE BOX<br><b>USE THE ARROW BUTTONS</b>";
    return;
  }
  chestOpened = true;
  gardenCharacter.classList.remove("walking");
  gardenBubble.innerHTML = "I FOUND A TREASURE!<br>WHAT COULD BE INSIDE? ♥";
  treasureButton.classList.add("open");
  chestHint.innerHTML = "A LITTLE TREASURE FOR YOU!<br><b>OPENING... ♥</b>";
  setTimeout(() => {
    showScene("letterScene");
    createPetals(38);
  }, 1600);
});

function createPetals(amount) {
  const layer = byId("petalLayer");
  layer.innerHTML = "";
  for (let i = 0; i < amount; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.textContent = ["✿", "❀", "♥"][i % 3];
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${5 + Math.random() * 7}s`;
    petal.style.animationDelay = `${Math.random() * 5}s`;
    petal.style.setProperty("--drift", `${Math.random() * 160 - 80}px`);
    layer.appendChild(petal);
  }
}

function typeText(element, message, speed, done) {
  let index = 0;
  const timer = setInterval(() => {
    element.textContent += message.charAt(index);
    index++;
    if (index >= message.length) {
      clearInterval(timer);
      if (done) done();
    }
  }, speed);
}

envelopeButton.addEventListener("click", () => {
  if (letterOpened) return;
  letterOpened = true;
  envelopeStage.classList.add("open");
  byId("letterHeading").style.opacity = "0";
  createPetals(85);

  setTimeout(() => {
    letterPaper.classList.add("show");
    // Replace this sample Arabic letter with the final personal message.
    const message = "مع اخر يوم فالسنه حبيت نكون من الناس الي يخلو ليك ذكرى حلوه تبدا بيها العام الجديد\n\nمشعارفه شن نقول لكن  نبيك نعرف انك من الاشخاص اللي وجودهم يعنيلي واللي نتمنى نشوفهم ديما بخير ومرتاحين حتى لو مرات مانعرفش نعبر عالشيء هذا نتمنى السنه الجديده تكون احن عليك من كل اللي فات وتجيبلك معاها كل الحاجات اللي تمنيتها و استنيتها ربي يفتحلك ابواب الخير ويجبر بخاطرك على كل حاجه ماحكيتش عليها ويعوضك عن كل لحظه صعبه عديت بيها\n\nنتمنى نشوفك تحقق كل الي تبيه وتوصل لكل مكان تبيه وتكون فحور بنفسك وبكل خطوه خديتها وما تنساش تهتم بنفسك لانك تستاهل تكون سعيد و مرتاح\n\nومهما كانت الايام و الظروف  نتمنى تكون ديما بخير و تقعد بينا الذكريات الحلوه و الضحكات والتفاصيل الصغيرة الي مرات مش مهمه ليك لكن بالنسبه ليا مهمه\n\nشكرا لانك كنت جزء من ايامي  ونتمنى ما تكونش السنه الجديده مجرد تغيير رقم في التاريخ وتكون بداية لحاجات احسن و اسعد ليك";
    typeText(arabicLetter, message, 30, () => {
      setTimeout(() => {
        typeText(englishSignature, "Happy New Year You Deserve All The Beautiful Things Life Has To Offer ♡", 75, () => {
          restartButton.classList.add("show");
        });
      }, 500);
    });
  }, 900);
});

restartButton.addEventListener("click", () => {
  if (journeyAudio) journeyAudio.pause();
  window.location.reload();
});
