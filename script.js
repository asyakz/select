const dropdowns = document.querySelectorAll('.select-dropdown');

const select = document.querySelector('.custom-select');
const button = select.querySelector('.select-button');
const arrow = select.querySelector('.icon-arrow');
const dropdown = select.querySelector('.select-dropdown');

const title = document.querySelector('.title-text');

const selectAlert = document.querySelector('.select-alert');
const buttonSelectAlert = selectAlert.querySelector('.select-button');
const arrowSelectAlert = selectAlert.querySelector('.icon-arrow');
const dropdownSelectAlert = selectAlert.querySelector('.select-dropdown');

const commonOptions = [
  { value: '1', text: 'Параметр 1', iconId: 'flag-1' },
  { value: '2', text: 'Параметр 2', iconId: 'flag-2' },
  { value: '3', text: 'Параметр 3', iconId: 'flag-3' },
  { value: '4', text: 'Параметр 4', iconId: 'flag-4' },
  { value: '5', text: 'Параметр 5', iconId: 'flag-5' }
];

function generateSelectDropdown(options, spritePath = './sprite.svg') {
  return `
      ${options.map(opt => `
        <li data-value="${opt.value}">
          <svg class="icon" width="24" height="24">
            <use href="${spritePath}#${opt.iconId}"></use>
          </svg>
          ${opt.text}
        </li>
      `).join('')}
  `;
} 

const dropdownMenu = generateSelectDropdown(commonOptions);

dropdowns.forEach(e => {
  e.innerHTML = dropdownMenu;
})

const options = dropdown.querySelectorAll('li');
const optionsSelectAlert = dropdownSelectAlert.querySelectorAll('li');

button.addEventListener('click', () => {
  dropdown.classList.toggle('hidden');
  arrow.classList.toggle('rotated');
  button.classList.toggle('active');
});

arrow.addEventListener('click', () => {
  dropdown.classList.toggle('hidden');
  arrow.classList.toggle('rotated');
  button.classList.toggle('active');
});

buttonSelectAlert.addEventListener('click', () => {
  dropdownSelectAlert.classList.toggle('hidden');
  arrowSelectAlert.classList.toggle('rotated');
  buttonSelectAlert.classList.toggle('active');
});

arrowSelectAlert.addEventListener('click', () => {
  dropdownSelectAlert.classList.toggle('hidden');
  arrowSelectAlert.classList.toggle('rotated');
  buttonSelectAlert.classList.toggle('active');
});

options.forEach(opt => {
  opt.addEventListener('click', () => {
    const iconForButton = opt.querySelector('.icon').cloneNode(true);
    const iconForTitle = opt.querySelector('.icon').cloneNode(true);
    const text = opt.childNodes[1]?.nodeValue?.trim() || opt.innerText;
    button.innerHTML = ''; 
    button.appendChild(iconForButton);
    button.appendChild(document.createTextNode(' ' + text));
    button.classList.add('button-active-text');
    dropdown.classList.add('hidden');
    arrow.classList.toggle('rotated');
    button.classList.remove('active');
    title.innerHTML = '';     
    title.appendChild(iconForTitle);
    title.appendChild(document.createTextNode(' ' + text));
  });
});

optionsSelectAlert.forEach(opt => {
  opt.addEventListener('click', () => {
    const text = opt.childNodes[1]?.nodeValue?.trim() || opt.innerText;
    buttonSelectAlert.innerHTML = ''; 
    buttonSelectAlert.appendChild(document.createTextNode(' ' + text));
    buttonSelectAlert.classList.add('button-active-text');
    dropdownSelectAlert.classList.add('hidden');
    arrowSelectAlert.classList.toggle('rotated');
    buttonSelectAlert.classList.remove('active');
    alert(text);
  });
});

document.addEventListener('click', (e) => {
  if (!select.contains(e.target)) {
    dropdown.classList.add('hidden');
    arrow.classList.remove('rotated');
    button.classList.remove('active');
  }

  if (!selectAlert.contains(e.target)) {
    dropdownSelectAlert.classList.add('hidden');
    arrowSelectAlert.classList.remove('rotated');
    buttonSelectAlert.classList.remove('active');
  }
});