const tabs = document.querySelectorAll('.tab_content_block');
const items = document.querySelectorAll('.tab_content_item');
const itemsParent = document.querySelector('.tab_content_items');

let currentIndex = 0;
let intervalID = null;

const hideTabs = () => {
  tabs.forEach((item) => {
    item.classList.remove('tab_content_block_active');
  });
  items.forEach((item) => {
    item.classList.remove('tab_content_item_active');
  });
};

const showTabs = (index) => {
  tabs[index].classList.add('tab_content_block_active');
  items[index].classList.add('tab_content_item_active');
};

const autoSlide = () => {
  clearInterval(intervalID);
  intervalID = setInterval(() => {
    currentIndex++;
    if (currentIndex == tabs.length) {
      currentIndex = 0;
    }
    hideTabs();
    showTabs(currentIndex);
  }, 3000);
};
itemsParent.addEventListener('click', (event) => {
  if (event.target.classList.contains('tab_content_item')) {
    items.forEach((item, index) => {
      if (event.target == item) {
        currentIndex = index;
        hideTabs();
        showTabs(index);
        autoSlide();
      }
    });
  }
});

const card = document.querySelector('.card');
const btnPrev = document.querySelector('#btn-prev');
const btnNext = document.querySelector('#btn-next');

let cardId = 1;

const showCard = async (id) => {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`);

    const todo = await response.json();

    card.innerHTML = `
      <p>${todo.id}</p>
      <p>Выполнено: ${todo.completed}</p>
      <span>${todo.title}</span>
    `;

    console.log(id, todo);
  } catch (error) {
    console.warn(error.message);
  }
};

btnNext.addEventListener('click', () => {
  if (cardId === 200) {
    cardId = 1;
  } else {
    cardId++;
  }
  showCard(cardId);
});

btnPrev.addEventListener('click', () => {
  if (cardId === 1) {
    cardId = 200;
  } else {
    cardId--;
  }
  showCard(cardId);
});

hideTabs();
showTabs(0);
autoSlide();
showCard(cardId);
