/**
 * Navigation domain entities.
 *
 * Responsibility:
 * - Model the card-integrated navigation tabs and site-wide navigation items.
 */

export interface NavigationItem {
  readonly id: string;
  readonly label: string;
  readonly href: string;
}
