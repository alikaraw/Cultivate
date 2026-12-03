import defaultTheme from './default.json';

export const boardThemes = {
  default: defaultTheme,
};

export type BoardThemeId = keyof typeof boardThemes;
export type ItemSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export type ItemSlot = {
  width?: ItemSize;
  height?: ItemSize;
  files: string[];
};

export function themeSrc(themeId: BoardThemeId, filename: string) {
  return `${import.meta.env.BASE_URL}assets/images/boardThemes/${themeId}/${filename}`;
}

export function pickOne(files: string[]) {
  return files[Math.floor(Math.random() * files.length)];
}

export function resolveSlot(themeId: BoardThemeId, slot: ItemSlot) {
  return {
    src: themeSrc(themeId, pickOne(slot.files)),
    width: (slot.width ?? 'md') as ItemSize,
    height: (slot.height ?? 'md') as ItemSize,
  };
}
