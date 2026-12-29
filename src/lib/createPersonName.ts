import type { Faker } from "@faker-js/faker";

export function createPersonName(faker: Faker): string {
  const sex = faker.person.sexType();
  return `${faker.person.firstName(sex)} ${faker.person.lastName(sex)}`;
}
