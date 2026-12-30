const gmailInput = document.querySelector('#gmail_input');
const gmailButton = document.querySelector('#gmail_button');
const gmailResult = document.querySelector('#gmail_result');

const gmailRegex = /^[a-zA-z0-9._%+-]+@gmail\.com$/;

gmailButton.addEventListener('click', () => {
  if (gmailRegex.test(gmailInput.value.trim())) {
    gmailResult.textContent = 'OK';
    gmailResult.style.color = 'green';
  } else {
    gmailResult.textContent = 'NOT OK';
    gmailResult.style.color = 'red';
  }
});

const childBlock = document.querySelector('.child_block');
const parentBlock = document.querySelector('.parent_block');

const maxRight = parentBlock.clientWidth - childBlock.offsetWidth;
const maxDown = parentBlock.clientHeight - childBlock.offsetHeight;
console.log(maxRight, maxDown);

const speed = 3;
let blockPosRight = 0;
let blockPosBottom = 0;
let direction = 'right';

const moveBlock = () => {
  if (direction === 'right') {
    blockPosRight += speed;
    if (blockPosRight >= maxRight) {
      blockPosRight = maxRight;
      direction = 'down';
    }
  } else if (direction === 'down') {
    blockPosBottom += speed;
    if (blockPosBottom >= maxDown) {
      blockPosBottom = maxDown;
      direction = 'left';
    }
  } else if (direction === 'left') {
    blockPosRight -= speed;
    if (blockPosRight <= 0) {
      blockPosRight = 0;
      direction = 'up';
    }
  } else if (direction === 'up') {
    blockPosBottom -= speed;
    if (blockPosBottom <= 0) {
      blockPosBottom = 0;
      direction = 'right';
    }
  }

  childBlock.style.left = `${blockPosRight}px`;
  childBlock.style.top = `${blockPosBottom}px`;
  requestAnimationFrame(moveBlock);
};

moveBlock();

const seconds = document.querySelector('#seconds');
const startBtn = document.querySelector('#start');
const stopBtn = document.querySelector('#stop');
const resetBtn = document.querySelector('#reset');

let count = 0;
let intervalID = null;

const start = () => {
  if (!intervalID) {
    intervalID = setInterval(() => {
      count++;
      seconds.textContent = count;
    }, 1000);
  }
};

const stop = () => {
  clearInterval(intervalID);
  intervalID = null;
};

const reset = () => {
  stop();
  count = 0;
  seconds.textContent = count;
};

startBtn.addEventListener('click', start);
stopBtn.addEventListener('click', stop);
resetBtn.addEventListener('click', reset);

// Урок 3: Promise, async/await

function delay(value, ms, shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      shouldFail ? reject(new Error(`Ошибка при обработке: ${value}`)) : resolve(value);
    }, ms);
  });
}

// Задача 1

delay(1, 500)
  .then((num) => {
    console.log(num);
    return delay(num + 1, 500, true);
  })
  .then((num) => {
    console.log(num);
    return delay(num + 1, 500);
  })
  .then((num) => {
    console.log(num);
  })
  .catch((error) => {
    console.warn(error);
  })
  .finally(() => {
    console.log('Конец кода');
  });

// Задача 2

async function runNum() {
  try {
    const one = await delay(1, 500);
    console.log(one);
    const two = await delay(one + 1, 500, true);
    console.log(two);
    const three = await delay(two + 1, 500);
    console.log(three);
  } catch (error) {
    console.warn(error);
  } finally {
    console.log('Конец кода');
  }
}

runNum();

async function randomArray() {
  const array = [10, 20, 30, 40];
  const results = [];
  for (const value of array) {
    try {
      const result = await delay(value, 500, Math.random() > 0.7);
      results.push({ value: result, error: null });
    } catch (error) {
      results.push({ value: null, error: error.message });
    }
  }
  console.log(results);
}

randomArray();

// Задача 3

async function testDelayAll() {
  try {
    const results = await Promise.all([
      delay('Очень', 500),
      delay('трудно', 800),
      delay('легко ваще', 500, true),
      delay('учиться', 1500),
    ]);
    console.log(results);
  } catch (error) {
    console.warn(error);
  }
}

async function testDelaySettled() {
  try {
    const results = await Promise.allSettled([
      delay('Очень', 500),
      delay('трудно', 800),
      delay('легко ваще', 500, true),
      delay('учиться', 1500),
    ]);
    const succeeded = results.filter((item) => item.status === 'fulfilled');
    const failed = results.filter((item) => item.status === 'rejected');
    console.log('Успешно: ', succeeded);
    console.log('Ошибка: ', failed);
  } catch (error) {
    console.warn(error);
  }
}

async function testRace() {
  try {
    const result = await Promise.race([delay('полезный', 2000), delay('таймаут', 500, true)]);
    console.log(result);
  } catch (error) {
    console.warn(error);
  }
}

const charactersList = document.querySelector('.characters-list');

const showBio = async () => {
  try {
    const response = await fetch('../data/bio.json');
    const bio = await response.json();

    console.log(bio);
  } catch (error) {
    console.warn(error.message);
  }
};

const showCharacters = async () => {
  try {
    const response = await fetch('../data/characters.json');
    const characters = await response.json();

    characters.forEach((character) => {
      const card = document.createElement('div');
      card.classList.add('character-card');

      card.innerHTML = `
        <div class="character-photo">
          <img src="${character.person_photo}" alt="${character.name}">
        </div>
        <h4>${character.name}</h4>
        <p>Возраст: ${character.age}</p>
        `;
      charactersList.append(card);
    });
  } catch (error) {
    console.warn(error.message);
  }
};

testDelayAll();
testDelaySettled();
testRace();
showBio();
showCharacters();
