const avatars = import.meta.glob('./AVATAR/*.jpg', { eager: true, import: 'default' });

// avatarSrc('001') -> URL of AVATAR/image_part_001.jpg
export const avatarSrc = (suffix) => avatars[`./AVATAR/image_part_${suffix}.jpg`];
