import type { Person, Team } from "../../../../packages/shared/src/domain.js";

export function findPerson(people: Person[], personId: string | null | undefined) {
  if (!personId) {
    return null;
  }

  return people.find((item) => item.id === personId) ?? null;
}

export function personDisplayLabel(people: Person[], personId: string | null | undefined) {
  if (!personId) {
    return "No assignee yet";
  }

  const person = findPerson(people, personId);

  return person ? person.name : personId;
}

export function personAudienceLabel(people: Person[], personId: string | null | undefined) {
  if (!personId) {
    return "Unassigned";
  }

  const person = findPerson(people, personId);

  if (!person) {
    return personId;
  }

  return person.email.length > 0 ? `${person.name} <${person.email}>` : person.name;
}

export function personTeamSummary(person: Person, teams: Team[]) {
  const names = person.teamIds
    .map((teamId) => teams.find((team) => team.id === teamId)?.name ?? null)
    .filter((value): value is string => value !== null);

  return names.length > 0 ? names.join(", ") : "No team links";
}
