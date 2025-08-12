export class Ship {
  sunk = false;
  hits = 0;
  constructor(length) {
    this.length = length;
  }
  hit() {
    this.hits++;
    this.isSunk();
  }
  isSunk() {
    if (this.hits == this.length) {
      this.sunk = true;
    }
  }
}
const ship = new Ship(2);
ship.hit();
ship.hit();
console.log(ship);
