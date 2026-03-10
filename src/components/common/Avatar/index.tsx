import React from 'react';

interface AvatarProps {
  firstName: string;
  lastName: string;
  size?: number;
  // backgroundColor?: string;
  textColor?: string;
}

const Avatar: React.FC<AvatarProps> = ({
  firstName,
  lastName,
  size = 40,
  // backgroundColor = '#3498db',
  textColor = '#ffffff',
}) => {
  const initials =
    `${firstName[0]}${lastName ? lastName[0] : ''}`.toUpperCase();

  const getRandomDarkColor = () => {
    const hue = Math.floor(Math.random() * 360);
    const saturation = Math.floor(Math.random() * 30) + 70; // 70-100%
    const lightness = Math.floor(Math.random() * 20) + 10; // 10-30%
    return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
  };

  const backgroundColor = React.useMemo(() => getRandomDarkColor(), []);

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        backgroundColor,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: size / 2,
        color: textColor,
        fontWeight: 'bold',
      }}
    >
      {initials}
    </div>
  );
};

export default Avatar;
