

const KittyIcon = ({
  size = 24,
  color = "currentColor",
  strokeWidth = 1.5,
  ...props
}) => {
  return (
    <svg
  width={size}
  height={size}
  viewBox="0 0 24 24"
  style={{ stroke: color, color: color }} // 👈 force BOTH
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
  {...props}
>
      <line
        x1="8.5"
        y1="4.5"
        x2="8.5"
        y2="5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="11.5"
        y1="4.5"
        x2="11.5"
        y2="5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points="7.5,23.5 7.5,8 5.5,5.5 5.5,0.5 9,2.5 11.5,2.5 14.5,0.5 14.5,5.5 12.5,8 20.5,14 22.5,20 20.5,23.5 5,23.5 2.5,21 5,16.5 1.5,13"
        stroke={color}
        strokeWidth={strokeWidth}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="12.5"
        y1="23.5"
        x2="12.5"
        y2="13.5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="9.5"
        y1="23.5"
        x2="9.5"
        y2="13.5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points="17.5,17.5 15,17.5 12.5,21.5"
        stroke={color}
        strokeWidth={strokeWidth}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points="9.5,7 10,6.5 10.5,7"
        stroke={color}
        strokeWidth={strokeWidth}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default KittyIcon;