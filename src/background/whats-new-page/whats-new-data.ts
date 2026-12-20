import { IVersionUpdates } from './whats-new-page-script';

export const versionUpdates: IVersionUpdates[] = [
  {
    version: 'v1.4.0',
    date: getDate('2025-01-21'),
    updates: [
      {
        title: 'Easier access to the options page',
        description:
          'Click the extension icon in the toolbar to open a popup with a button that takes you directly to the options page.',
        type: 'new',
      },
      {
        title: 'Fixed video playback interruption during comment editing',
        description:
          'Resolved an issue where pressing arrow keys while typing comments would interrupt video playback.',
        type: 'fixed',
      },
    ],
  },
  {
    version: 'v1.4.2',
    date: getDate('2025-06-25'),
    updates: [
      {
        title: 'Up to four buttons',
        description:
          'Added support for up to four customizable buttons on the player, each with its own time setting.',
        type: 'new',
      },
      {
        title: 'Extended rewind/forward range',
        description:
          'Expanded the rewind and forward button range from 1 to 7200 seconds.\nThe input now shows the equivalent time in minutes for clarity.',
        type: 'improved',
      },
      {
        title: 'Updated UI Styling',
        description: `Updated the appearance of player buttons to better align with YouTube's design.\nRefreshed the styles across the extension's pages.`,
        type: 'improved',
      },
    ],
  },
  {
    version: 'v1.4.3',
    date: getDate('2025-10-19'),
    updates: [
      {
        title: 'New YouTube UI',
        description:
          "Added support for YouTube's redesigned player while preserving compatibility with the previous UI.",
        type: 'new',
      },
    ],
  },
  {
    version: 'v1.4.4',
    date: getDate('2026-02-20'),
    updates: [
      {
        title: 'Improved button appearance in new YouTube UI',
        description:
          "Refined button sizing and styling to match YouTube's latest player design.\nButtons now automatically adapt to the video player changes, ensuring they always stay aligned.",
        type: 'fixed',
      },
      {
        title: 'Buttons now appear more reliably',
        description:
          'Improved detection of the YouTube player so buttons appear even on slower loads and after in-page navigation.\nReduced cases where buttons failed to show when switching videos or playlists.',
        type: 'fixed',
      },
      {
        title: 'Clearer options page labels',
        description:
          'Updated option labels and descriptions for better clarity.\nImproved wording for secondary buttons, keyboard shortcuts, and media key settings.',
        type: 'improved',
      },
      {
        title: "What's New link in popup",
        description:
          "Added a link in the popup to open the What's New page on demand.\nRelease notes are now available anytime from the extension.",
        type: 'new',
      },
    ],
  },
  {
    version: 'v1.4.5',
    date: getDate('2026-12-20'),
    updates: [
      {
        title: 'Fixed disappearing rewind and forward buttons',
        description:
          'Fixed an issue caused by a recent YouTube player update where the buttons would temporarily disappear after skipping 5 seconds.\nYou can now click the buttons repeatedly without waiting for them to reappear, while keeping YouTube’s native seek indicator.',
        type: 'fixed',
      },
    ],
  },
];

export function getDate(dateStr: string) {
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat('en-IL', {
    month: 'long',
    day: '2-digit',
    year: 'numeric',
  }).format(date);
}
