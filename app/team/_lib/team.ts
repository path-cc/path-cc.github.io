import type { Staff } from '@chtc/web-components/content';
import { getStaff } from '@/utils/staff';

/**
 * A PATh team member. The staff-list carries fields the library type does not
 * declare: `is_facilitator`.
 */
export type TeamMember = Staff & { is_facilitator?: number };

/**
 * Everyone the staff-list puts on the PATh team, current and past, with each
 * person's `path:` block applied over their shared fields.
 */
export async function getTeam(): Promise<TeamMember[]> {
  return (await getStaff('path')).filter((member) =>
    member.organizations?.includes('path')
  ) as TeamMember[];
}

/** Plain code-point order on the name. */
export function byName(a: TeamMember, b: TeamMember): number {
  return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
}

/** Ascending `weight`, people without one last; ties keep their order. */
export function byWeight(a: TeamMember, b: TeamMember): number {
  return (a.weight ?? Infinity) - (b.weight ?? Infinity);
}

/** The research computing facilitators, by weight. */
export async function getFacilitators(): Promise<TeamMember[]> {
  return (await getTeam()).filter((member) => member.is_facilitator === 1).sort(byWeight);
}
