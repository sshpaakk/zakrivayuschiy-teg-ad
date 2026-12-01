/* этот скрипт использует такие имена классов:
✦ like-icon — для svg-иконки анимированного сердца
✦ card__like-button — для кнопки Like рядом с иконкой
✦ card__icon-button — для кнопки, оборачивающей иконку
✦ is-liked — для обозначения состояния лайкнутой иконки в виде сердца
✦ button__text — для обозначения текстового элемента внутри кнопки
Если эти классы поменять в HTML, скрипт перестанет работать. Будьте аккуратны.
*/

const likeHeartArray = document.querySelectorAll('.like-icon');
const likeButtonArray = document.querySelectorAll('.card__like-button');
const iconButtonArray = document.querySelectorAll('.card__icon-button');
const labelTimers = new WeakMap();

iconButtonArray.forEach((iconButton, index) => {
  iconButton.onclick = () =>
    toggleIsLiked(likeHeartArray[index], likeButtonArray[index], iconButton);
});

likeButtonArray.forEach((button, index) => {
  button.onclick = () =>
    toggleIsLiked(likeHeartArray[index], button, iconButtonArray[index]);
});

function toggleIsLiked(heart, button, iconButton) {
  const liked = heart.classList.toggle('is-liked');
  iconButton.setAttribute('aria-pressed', String(liked));
  const label = button.querySelector('.button__text');
  clearTimeout(labelTimers.get(button));
  labelTimers.set(button, setTimeout(() => {
    label.textContent = liked ? 'Unlike' : 'Like';
  }, 500));
}
