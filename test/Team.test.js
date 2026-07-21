import Team from '../src/js/Team';
import Character from '../src/js/Character';


test('add character', () => {
  const team = new Team();

  const hero = new Character('Mage');

  team.add(hero);

  expect(team.toArray()).toEqual([hero]);
});


test('add duplicate character throws error', () => {
  const team = new Team();

  const hero = new Character('Mage');

  team.add(hero);

  expect(() => {
    team.add(hero);
  }).toThrow();
});


test('addAll adds many characters', () => {
  const team = new Team();

  const hero1 = new Character('Mage');
  const hero2 = new Character('Warrior');

  team.addAll(hero1, hero2);

  expect(team.toArray()).toEqual([
    hero1,
    hero2,
  ]);
});


test('addAll does not duplicate', () => {
  const team = new Team();

  const hero = new Character('Mage');

  team.addAll(hero, hero);

  expect(team.toArray()).toEqual([
    hero,
  ]);
});


test('toArray converts Set to array', () => {
  const team = new Team();

  const hero = new Character('Mage');

  team.add(hero);

  expect(Array.isArray(team.toArray()))
    .toBe(true);
});