import { Ship } from "./ship";
const ship = new Ship(3);
it("works", () => {
  expect(Ship.hit).toBe(1);
});
