/** Opens the photo board from the photo button in the nav. */
export function openBoard() {
  const board = document.getElementById("board");
  board.showModal();
  // Focusing the sticky close button scrolls the title out of view.
  board.scrollTop = 0;
}
