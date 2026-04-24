type SvgIconProps = {
  className?: string;
  color?: string;
  fill?: string;
  stroke?: string;
  width?: string;
  height?: string;
  style?: string;
  strokeWidth?: any;
};
export const DashboardIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M15 22.75H9C3.57 22.75 1.25 20.43 1.25 15V9C1.25 3.57 3.57 1.25 9 1.25H15C20.43 1.25 22.75 3.57 22.75 9V15C22.75 20.43 20.43 22.75 15 22.75ZM9 2.75C4.39 2.75 2.75 4.39 2.75 9V15C2.75 19.61 4.39 21.25 9 21.25H15C19.61 21.25 21.25 19.61 21.25 15V9C21.25 4.39 19.61 2.75 15 2.75H9Z"
        fill={fill || "#0D172F"}
      />
      <path
        d="M12 22.75C11.59 22.75 11.25 22.41 11.25 22V2C11.25 1.59 11.59 1.25 12 1.25C12.41 1.25 12.75 1.59 12.75 2V22C12.75 22.41 12.41 22.75 12 22.75Z"
        fill={fill || "#0D172F"}
      />
      <path
        d="M2 9.25H12C12.1339 9.25 12.25 9.36614 12.25 9.5C12.25 9.63386 12.1339 9.75 12 9.75H2C1.86614 9.75 1.75 9.63386 1.75 9.5C1.75 9.36614 1.86614 9.25 2 9.25Z"
        fill={fill || "#0D172F"}
        stroke={stroke || "#0D172F"}
      />
      <path
        d="M22 15.25H12C11.59 15.25 11.25 14.91 11.25 14.5C11.25 14.09 11.59 13.75 12 13.75H22C22.41 13.75 22.75 14.09 22.75 14.5C22.75 14.91 22.41 15.25 22 15.25Z"
        fill={fill || "#0D172F"}
      />
    </svg>
  );
};
export const DashboardActiveIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M16.19 2H12.75V8V8.75V13.75H22V8.75V8V7.81C22 4.17 19.83 2 16.19 2Z"
        fill={fill || "white"}
      />
      <path
        d="M2 10.25V15.25V15.75V16.19C2 19.83 4.17 22 7.81 22H11.25V15.75V15.25V10.25H2Z"
        fill={fill || "white"}
      />
      <path
        d="M11.25 2V8.75H2V7.81C2 4.17 4.17 2 7.81 2H11.25Z"
        fill={fill || "white"}
      />
      <path
        d="M22 15.25V16.19C22 19.83 19.83 22 16.19 22H12.75V15.25H22Z"
        fill={fill || "white"}
      />
    </svg>
  );
};
export const DashboardGridIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clipPath="url(#clip0_4418_9941)">
        <path
          d="M17 10H19C21 10 22 9 22 7V5C22 3 21 2 19 2H17C15 2 14 3 14 5V7C14 9 15 10 17 10Z"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5 22H7C9 22 10 21 10 19V17C10 15 9 14 7 14H5C3 14 2 15 2 17V19C2 21 3 22 5 22Z"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6 10C8.20914 10 10 8.20914 10 6C10 3.79086 8.20914 2 6 2C3.79086 2 2 3.79086 2 6C2 8.20914 3.79086 10 6 10Z"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 22C20.2091 22 22 20.2091 22 18C22 15.7909 20.2091 14 18 14C15.7909 14 14 15.7909 14 18C14 20.2091 15.7909 22 18 22Z"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_9941">
          <rect width="24" height="24" fill="none" />
        </clipPath>
      </defs>
    </svg>
  );
};
export const DiagramsIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clipPath="url(#clip0_4418_10063)">
        <path
          d="M2 2V19C2 20.66 3.34 22 5 22H22"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5 17L9.59 11.64C10.35 10.76 11.7 10.7 12.52 11.53L13.47 12.48C14.29 13.3 15.64 13.25 16.4 12.37L21 7"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_10063">
          <rect width="24" height="24" fill="none" />
        </clipPath>
      </defs>
    </svg>
  );
};
export const CalendarIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clipPath="url(#clip0_4418_9977)">
        <path
          d="M8 2V5"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 2V5"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3.5 9.08984H20.5"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M21 8.5V17C21 20 19.5 22 16 22H8C4.5 22 3 20 3 17V8.5C3 5.5 4.5 3.5 8 3.5H16C19.5 3.5 21 5.5 21 8.5Z"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11.9955 13.6992H12.0045"
          stroke={stroke || color || "currentColor"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.29431 13.6992H8.30329"
          stroke={stroke || color || "currentColor"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.29431 16.6992H8.30329"
          stroke={stroke || color || "currentColor"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_9977">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};

export const DocumentsIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clipPath="url(#clip0_4418_9711)">
        <path
          d="M22 10V15C22 20 20 22 15 22H9C4 22 2 20 2 15V9C2 4 4 2 9 2H14"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22 10H18C15 10 14 9 14 6V2L22 10Z"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_9711">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};

export const BillIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clipPath="url(#clip0_4418_9703)">
        <path
          d="M3.67004 2.5V14.47C3.67004 15.45 4.13004 16.38 4.92004 16.97L10.13 20.87C11.24 21.7 12.77 21.7 13.88 20.87L19.09 16.97C19.88 16.38 20.34 15.45 20.34 14.47V2.5H3.67004Z"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeMiterlimit="10"
        />
        <path
          d="M2 2.5H22"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
        />
        <path
          d="M8 8H16"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8 13H16"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_9703">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};

export const MessageTextIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clipPath="url(#clip0_4418_9413)">
        <path
          d="M16 2H8C4 2 2 4 2 8V21C2 21.55 2.45 22 3 22H16C20 22 22 20 22 16V8C22 4 20 2 16 2Z"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7 9.5H17"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7 14.5H14"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_9413">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};

export const HeartTickIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clip-path="url(#clip0_4418_7445)">
        <path
          d="M17.1999 22.7504C15.2599 22.7504 13.4399 21.7204 12.4499 20.0504C11.9299 19.2104 11.6499 18.2104 11.6499 17.2004C11.6499 14.1404 14.1399 11.6504 17.1999 11.6504C20.2599 11.6504 22.7499 14.1404 22.7499 17.2004C22.7499 18.2204 22.4699 19.2104 21.9399 20.0704C20.9599 21.7204 19.1399 22.7504 17.1999 22.7504ZM17.1999 13.1504C14.9699 13.1504 13.1499 14.9704 13.1499 17.2004C13.1499 17.9404 13.3499 18.6604 13.7299 19.2804C14.4699 20.5204 15.7599 21.2504 17.1999 21.2504C18.6399 21.2504 19.9299 20.5203 20.6599 19.2903C21.0499 18.6603 21.2499 17.9404 21.2499 17.2004C21.2499 14.9704 19.4299 13.1504 17.1999 13.1504Z"
          fill={fill || color || "white"}
        />
        <path
          d="M16.51 19.1298C16.32 19.1298 16.13 19.0598 15.98 18.9098L14.8 17.7298C14.51 17.4398 14.51 16.9598 14.8 16.6698C15.09 16.3798 15.57 16.3798 15.86 16.6698L16.53 17.3398L18.56 15.4598C18.87 15.1798 19.34 15.1998 19.62 15.4998C19.9 15.7998 19.88 16.2798 19.58 16.5598L17.02 18.9198C16.88 19.0698 16.69 19.1298 16.51 19.1298Z"
          fill={fill || color || "white"}
        />
        <path
          d="M12 21.6497C11.69 21.6497 11.38 21.6097 11.13 21.5197C8.57 20.6497 1.25 16.4096 1.25 8.68964C1.25 5.18964 4.08 2.34961 7.56 2.34961C9.22 2.34961 10.83 3.01964 12 4.18964C13.17 3.01964 14.78 2.34961 16.44 2.34961C19.92 2.34961 22.75 5.18964 22.75 8.68964C22.75 10.6396 22.28 12.5096 21.35 14.2596C21.24 14.4696 21.03 14.6197 20.79 14.6497C20.55 14.6797 20.31 14.5996 20.14 14.4196C19.36 13.5996 18.32 13.1396 17.2 13.1396C14.97 13.1396 13.15 14.9596 13.15 17.1896C13.15 18.1796 13.52 19.1396 14.19 19.8896C14.35 20.0696 14.41 20.3096 14.36 20.5396C14.31 20.7696 14.15 20.9696 13.94 21.0696C13.54 21.2496 13.18 21.3996 12.85 21.5096C12.61 21.6096 12.31 21.6497 12 21.6497ZM7.56 3.84961C4.91 3.84961 2.75 6.01964 2.75 8.68964C2.75 15.5296 9.32 19.3096 11.62 20.0996C11.81 20.1696 12.19 20.1596 12.37 20.0996C12.4 20.0896 12.43 20.0796 12.46 20.0696C11.93 19.2096 11.65 18.2196 11.65 17.1996C11.65 14.1396 14.14 11.6497 17.2 11.6497C18.36 11.6497 19.5 12.0196 20.44 12.6996C20.98 11.4196 21.25 10.0796 21.25 8.68964C21.25 6.01964 19.09 3.84961 16.44 3.84961C14.94 3.84961 13.5 4.56966 12.6 5.77966C12.32 6.15966 11.68 6.15966 11.4 5.77966C10.5 4.56966 9.06 3.84961 7.56 3.84961Z"
          fill={fill || color || "white"}
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_7445">
          <rect width="24" height="24" fill={fill || color || "white"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const LikeTagIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clipPath="url(#clip0_4418_7444)">
        <path
          d="M14.2298 16.1101H12.2498C11.7898 16.1101 11.1198 15.9701 10.7298 15.5801L9.18979 14.3901L10.1098 13.2001L11.7198 14.4501C11.8398 14.5401 12.0598 14.6001 12.2498 14.6001H14.2298C14.5298 14.6001 14.8898 14.3401 14.9598 14.0801L16.2198 10.2301C16.2498 10.1501 16.2798 10.0401 16.2298 9.96009C16.1898 9.90009 16.0798 9.86011 15.9498 9.86011H13.8698C13.4998 9.86011 13.1498 9.70017 12.8998 9.42017C12.6598 9.14017 12.5498 8.76013 12.5998 8.38013L12.8598 6.71009C12.8898 6.58009 12.7998 6.43014 12.6898 6.39014C12.5998 6.36014 12.4498 6.41009 12.4098 6.46009L10.2798 9.63013L9.02979 8.79016L11.1598 5.62012C11.5798 4.99012 12.4698 4.7001 13.1898 4.9701C13.9998 5.2401 14.5198 6.14011 14.3398 6.9801L14.1298 8.3501H15.9498C16.5798 8.3501 17.1298 8.62009 17.4598 9.09009C17.7798 9.55009 17.8498 10.1401 17.6498 10.7101L16.4098 14.4901C16.1798 15.3801 15.2198 16.1101 14.2298 16.1101Z"
          fill={fill || color || "white"}
        />
        <path
          d="M8.56 15.5408H8.03999C6.47999 15.5408 6.25 14.4508 6.25 13.8008V8.71069C6.25 8.06069 6.47999 6.9707 8.03999 6.9707H8.56C10.12 6.9707 10.35 8.06069 10.35 8.71069V13.8008C10.35 14.4508 10.12 15.5408 8.56 15.5408ZM7.78 14.0308C7.81 14.0308 7.88999 14.0408 8.03999 14.0408H8.56C8.72 14.0408 8.81 14.0207 8.84 14.0107C8.84 13.9907 8.85001 13.9308 8.85001 13.8008V8.71069C8.85001 8.58069 8.84 8.51072 8.83 8.49072C8.81 8.49072 8.73 8.48071 8.56 8.48071H8.03999C7.87999 8.48071 7.78999 8.50074 7.75999 8.51074C7.75999 8.53074 7.75 8.5907 7.75 8.7207V13.8108C7.75 13.9408 7.76 14.0108 7.77 14.0408C7.77 14.0308 7.78 14.0308 7.78 14.0308Z"
          fill={fill || color || "white"}
        />
        <path
          d="M12 22.7498C11.3 22.7498 10.59 22.4797 10.06 21.9497L8.35001 20.2598C7.92001 19.8398 7.35999 19.6097 6.75999 19.6097H6C3.93 19.6097 2.25 17.9398 2.25 15.8898V4.97974C2.25 2.92974 3.93 1.25977 6 1.25977H18C20.07 1.25977 21.75 2.92974 21.75 4.97974V15.8898C21.75 17.9398 20.07 19.6097 18 19.6097H17.24C16.64 19.6097 16.07 19.8398 15.65 20.2598L13.94 21.9497C13.41 22.4797 12.7 22.7498 12 22.7498ZM6 2.74976C4.76 2.74976 3.75 3.74973 3.75 4.96973V15.8798C3.75 17.1098 4.76 18.0997 6 18.0997H6.75999C7.75999 18.0997 8.7 18.4897 9.41 19.1897L11.12 20.8798C11.61 21.3598 12.4 21.3598 12.89 20.8798L14.6 19.1897C15.31 18.4897 16.25 18.0997 17.25 18.0997H18C19.24 18.0997 20.25 17.0998 20.25 15.8798V4.96973C20.25 3.73973 19.24 2.74976 18 2.74976H6Z"
          fill={fill || color || "white"}
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_7444">
          <rect width="24" height="24" fill={fill || color || "white"} />
        </clipPath>
      </defs>
    </svg>
  );
};

export const Folder2Icon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "white"}
    >
      <g clip-path="url(#clip0_4418_6736)">
        <path
          d="M17 22.75H7C2.59 22.75 1.25 21.41 1.25 17V7C1.25 2.59 2.59 1.25 7 1.25H8.5C10.25 1.25 10.8 1.82 11.5 2.75L13 4.75C13.33 5.19 13.38 5.25 14 5.25H17C21.41 5.25 22.75 6.59 22.75 11V17C22.75 21.41 21.41 22.75 17 22.75ZM7 2.75C3.42 2.75 2.75 3.43 2.75 7V17C2.75 20.57 3.42 21.25 7 21.25H17C20.58 21.25 21.25 20.57 21.25 17V11C21.25 7.43 20.58 6.75 17 6.75H14C12.72 6.75 12.3 6.31 11.8 5.65L10.3 3.65C9.78 2.96 9.62 2.75 8.5 2.75H7Z"
          fill={fill || color || "white"}
        />
        <path
          d="M20 7.13C19.59 7.13 19.25 6.79 19.25 6.38V5C19.25 3.42 18.58 2.75 17 2.75H8C7.59 2.75 7.25 2.41 7.25 2C7.25 1.59 7.59 1.25 8 1.25H17C19.42 1.25 20.75 2.58 20.75 5V6.38C20.75 6.79 20.41 7.13 20 7.13Z"
          fill={fill || color || "white"}
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_6736">
          <rect width="24" height="24" fill={fill || color || "white"} />
        </clipPath>
      </defs>
    </svg>
  );
};

export const TrendingUpIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill="none"
    >
      <g clip-path="url(#clip0_4418_10076)">
        <path
          d="M16.5 9.5L12.3 13.7L10.7 11.3L7.5 14.5"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14.5 9.5H16.5V11.5"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_10076">
          <rect width="24" height="24" fill={fill || color || "white"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const Chart2Icon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "white"}
    >
      <g clip-path="url(#clip0_4418_7627)">
        <path
          d="M15 22.75H9C3.57 22.75 1.25 20.43 1.25 15V9C1.25 3.57 3.57 1.25 9 1.25H15C20.43 1.25 22.75 3.57 22.75 9V15C22.75 20.43 20.43 22.75 15 22.75ZM9 2.75C4.39 2.75 2.75 4.39 2.75 9V15C2.75 19.61 4.39 21.25 9 21.25H15C19.61 21.25 21.25 19.61 21.25 15V9C21.25 4.39 19.61 2.75 15 2.75H9Z"
          fill={fill || color || "white"}
        />
        <path
          d="M15.5 19.25C13.98 19.25 12.75 18.02 12.75 16.5V7.5C12.75 5.98 13.98 4.75 15.5 4.75C17.02 4.75 18.25 5.98 18.25 7.5V16.5C18.25 18.02 17.02 19.25 15.5 19.25ZM15.5 6.25C14.81 6.25 14.25 6.81 14.25 7.5V16.5C14.25 17.19 14.81 17.75 15.5 17.75C16.19 17.75 16.75 17.19 16.75 16.5V7.5C16.75 6.81 16.19 6.25 15.5 6.25Z"
          fill={fill || color || "white"}
        />
        <path
          d="M8.5 19.25C6.98 19.25 5.75 18.02 5.75 16.5V13C5.75 11.48 6.98 10.25 8.5 10.25C10.02 10.25 11.25 11.48 11.25 13V16.5C11.25 18.02 10.02 19.25 8.5 19.25ZM8.5 11.75C7.81 11.75 7.25 12.31 7.25 13V16.5C7.25 17.19 7.81 17.75 8.5 17.75C9.19 17.75 9.75 17.19 9.75 16.5V13C9.75 12.31 9.19 11.75 8.5 11.75Z"
          fill={fill || color || "white"}
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_7627">
          <rect width="24" height="24" fill={fill || color || "white"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const PersonalCardIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_10081)">
        <path
          d="M17 21H7C3 21 2 20 2 16V8C2 4 3 3 7 3H17C21 3 22 4 22 8V16C22 20 21 21 17 21Z"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14 8H19"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15 12H19"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17 16H19"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.49994 11.2899C9.49958 11.2899 10.3099 10.4796 10.3099 9.47992C10.3099 8.48029 9.49958 7.66992 8.49994 7.66992C7.50031 7.66992 6.68994 8.48029 6.68994 9.47992C6.68994 10.4796 7.50031 11.2899 8.49994 11.2899Z"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 16.3298C11.86 14.8798 10.71 13.7398 9.26 13.6098C8.76 13.5598 8.25 13.5598 7.74 13.6098C6.29 13.7498 5.14 14.8798 5 16.3298"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_10081">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const ImportIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <path
        d="M16.44 8.90039C20.04 9.21039 21.51 11.0604 21.51 15.1104V15.2404C21.51 19.7104 19.72 21.5004 15.25 21.5004H8.73998C4.26998 21.5004 2.47998 19.7104 2.47998 15.2404V15.1104C2.47998 11.0904 3.92998 9.24039 7.46998 8.91039"
        stroke={stroke || color || "currentColor"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 2V14.88"
        stroke={stroke || color || "currentColor"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.3499 12.6504L11.9999 16.0004L8.6499 12.6504"
        stroke={stroke || color || "currentColor"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export const ChartSquareIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_169807)">
        <path
          d="M10.11 11.1494H7.46005C6.83005 11.1494 6.32007 11.6594 6.32007 12.2894V17.4094H10.11V11.1494V11.1494Z"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.7613 6.59961H11.2413C10.6113 6.59961 10.1013 7.10962 10.1013 7.73962V17.3997H13.8913V7.73962C13.8913 7.10962 13.3913 6.59961 12.7613 6.59961Z"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16.5482 12.8496H13.8982V17.3997H17.6882V13.9896C17.6782 13.3596 17.1682 12.8496 16.5482 12.8496Z"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_169807">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const RepeatMusicIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "white" || "none"}
    >
      <g clip-path="url(#clip0_4418_6826)">
        <path
          d="M3.91 17.1794C3.72 17.1794 3.53 17.1095 3.38 16.9595C2.01 15.5795 1.25 13.7595 1.25 11.8295C1.25 7.81946 4.5 4.55944 8.5 4.55944L14.57 4.57945L13.48 3.53942C13.18 3.24942 13.17 2.77942 13.46 2.47942C13.75 2.17942 14.22 2.16946 14.52 2.45946L16.96 4.79943C17.18 5.00943 17.25 5.33943 17.14 5.61943C17.03 5.89943 16.75 6.08946 16.44 6.08946L8.49001 6.06945C5.32001 6.06945 2.74001 8.65946 2.74001 11.8395C2.74001 13.3695 3.33999 14.8194 4.42999 15.9094C4.71999 16.1994 4.71999 16.6794 4.42999 16.9694C4.28999 17.1094 4.1 17.1794 3.91 17.1794Z"
          fill={fill || color || "white" || "none"}
        />
        <path
          d="M9.9999 21.75C9.8099 21.75 9.6299 21.6799 9.4799 21.5399L7.0399 19.2C6.8199 18.99 6.7499 18.66 6.8599 18.38C6.9699 18.1 7.2499 17.9099 7.5599 17.9099L15.5099 17.93C18.6799 17.93 21.2599 15.3399 21.2599 12.1599C21.2599 10.6299 20.6599 9.18 19.5699 8.09C19.2799 7.8 19.2799 7.32 19.5699 7.03C19.8599 6.74 20.3399 6.74 20.6299 7.03C21.9999 8.41 22.7599 10.2299 22.7599 12.1599C22.7599 16.1699 19.5099 19.43 15.5099 19.43L9.4399 19.4099L10.5299 20.45C10.8299 20.74 10.8399 21.21 10.5499 21.51C10.3899 21.67 10.1999 21.75 9.9999 21.75Z"
          fill={fill || color || "white" || "none"}
        />
        <path
          d="M15 12.75H9C8.59 12.75 8.25 12.41 8.25 12C8.25 11.59 8.59 11.25 9 11.25H15C15.41 11.25 15.75 11.59 15.75 12C15.75 12.41 15.41 12.75 15 12.75Z"
          fill={fill || color || "white" || "none"}
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_6826">
          <rect
            width="24"
            height="24"
            fill={fill || color || "white" || "none"}
          />
        </clipPath>
      </defs>
    </svg>
  );
};
export const AwardIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_9480)">
        <path
          d="M4.26001 11.0195V15.9895C4.26001 17.8095 4.26001 17.8095 5.98001 18.9695L10.71 21.6995C11.42 22.1095 12.58 22.1095 13.29 21.6995L18.02 18.9695C19.74 17.8095 19.74 17.8095 19.74 15.9895V11.0195C19.74 9.19945 19.74 9.19945 18.02 8.03945L13.29 5.30945C12.58 4.89945 11.42 4.89945 10.71 5.30945L5.98001 8.03945C4.26001 9.19945 4.26001 9.19945 4.26001 11.0195Z"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17.5 7.63V5C17.5 3 16.5 2 14.5 2H9.5C7.5 2 6.5 3 6.5 5V7.56"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.63 10.9909L13.2 11.8809C13.29 12.0209 13.49 12.1609 13.64 12.2009L14.66 12.4609C15.29 12.6209 15.46 13.1609 15.05 13.6609L14.38 14.4709C14.28 14.6009 14.2 14.8309 14.21 14.9909L14.27 16.0409C14.31 16.6909 13.85 17.0209 13.25 16.7809L12.27 16.3909C12.12 16.3309 11.87 16.3309 11.72 16.3909L10.74 16.7809C10.14 17.0209 9.68002 16.6809 9.72002 16.0409L9.78002 14.9909C9.79002 14.8309 9.71002 14.5909 9.61002 14.4709L8.94002 13.6609C8.53002 13.1609 8.70002 12.6209 9.33002 12.4609L10.35 12.2009C10.51 12.1609 10.71 12.0109 10.79 11.8809L11.36 10.9909C11.72 10.4509 12.28 10.4509 12.63 10.9909Z"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_9480">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const CalendarDotIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_9971)">
        <path
          d="M8 2V5"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 2V5"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3.5 9.08984H20.5"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M21 8.5V17C21 20 19.5 22 16 22H8C4.5 22 3 20 3 17V8.5C3 5.5 4.5 3.5 8 3.5H16C19.5 3.5 21 5.5 21 8.5Z"
          stroke={stroke || color || "currentColor"}
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.6947 13.6992H15.7037"
          stroke={stroke || color || "currentColor"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.6947 16.6992H15.7037"
          stroke={stroke || color || "currentColor"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11.9955 13.6992H12.0045"
          stroke={stroke || color || "currentColor"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11.9955 16.6992H12.0045"
          stroke={stroke || color || "currentColor"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.29431 13.6992H8.30329"
          stroke={stroke || color || "currentColor"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.29431 16.6992H8.30329"
          stroke={stroke || color || "currentColor"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_9971">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const DocumentItemIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_9699)">
        <path
          d="M21 7V17C21 20 19.5 22 16 22H8C4.5 22 3 20 3 17V7C3 4 4.5 2 8 2H16C19.5 2 21 4 21 7Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M14.5 4.5V6.5C14.5 7.6 15.4 8.5 16.5 8.5H18.5"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M8 13H12"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M8 17H16"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_9699">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const DocumentIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_169840)">
        <path
          d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M15.75 9H8.25"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M15.75 15H8.25"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_169840">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const RecordCircleIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_9239)">
        <path
          d="M11.97 22C17.4928 22 21.97 17.5228 21.97 12C21.97 6.47715 17.4928 2 11.97 2C6.44712 2 1.96997 6.47715 1.96997 12C1.96997 17.5228 6.44712 22 11.97 22Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M12 16.2295C14.3362 16.2295 16.23 14.3357 16.23 11.9995C16.23 9.66337 14.3362 7.76953 12 7.76953C9.66386 7.76953 7.77002 9.66337 7.77002 11.9995C7.77002 14.3357 9.66386 16.2295 12 16.2295Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_9239">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const OverviewIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_7265)">
        <path
          d="M14 6.75H10C9.04 6.75 7.25 6.75 7.25 4C7.25 1.25 9.04 1.25 10 1.25H14C14.96 1.25 16.75 1.25 16.75 4C16.75 4.96 16.75 6.75 14 6.75ZM10 2.75C9.01 2.75 8.75 2.75 8.75 4C8.75 5.25 9.01 5.25 10 5.25H14C15.25 5.25 15.25 4.99 15.25 4C15.25 2.75 14.99 2.75 14 2.75H10Z"
          fill={fill || color || "none"}
          stroke={stroke || color || "currentColor"}
        />
        <path
          d="M15 22.7504H9C3.38 22.7504 2.25 20.1704 2.25 16.0004V10.0004C2.25 5.44042 3.9 3.49042 7.96 3.28042C8.37 3.26042 8.73 3.57042 8.75 3.99042C8.77 4.41042 8.45 4.75042 8.04 4.77042C5.2 4.93042 3.75 5.78042 3.75 10.0004V16.0004C3.75 19.7004 4.48 21.2504 9 21.2504H15C19.52 21.2504 20.25 19.7004 20.25 16.0004V10.0004C20.25 5.78042 18.8 4.93042 15.96 4.77042C15.55 4.75042 15.23 4.39042 15.25 3.98042C15.27 3.57042 15.63 3.25042 16.04 3.27042C20.1 3.49042 21.75 5.44042 21.75 9.99042V15.9904C21.75 20.1704 20.62 22.7504 15 22.7504Z"
          fill={fill || color || "none"}
          stroke={stroke || color || "currentColor"}
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_7265">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const DownloadIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <path
        d="M15.26 22.2503H8.73998C3.82998 22.2503 1.72998 20.1503 1.72998 15.2403V15.1103C1.72998 10.6703 3.47998 8.53027 7.39998 8.16027C7.79998 8.13027 8.17998 8.43027 8.21998 8.84027C8.25998 9.25027 7.95998 9.62027 7.53998 9.66027C4.39998 9.95027 3.22998 11.4303 3.22998 15.1203V15.2503C3.22998 19.3203 4.66998 20.7603 8.73998 20.7603H15.26C19.33 20.7603 20.77 19.3203 20.77 15.2503V15.1203C20.77 11.4103 19.58 9.93027 16.38 9.66027C15.97 9.62027 15.66 9.26027 15.7 8.85027C15.74 8.44027 16.09 8.13027 16.51 8.17027C20.49 8.51027 22.27 10.6603 22.27 15.1303V15.2603C22.27 20.1503 20.17 22.2503 15.26 22.2503Z"
        fill={fill || "white"}
      />
      <path
        d="M12 15.63C11.59 15.63 11.25 15.29 11.25 14.88V2C11.25 1.59 11.59 1.25 12 1.25C12.41 1.25 12.75 1.59 12.75 2V14.88C12.75 15.3 12.41 15.63 12 15.63Z"
        fill={fill || "white"}
      />
      <path
        d="M12.0001 16.7498C11.8101 16.7498 11.6201 16.6798 11.4701 16.5298L8.12009 13.1798C7.83009 12.8898 7.83009 12.4098 8.12009 12.1198C8.41009 11.8298 8.89009 11.8298 9.18009 12.1198L12.0001 14.9398L14.8201 12.1198C15.1101 11.8298 15.5901 11.8298 15.8801 12.1198C16.1701 12.4098 16.1701 12.8898 15.8801 13.1798L12.5301 16.5298C12.3801 16.6798 12.1901 16.7498 12.0001 16.7498Z"
        fill={fill || "white"}
      />
    </svg>
  );
};
export const UserAssignIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_3111_32706)">
        <path
          d="M12 12.75C8.83 12.75 6.25 10.17 6.25 7C6.25 3.83 8.83 1.25 12 1.25C15.17 1.25 17.75 3.83 17.75 7C17.75 10.17 15.17 12.75 12 12.75ZM12 2.75C9.66 2.75 7.75 4.66 7.75 7C7.75 9.34 9.66 11.25 12 11.25C14.34 11.25 16.25 9.34 16.25 7C16.25 4.66 14.34 2.75 12 2.75Z"
          fill={fill || color || "none"}
        />
        <path
          d="M3.41016 22.75C3.00016 22.75 2.66016 22.41 2.66016 22C2.66016 17.73 6.85015 14.25 12.0002 14.25C13.0102 14.25 14.0001 14.38 14.9601 14.65C15.3601 14.76 15.5902 15.17 15.4802 15.57C15.3702 15.97 14.9601 16.2 14.5602 16.09C13.7402 15.86 12.8802 15.75 12.0002 15.75C7.68015 15.75 4.16016 18.55 4.16016 22C4.16016 22.41 3.82016 22.75 3.41016 22.75Z"
          fill={fill || color || "none"}
        />
        <path
          d="M18 22.75C16.82 22.75 15.7 22.31 14.83 21.52C14.48 21.22 14.17 20.85 13.93 20.44C13.49 19.72 13.25 18.87 13.25 18C13.25 16.75 13.73 15.58 14.59 14.69C15.49 13.76 16.7 13.25 18 13.25C19.36 13.25 20.65 13.83 21.53 14.83C22.31 15.7 22.75 16.82 22.75 18C22.75 18.38 22.7 18.76 22.6 19.12C22.5 19.57 22.31 20.04 22.05 20.45C21.22 21.87 19.66 22.75 18 22.75ZM18 14.75C17.11 14.75 16.29 15.1 15.67 15.73C15.08 16.34 14.75 17.14 14.75 18C14.75 18.59 14.91 19.17 15.22 19.67C15.38 19.95 15.59 20.2 15.83 20.41C16.43 20.96 17.2 21.26 18 21.26C19.13 21.26 20.2 20.66 20.78 19.69C20.95 19.41 21.08 19.09 21.15 18.78C21.22 18.52 21.25 18.27 21.25 18.01C21.25 17.21 20.95 16.44 20.41 15.84C19.81 15.14 18.93 14.75 18 14.75Z"
          fill={fill || color || "none"}
        />
        <path
          d="M19.4998 18.7305H16.5098C16.0998 18.7305 15.7598 18.3905 15.7598 17.9805C15.7598 17.5705 16.0998 17.2305 16.5098 17.2305H19.4998C19.9098 17.2305 20.2498 17.5705 20.2498 17.9805C20.2498 18.3905 19.9098 18.7305 19.4998 18.7305Z"
          fill={fill || color || "none"}
        />
        <path
          d="M18 20.2595C17.59 20.2595 17.25 19.9195 17.25 19.5095V16.5195C17.25 16.1095 17.59 15.7695 18 15.7695C18.41 15.7695 18.75 16.1095 18.75 16.5195V19.5095C18.75 19.9295 18.41 20.2595 18 20.2595Z"
          fill={fill || color || "none"}
        />
      </g>
      <defs>
        <clipPath id="clip0_3111_32706">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const UpdateIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_7276)">
        <path
          d="M15 22.75H9C3.57 22.75 1.25 20.43 1.25 15V9C1.25 3.57 3.57 1.25 9 1.25H11C11.41 1.25 11.75 1.59 11.75 2C11.75 2.41 11.41 2.75 11 2.75H9C4.39 2.75 2.75 4.39 2.75 9V15C2.75 19.61 4.39 21.25 9 21.25H15C19.61 21.25 21.25 19.61 21.25 15V13C21.25 12.59 21.59 12.25 22 12.25C22.41 12.25 22.75 12.59 22.75 13V15C22.75 20.43 20.43 22.75 15 22.75Z"
          fill={fill || color || "none"}
        />
        <path
          d="M8.50008 17.6905C7.89008 17.6905 7.33008 17.4705 6.92008 17.0705C6.43008 16.5805 6.22008 15.8705 6.33008 15.1205L6.76008 12.1105C6.84008 11.5305 7.22008 10.7805 7.63008 10.3705L15.5101 2.49055C17.5001 0.500547 19.5201 0.500547 21.5101 2.49055C22.6001 3.58055 23.0901 4.69055 22.9901 5.80055C22.9001 6.70055 22.4201 7.58055 21.5101 8.48055L13.6301 16.3605C13.2201 16.7705 12.4701 17.1505 11.8901 17.2305L8.88008 17.6605C8.75008 17.6905 8.62008 17.6905 8.50008 17.6905ZM16.5701 3.55055L8.69008 11.4305C8.50008 11.6205 8.28008 12.0605 8.24008 12.3205L7.81008 15.3305C7.77008 15.6205 7.83008 15.8605 7.98008 16.0105C8.13008 16.1605 8.37008 16.2205 8.66008 16.1805L11.6701 15.7505C11.9301 15.7105 12.3801 15.4905 12.5601 15.3005L20.4401 7.42055C21.0901 6.77055 21.4301 6.19055 21.4801 5.65055C21.5401 5.00055 21.2001 4.31055 20.4401 3.54055C18.8401 1.94055 17.7401 2.39055 16.5701 3.55055Z"
          fill={fill || color || "none"}
        />
        <path
          d="M19.8501 9.83027C19.7801 9.83027 19.7101 9.82027 19.6501 9.80027C17.0201 9.06027 14.9301 6.97027 14.1901 4.34027C14.0801 3.94027 14.3101 3.53027 14.7101 3.41027C15.1101 3.30027 15.5201 3.53027 15.6301 3.93027C16.2301 6.06027 17.9201 7.75027 20.0501 8.35027C20.4501 8.46027 20.6801 8.88027 20.5701 9.28027C20.4801 9.62027 20.1801 9.83027 19.8501 9.83027Z"
          fill={fill || color || "none"}
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_7276">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const ProfileDeleteIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_3111_32707)">
        <path
          d="M15.59 21.6603C15.4 21.6603 15.21 21.5903 15.06 21.4403C14.77 21.1503 14.77 20.6703 15.06 20.3803L17.88 17.5603C18.17 17.2703 18.65 17.2703 18.94 17.5603C19.23 17.8503 19.23 18.3303 18.94 18.6203L16.12 21.4403C15.97 21.5903 15.78 21.6603 15.59 21.6603Z"
          fill={fill || color || "none"}
        />
        <path
          d="M18.41 21.6603C18.22 21.6603 18.03 21.5903 17.88 21.4403L15.06 18.6203C14.77 18.3303 14.77 17.8503 15.06 17.5603C15.35 17.2703 15.83 17.2703 16.12 17.5603L18.94 20.3803C19.23 20.6703 19.23 21.1503 18.94 21.4403C18.79 21.5903 18.6 21.6603 18.41 21.6603Z"
          fill={fill || color || "none"}
        />
        <path
          d="M12.1598 11.62C12.1298 11.62 12.1098 11.62 12.0798 11.62C12.0298 11.61 11.9598 11.61 11.8998 11.62C8.99981 11.53 6.80981 9.25 6.80981 6.44C6.80981 3.58 9.13981 1.25 11.9998 1.25C14.8598 1.25 17.1898 3.58 17.1898 6.44C17.1798 9.25 14.9798 11.53 12.1898 11.62C12.1798 11.62 12.1698 11.62 12.1598 11.62ZM11.9998 2.75C9.96981 2.75 8.30981 4.41 8.30981 6.44C8.30981 8.44 9.86981 10.05 11.8598 10.12C11.9198 10.11 12.0498 10.11 12.1798 10.12C14.1398 10.03 15.6798 8.42 15.6898 6.44C15.6898 4.41 14.0298 2.75 11.9998 2.75Z"
          fill={fill || color || "none"}
        />
        <path
          d="M11.9999 22.5597C9.95992 22.5597 8.02992 22.0297 6.56992 21.0497C5.17992 20.1197 4.41992 18.8497 4.41992 17.4797C4.41992 16.1097 5.18992 14.8497 6.56992 13.9297C9.55992 11.9297 14.4199 11.9297 17.4099 13.9297C17.7499 14.1597 17.8499 14.6297 17.6199 14.9697C17.3899 15.3197 16.9199 15.4097 16.5799 15.1797C14.0899 13.5197 9.88992 13.5197 7.39992 15.1797C6.43992 15.8197 5.91992 16.6297 5.91992 17.4797C5.91992 18.3297 6.44992 19.1597 7.39992 19.7997C8.60992 20.6097 10.2399 21.0497 11.9899 21.0497C12.3999 21.0497 12.7399 21.3897 12.7399 21.7997C12.7399 22.2097 12.4099 22.5597 11.9999 22.5597Z"
          fill={fill || color || "none"}
        />
      </g>
      <defs>
        <clipPath id="clip0_3111_32707">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const GpsIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_7016)">
        <path
          d="M12 20.25C7.45 20.25 3.75 16.55 3.75 12C3.75 7.45 7.45 3.75 12 3.75C16.55 3.75 20.25 7.45 20.25 12C20.25 16.55 16.55 20.25 12 20.25ZM12 5.25C8.28 5.25 5.25 8.28 5.25 12C5.25 15.72 8.28 18.75 12 18.75C15.72 18.75 18.75 15.72 18.75 12C18.75 8.28 15.72 5.25 12 5.25Z"
          fill={fill || color || "none"}
        />
        <path
          d="M12 15.75C9.93 15.75 8.25 14.07 8.25 12C8.25 9.93 9.93 8.25 12 8.25C14.07 8.25 15.75 9.93 15.75 12C15.75 14.07 14.07 15.75 12 15.75ZM12 9.75C10.76 9.75 9.75 10.76 9.75 12C9.75 13.24 10.76 14.25 12 14.25C13.24 14.25 14.25 13.24 14.25 12C14.25 10.76 13.24 9.75 12 9.75Z"
          fill={fill || color || "none"}
        />
        <path
          d="M12 4.75C11.59 4.75 11.25 4.41 11.25 4V2C11.25 1.59 11.59 1.25 12 1.25C12.41 1.25 12.75 1.59 12.75 2V4C12.75 4.41 12.41 4.75 12 4.75Z"
          fill={fill || color || "none"}
        />
        <path
          d="M4 12.75H2C1.59 12.75 1.25 12.41 1.25 12C1.25 11.59 1.59 11.25 2 11.25H4C4.41 11.25 4.75 11.59 4.75 12C4.75 12.41 4.41 12.75 4 12.75Z"
          fill={fill || color || "none"}
        />
        <path
          d="M12 22.75C11.59 22.75 11.25 22.41 11.25 22V20C11.25 19.59 11.59 19.25 12 19.25C12.41 19.25 12.75 19.59 12.75 20V22C12.75 22.41 12.41 22.75 12 22.75Z"
          fill={fill || color || "none"}
        />
        <path
          d="M22 12.75H20C19.59 12.75 19.25 12.41 19.25 12C19.25 11.59 19.59 11.25 20 11.25H22C22.41 11.25 22.75 11.59 22.75 12C22.75 12.41 22.41 12.75 22 12.75Z"
          fill={fill || color || "none"}
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_7016">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const AttachmentsIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_6686)">
        <path
          d="M12.1998 17.3799C11.4998 17.3799 10.7898 17.1099 10.2598 16.5799C9.73977 16.0599 9.44977 15.3699 9.44977 14.6399C9.44977 13.9099 9.73977 13.2099 10.2598 12.6999L11.6697 11.2899C11.9597 10.9999 12.4397 10.9999 12.7297 11.2899C13.0197 11.5799 13.0197 12.0599 12.7297 12.3499L11.3198 13.7599C11.0798 13.9999 10.9498 14.3099 10.9498 14.6399C10.9498 14.9699 11.0798 15.2899 11.3198 15.5199C11.8098 16.0099 12.5998 16.0099 13.0898 15.5199L15.3098 13.2999C16.5798 12.0299 16.5798 9.96994 15.3098 8.69994C14.0398 7.42994 11.9798 7.42994 10.7098 8.69994L8.28973 11.1199C7.77973 11.6299 7.49976 12.2999 7.49976 13.0099C7.49976 13.7199 7.77973 14.3999 8.28973 14.8999C8.57973 15.1899 8.57973 15.6699 8.28973 15.9599C7.99973 16.2499 7.51974 16.2499 7.22974 15.9599C6.43974 15.1699 6.00977 14.1199 6.00977 12.9999C6.00977 11.8799 6.43974 10.8299 7.22974 10.0399L9.64978 7.61992C11.4998 5.76992 14.5198 5.76992 16.3698 7.61992C18.2198 9.46992 18.2198 12.4899 16.3698 14.3399L14.1498 16.5599C13.6098 17.1099 12.9098 17.3799 12.1998 17.3799Z"
          fill={fill || color || "none"}
        />
        <path
          d="M12 22.75C6.07 22.75 1.25 17.93 1.25 12C1.25 6.07 6.07 1.25 12 1.25C17.93 1.25 22.75 6.07 22.75 12C22.75 17.93 17.93 22.75 12 22.75ZM12 2.75C6.9 2.75 2.75 6.9 2.75 12C2.75 17.1 6.9 21.25 12 21.25C17.1 21.25 21.25 17.1 21.25 12C21.25 6.9 17.1 2.75 12 2.75Z"
          fill={fill || color || "none"}
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_6686">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const CategoryIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
  strokeWidth = 2,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_9931)">
        <path
          d="M5 10H7C9 10 10 9 10 7V5C10 3 9 2 7 2H5C3 2 2 3 2 5V7C2 9 3 10 5 10Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="2.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M17 10H19C21 10 22 9 22 7V5C22 3 21 2 19 2H17C15 2 14 3 14 5V7C14 9 15 10 17 10Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="2.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M17 22H19C21 22 22 21 22 19V17C22 15 21 14 19 14H17C15 14 14 15 14 17V19C14 21 15 22 17 22Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="2.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M5 22H7C9 22 10 21 10 19V17C10 15 9 14 7 14H5C3 14 2 15 2 17V19C2 21 3 22 5 22Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="2.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_9931">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const UserIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_3111_32739)">
        <path
          d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M20.5901 22C20.5901 18.13 16.7402 15 12.0002 15C7.26015 15 3.41016 18.13 3.41016 22"
          stroke={stroke || color || "currentColor"}
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_3111_32739">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const HospitalIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_7656)">
        <path
          d="M22 22.75H2C1.59 22.75 1.25 22.41 1.25 22C1.25 21.59 1.59 21.25 2 21.25H22C22.41 21.25 22.75 21.59 22.75 22C22.75 22.41 22.41 22.75 22 22.75Z"
          fill={fill || color || "none"}
        />
        <path
          d="M21 22.75H3C2.59 22.75 2.25 22.41 2.25 22V6C2.25 2.98 3.98 1.25 7 1.25H17C20.02 1.25 21.75 2.98 21.75 6V22C21.75 22.41 21.41 22.75 21 22.75ZM3.75 21.25H20.25V6C20.25 3.78 19.22 2.75 17 2.75H7C4.78 2.75 3.75 3.78 3.75 6V21.25Z"
          fill={fill || color || "none"}
        />
        <path
          d="M15 22.75H9C8.59 22.75 8.25 22.41 8.25 22V15.94C8.25 15.01 9.01 14.25 9.94 14.25H14.07C15 14.25 15.76 15.01 15.76 15.94V22C15.75 22.41 15.41 22.75 15 22.75ZM9.75 21.25H14.25V15.94C14.25 15.84 14.17 15.75 14.06 15.75H9.92999C9.82999 15.75 9.74001 15.83 9.74001 15.94V21.25H9.75Z"
          fill={fill || color || "none"}
        />
        <path
          d="M12 11.75C11.59 11.75 11.25 11.41 11.25 11V6C11.25 5.59 11.59 5.25 12 5.25C12.41 5.25 12.75 5.59 12.75 6V11C12.75 11.41 12.41 11.75 12 11.75Z"
          fill={fill || color || "none"}
        />
        <path
          d="M14.5 9.25H9.5C9.09 9.25 8.75 8.91 8.75 8.5C8.75 8.09 9.09 7.75 9.5 7.75H14.5C14.91 7.75 15.25 8.09 15.25 8.5C15.25 8.91 14.91 9.25 14.5 9.25Z"
          fill={fill || color || "none"}
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_7656">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const SafetyIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_7100)">
        <path
          d="M11.9998 22.7508C11.7598 22.7508 11.5199 22.7208 11.2899 22.6508C6.09986 21.2208 2.33984 16.3708 2.33984 11.1108V6.72076C2.33984 5.60076 3.14985 4.39081 4.18985 3.96081L9.75986 1.68078C11.2099 1.09078 12.7998 1.09078 14.2398 1.68078L19.8098 3.96081C20.8498 4.39081 21.6599 5.60076 21.6599 6.72076V11.1108C21.6599 16.3608 17.8898 21.2108 12.7098 22.6508C12.4798 22.7208 12.2398 22.7508 11.9998 22.7508ZM11.9998 2.75079C11.4298 2.75079 10.8698 2.86081 10.3298 3.08081L4.75986 5.36077C4.27986 5.56077 3.83984 6.21077 3.83984 6.73077V11.1208C3.83984 15.7108 7.13985 19.9508 11.6898 21.2108C11.8898 21.2708 12.1098 21.2708 12.3098 21.2108C16.8598 19.9508 20.1599 15.7108 20.1599 11.1208V6.73077C20.1599 6.21077 19.7198 5.56077 19.2398 5.36077L13.6699 3.08081C13.1299 2.86081 12.5698 2.75079 11.9998 2.75079Z"
          fill={fill || color || "none"}
        />
        <path
          d="M12 13.25C10.48 13.25 9.25 12.02 9.25 10.5C9.25 8.98 10.48 7.75 12 7.75C13.52 7.75 14.75 8.98 14.75 10.5C14.75 12.02 13.52 13.25 12 13.25ZM12 9.25C11.31 9.25 10.75 9.81 10.75 10.5C10.75 11.19 11.31 11.75 12 11.75C12.69 11.75 13.25 11.19 13.25 10.5C13.25 9.81 12.69 9.25 12 9.25Z"
          fill={fill || color || "none"}
        />
        <path
          d="M12 16.25C11.59 16.25 11.25 15.91 11.25 15.5V12.5C11.25 12.09 11.59 11.75 12 11.75C12.41 11.75 12.75 12.09 12.75 12.5V15.5C12.75 15.91 12.41 16.25 12 16.25Z"
          fill={fill || color || "none"}
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_7100">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const UsersProfileIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_3111_32702)">
        <path
          d="M9.15957 11.62C9.12957 11.62 9.10957 11.62 9.07957 11.62C9.02957 11.61 8.95957 11.61 8.89957 11.62C5.99957 11.53 3.80957 9.25 3.80957 6.44C3.80957 3.58 6.13957 1.25 8.99957 1.25C11.8596 1.25 14.1896 3.58 14.1896 6.44C14.1796 9.25 11.9796 11.53 9.18957 11.62C9.17957 11.62 9.16957 11.62 9.15957 11.62ZM8.99957 2.75C6.96957 2.75 5.30957 4.41 5.30957 6.44C5.30957 8.44 6.86957 10.05 8.85957 10.12C8.91957 10.11 9.04957 10.11 9.17957 10.12C11.1396 10.03 12.6796 8.42 12.6896 6.44C12.6896 4.41 11.0296 2.75 8.99957 2.75Z"
          fill={fill || color || "none"}
        />
        <path
          d="M16.5396 11.75C16.5096 11.75 16.4796 11.75 16.4496 11.74C16.0396 11.78 15.6196 11.49 15.5796 11.08C15.5396 10.67 15.7896 10.3 16.1996 10.25C16.3196 10.24 16.4496 10.24 16.5596 10.24C18.0196 10.16 19.1596 8.96 19.1596 7.49C19.1596 5.97 17.9296 4.74 16.4096 4.74C15.9996 4.75 15.6596 4.41 15.6596 4C15.6596 3.59 15.9996 3.25 16.4096 3.25C18.7496 3.25 20.6596 5.16 20.6596 7.5C20.6596 9.8 18.8596 11.66 16.5696 11.75C16.5596 11.75 16.5496 11.75 16.5396 11.75Z"
          fill={fill || color || "none"}
        />
        <path
          d="M9.16961 22.55C7.20961 22.55 5.23961 22.05 3.74961 21.05C2.35961 20.13 1.59961 18.87 1.59961 17.5C1.59961 16.13 2.35961 14.86 3.74961 13.93C6.74961 11.94 11.6096 11.94 14.5896 13.93C15.9696 14.85 16.7396 16.11 16.7396 17.48C16.7396 18.85 15.9796 20.12 14.5896 21.05C13.0896 22.05 11.1296 22.55 9.16961 22.55ZM4.57961 15.19C3.61961 15.83 3.09961 16.65 3.09961 17.51C3.09961 18.36 3.62961 19.18 4.57961 19.81C7.06961 21.48 11.2696 21.48 13.7596 19.81C14.7196 19.17 15.2396 18.35 15.2396 17.49C15.2396 16.64 14.7096 15.82 13.7596 15.19C11.2696 13.53 7.06961 13.53 4.57961 15.19Z"
          fill={fill || color || "none"}
        />
        <path
          d="M18.3397 20.75C17.9897 20.75 17.6797 20.51 17.6097 20.15C17.5297 19.74 17.7897 19.35 18.1897 19.26C18.8197 19.13 19.3997 18.88 19.8497 18.53C20.4197 18.1 20.7297 17.56 20.7297 16.99C20.7297 16.42 20.4197 15.88 19.8597 15.46C19.4197 15.12 18.8697 14.88 18.2197 14.73C17.8197 14.64 17.5597 14.24 17.6497 13.83C17.7397 13.43 18.1397 13.17 18.5497 13.26C19.4097 13.45 20.1597 13.79 20.7697 14.26C21.6997 14.96 22.2297 15.95 22.2297 16.99C22.2297 18.03 21.6897 19.02 20.7597 19.73C20.1397 20.21 19.3597 20.56 18.4997 20.73C18.4397 20.75 18.3897 20.75 18.3397 20.75Z"
          fill={fill || color || "none"}
        />
      </g>
      <defs>
        <clipPath id="clip0_3111_32702">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const CommandIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_7298)">
        <path
          d="M16 16.75H8C7.59 16.75 7.25 16.41 7.25 16V8C7.25 7.59 7.59 7.25 8 7.25H16C16.41 7.25 16.75 7.59 16.75 8V16C16.75 16.41 16.41 16.75 16 16.75ZM8.75 15.25H15.25V8.75H8.75V15.25Z"
          fill={fill || color || "none"}
        />
        <path
          d="M5 22.75C2.93 22.75 1.25 21.07 1.25 19C1.25 16.93 2.93 15.25 5 15.25H8C8.41 15.25 8.75 15.59 8.75 16V19C8.75 21.07 7.07 22.75 5 22.75ZM5 16.75C3.76 16.75 2.75 17.76 2.75 19C2.75 20.24 3.76 21.25 5 21.25C6.24 21.25 7.25 20.24 7.25 19V16.75H5Z"
          fill={fill || color || "none"}
        />
        <path
          d="M8 8.75H5C2.93 8.75 1.25 7.07 1.25 5C1.25 2.93 2.93 1.25 5 1.25C7.07 1.25 8.75 2.93 8.75 5V8C8.75 8.41 8.41 8.75 8 8.75ZM5 2.75C3.76 2.75 2.75 3.76 2.75 5C2.75 6.24 3.76 7.25 5 7.25H7.25V5C7.25 3.76 6.24 2.75 5 2.75Z"
          fill={fill || color || "none"}
        />
        <path
          d="M19 8.75H16C15.59 8.75 15.25 8.41 15.25 8V5C15.25 2.93 16.93 1.25 19 1.25C21.07 1.25 22.75 2.93 22.75 5C22.75 7.07 21.07 8.75 19 8.75ZM16.75 7.25H19C20.24 7.25 21.25 6.24 21.25 5C21.25 3.76 20.24 2.75 19 2.75C17.76 2.75 16.75 3.76 16.75 5V7.25Z"
          fill={fill || color || "none"}
        />
        <path
          d="M19 22.75C16.93 22.75 15.25 21.07 15.25 19V16C15.25 15.59 15.59 15.25 16 15.25H19C21.07 15.25 22.75 16.93 22.75 19C22.75 21.07 21.07 22.75 19 22.75ZM16.75 16.75V19C16.75 20.24 17.76 21.25 19 21.25C20.24 21.25 21.25 20.24 21.25 19C21.25 17.76 20.24 16.75 19 16.75H16.75Z"
          fill={fill || color || "none"}
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_7298">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const SecurityUserIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_7101)">
        <path
          d="M11.9999 22.7592C10.9099 22.7592 9.82992 22.4392 8.97992 21.8092L4.6799 18.5992C3.5399 17.7492 2.6499 15.9792 2.6499 14.5592V7.12922C2.6499 5.58922 3.77992 3.94921 5.22992 3.40921L10.2199 1.53922C11.2099 1.16922 12.7699 1.16922 13.7599 1.53922L18.7599 3.40921C20.2099 3.94921 21.3399 5.58922 21.3399 7.12922V14.5592C21.3399 15.9792 20.4499 17.7492 19.3099 18.5992L15.0099 21.8092C14.1699 22.4392 13.0899 22.7592 11.9999 22.7592ZM10.7499 2.93921L5.75992 4.80921C4.89992 5.12921 4.1499 6.20922 4.1499 7.12922V14.5592C4.1499 15.5092 4.81992 16.8392 5.56992 17.3992L9.8699 20.6092C11.0199 21.4692 12.9699 21.4692 14.1199 20.6092L18.4199 17.3992C19.1799 16.8292 19.8399 15.4992 19.8399 14.5592V7.12922C19.8399 6.21922 19.0899 5.13921 18.2299 4.80921L13.2399 2.93921C12.5799 2.68921 11.4199 2.68921 10.7499 2.93921Z"
          fill={fill || color || "none"}
        />
        <path
          d="M11.9999 11.6702C11.9799 11.6702 11.9599 11.6702 11.9299 11.6702C10.4799 11.6302 9.41992 10.5202 9.41992 9.17017C9.41992 7.79017 10.5499 6.66016 11.9299 6.66016C13.3099 6.66016 14.4399 7.79017 14.4399 9.17017C14.4299 10.5302 13.3699 11.6301 12.0199 11.6801C12.0099 11.6701 12.0099 11.6702 11.9999 11.6702ZM11.9299 8.16016C11.3699 8.16016 10.9199 8.61017 10.9199 9.17017C10.9199 9.72017 11.3499 10.1601 11.8899 10.1801C11.8899 10.1801 11.9399 10.1801 11.9999 10.1801C12.5299 10.1501 12.9399 9.71017 12.9399 9.17017C12.9499 8.61017 12.4899 8.16016 11.9299 8.16016Z"
          fill={fill || color || "none"}
        />
        <path
          d="M11.9998 17.3509C11.1398 17.3509 10.2698 17.1209 9.59982 16.6709C8.92982 16.2309 8.5498 15.581 8.5498 14.891C8.5498 14.201 8.92982 13.5509 9.59982 13.1009C10.9498 12.2009 13.0598 12.2109 14.3998 13.1009C15.0698 13.5409 15.4498 14.1909 15.4498 14.8809C15.4498 15.5709 15.0698 16.2209 14.3998 16.6709C13.7298 17.1209 12.8598 17.3509 11.9998 17.3509ZM10.4298 14.3409C10.1798 14.5009 10.0398 14.7009 10.0498 14.8809C10.0498 15.0609 10.1898 15.2609 10.4298 15.4209C11.2698 15.9809 12.7298 15.9809 13.5698 15.4209C13.8198 15.2609 13.9598 15.0609 13.9598 14.8809C13.9598 14.7009 13.8198 14.5009 13.5798 14.3409C12.7398 13.7909 11.2698 13.7909 10.4298 14.3409Z"
          fill={fill || color || "none"}
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_7101">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const WalletIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_169676)">
        <path
          d="M17 22.75H7C3.56 22.75 1.25 20.44 1.25 17V12C1.25 8.92 3.15 6.69001 6.1 6.32001C6.38 6.28001 6.69 6.25 7 6.25H17C17.24 6.25 17.55 6.26 17.87 6.31C20.82 6.65 22.75 8.89 22.75 12V17C22.75 20.44 20.44 22.75 17 22.75ZM7 7.75C6.76 7.75 6.53 7.76999 6.3 7.79999C4.1 8.07999 2.75 9.68 2.75 12V17C2.75 19.58 4.42 21.25 7 21.25H17C19.58 21.25 21.25 19.58 21.25 17V12C21.25 9.66 19.88 8.05001 17.66 7.79001C17.42 7.75001 17.21 7.75 17 7.75H7Z"
          fill={fill || color || "none"}
        />
        <path
          d="M6.19005 7.81044C5.95005 7.81044 5.73005 7.70044 5.58005 7.50044C5.41005 7.27044 5.39005 6.97044 5.52005 6.72044C5.69005 6.38044 5.93005 6.05044 6.24005 5.75044L9.49005 2.49043C11.15 0.84043 13.85 0.84043 15.51 2.49043L17.26 4.26045C18 4.99045 18.45 5.97045 18.5 7.01045C18.51 7.24045 18.42 7.46042 18.25 7.61042C18.08 7.76043 17.85 7.83045 17.63 7.79045C17.43 7.76045 17.22 7.75044 17 7.75044H7.00005C6.76005 7.75044 6.53005 7.77043 6.30005 7.80043C6.27005 7.81043 6.23005 7.81044 6.19005 7.81044ZM7.86005 6.25044H16.82C16.69 5.91044 16.48 5.60045 16.2 5.32045L14.44 3.54045C13.37 2.48045 11.62 2.48045 10.54 3.54045L7.86005 6.25044Z"
          fill={fill || color || "none"}
        />
        <path
          d="M22 17.25H19C17.48 17.25 16.25 16.02 16.25 14.5C16.25 12.98 17.48 11.75 19 11.75H22C22.41 11.75 22.75 12.09 22.75 12.5C22.75 12.91 22.41 13.25 22 13.25H19C18.31 13.25 17.75 13.81 17.75 14.5C17.75 15.19 18.31 15.75 19 15.75H22C22.41 15.75 22.75 16.09 22.75 16.5C22.75 16.91 22.41 17.25 22 17.25Z"
          fill={fill || color || "none"}
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_169676">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const ClinicLogo = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_7652)">
        <path
          d="M22 22.75H2C1.59 22.75 1.25 22.41 1.25 22C1.25 21.59 1.59 21.25 2 21.25H22C22.41 21.25 22.75 21.59 22.75 22C22.75 22.41 22.41 22.75 22 22.75Z"
          fill={fill || color || "none"}
        />
        <path
          d="M21 22.75H3C2.59 22.75 2.25 22.41 2.25 22V6C2.25 2.98 3.98 1.25 7 1.25H17C20.02 1.25 21.75 2.98 21.75 6V22C21.75 22.41 21.41 22.75 21 22.75ZM3.75 21.25H20.25V6C20.25 3.78 19.22 2.75 17 2.75H7C4.78 2.75 3.75 3.78 3.75 6V21.25Z"
          fill={fill || color || "none"}
        />
        <path
          d="M10 17.25H7C6.59 17.25 6.25 16.91 6.25 16.5C6.25 16.09 6.59 15.75 7 15.75H10C10.41 15.75 10.75 16.09 10.75 16.5C10.75 16.91 10.41 17.25 10 17.25Z"
          fill={fill || color || "none"}
        />
        <path
          d="M17 17.25H14C13.59 17.25 13.25 16.91 13.25 16.5C13.25 16.09 13.59 15.75 14 15.75H17C17.41 15.75 17.75 16.09 17.75 16.5C17.75 16.91 17.41 17.25 17 17.25Z"
          fill={fill || color || "none"}
        />
        <path
          d="M10 12.75H7C6.59 12.75 6.25 12.41 6.25 12C6.25 11.59 6.59 11.25 7 11.25H10C10.41 11.25 10.75 11.59 10.75 12C10.75 12.41 10.41 12.75 10 12.75Z"
          fill={fill || color || "none"}
        />
        <path
          d="M17 12.75H14C13.59 12.75 13.25 12.41 13.25 12C13.25 11.59 13.59 11.25 14 11.25H17C17.41 11.25 17.75 11.59 17.75 12C17.75 12.41 17.41 12.75 17 12.75Z"
          fill={fill || color || "none"}
        />
        <path
          d="M10 8.25H7C6.59 8.25 6.25 7.91 6.25 7.5C6.25 7.09 6.59 6.75 7 6.75H10C10.41 6.75 10.75 7.09 10.75 7.5C10.75 7.91 10.41 8.25 10 8.25Z"
          fill={fill || color || "none"}
        />
        <path
          d="M17 8.25H14C13.59 8.25 13.25 7.91 13.25 7.5C13.25 7.09 13.59 6.75 14 6.75H17C17.41 6.75 17.75 7.09 17.75 7.5C17.75 7.91 17.41 8.25 17 8.25Z"
          fill={fill || color || "none"}
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_7652">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const NotificationCircleLogo = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_7474)">
        <path
          d="M19 8.75C16.93 8.75 15.25 7.07 15.25 5C15.25 2.93 16.93 1.25 19 1.25C21.07 1.25 22.75 2.93 22.75 5C22.75 7.07 21.07 8.75 19 8.75ZM19 2.75C17.76 2.75 16.75 3.76 16.75 5C16.75 6.24 17.76 7.25 19 7.25C20.24 7.25 21.25 6.24 21.25 5C21.25 3.76 20.24 2.75 19 2.75Z"
          fill={fill || color || "none"}
        />
        <path
          d="M12 22.75C6.07 22.75 1.25 17.93 1.25 12C1.25 6.07 6.07 1.25 12 1.25C12.73 1.25 13.46 1.32 14.17 1.47C14.58 1.55 14.84 1.95 14.75 2.36C14.67 2.77 14.27 3.03 13.87 2.94C13.26 2.81 12.63 2.75 12 2.75C6.9 2.75 2.75 6.9 2.75 12C2.75 17.1 6.9 21.25 12 21.25C17.1 21.25 21.25 17.1 21.25 12C21.25 11.38 21.19 10.76 21.07 10.16C20.99 9.75 21.25 9.36 21.66 9.28C22.07 9.19 22.46 9.46 22.54 9.87C22.68 10.57 22.75 11.29 22.75 12.01C22.75 17.93 17.93 22.75 12 22.75Z"
          fill={fill || color || "none"}
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_7474">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const MonitorLogo = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_7588)">
        <path
          d="M17.56 17.97H6.44C2.46 17.97 1.25 16.76 1.25 12.78V6.44C1.25 2.46 2.46 1.25 6.44 1.25H17.55C21.53 1.25 22.74 2.46 22.74 6.44V12.77C22.75 16.76 21.54 17.97 17.56 17.97ZM6.44 2.75C3.3 2.75 2.75 3.3 2.75 6.44V12.77C2.75 15.91 3.3 16.46 6.44 16.46H17.55C20.69 16.46 21.24 15.91 21.24 12.77V6.44C21.24 3.3 20.69 2.75 17.55 2.75H6.44Z"
          fill={fill || color || "none"}
        />
        <path
          d="M12 22.7507C11.59 22.7507 11.25 22.4107 11.25 22.0007V17.2207C11.25 16.8107 11.59 16.4707 12 16.4707C12.41 16.4707 12.75 16.8107 12.75 17.2207V22.0007C12.75 22.4107 12.41 22.7507 12 22.7507Z"
          fill={fill || color || "none"}
        />
        <path
          d="M22 13.75H2C1.59 13.75 1.25 13.41 1.25 13C1.25 12.59 1.59 12.25 2 12.25H22C22.41 12.25 22.75 12.59 22.75 13C22.75 13.41 22.41 13.75 22 13.75Z"
          fill={fill || color || "none"}
        />
        <path
          d="M16.5 22.75H7.5C7.09 22.75 6.75 22.41 6.75 22C6.75 21.59 7.09 21.25 7.5 21.25H16.5C16.91 21.25 17.25 21.59 17.25 22C17.25 22.41 16.91 22.75 16.5 22.75Z"
          fill={fill || color || "none"}
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_7588">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const CalenderIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_7534)">
        <path
          d="M8 5.75C7.59 5.75 7.25 5.41 7.25 5V2C7.25 1.59 7.59 1.25 8 1.25C8.41 1.25 8.75 1.59 8.75 2V5C8.75 5.41 8.41 5.75 8 5.75Z"
          fill={fill || color || "none"}
          stroke={stroke || color || "currentColor"}
          strokeWidth={2}
        />
        <path
          d="M16 5.75C15.59 5.75 15.25 5.41 15.25 5V2C15.25 1.59 15.59 1.25 16 1.25C16.41 1.25 16.75 1.59 16.75 2V5C16.75 5.41 16.41 5.75 16 5.75Z"
          fill={fill || color || "none"}
          stroke={stroke || color || "currentColor"}
          strokeWidth={1.5}
        />
        <path
          d="M20.5 9.83984H3.5C3.09 9.83984 2.75 9.49984 2.75 9.08984C2.75 8.67984 3.09 8.33984 3.5 8.33984H20.5C20.91 8.33984 21.25 8.67984 21.25 9.08984C21.25 9.49984 20.91 9.83984 20.5 9.83984Z"
          fill={fill || color || "none"}
          stroke={stroke || color || "currentColor"}
          strokeWidth={1.5}
        />
        <path
          d="M16 22.75H8C4.35 22.75 2.25 20.65 2.25 17V8.5C2.25 4.85 4.35 2.75 8 2.75H16C19.65 2.75 21.75 4.85 21.75 8.5V17C21.75 20.65 19.65 22.75 16 22.75ZM8 4.25C5.14 4.25 3.75 5.64 3.75 8.5V17C3.75 19.86 5.14 21.25 8 21.25H16C18.86 21.25 20.25 19.86 20.25 17V8.5C20.25 5.64 18.86 4.25 16 4.25H8Z"
          fill={fill || color || "none"}
          stroke={stroke || color || "currentColor"}
          strokeWidth={1.5}
        />
        <path
          d="M8.5 14.5C8.37 14.5 8.24 14.47 8.12 14.42C8 14.37 7.89001 14.3 7.79001 14.21C7.70001 14.11 7.62999 14 7.57999 13.88C7.52999 13.76 7.5 13.63 7.5 13.5C7.5 13.24 7.61001 12.98 7.79001 12.79C7.89001 12.7 8 12.63 8.12 12.58C8.3 12.5 8.50001 12.48 8.70001 12.52C8.76001 12.53 8.82 12.55 8.88 12.58C8.94 12.6 9 12.63 9.06 12.67C9.11 12.71 9.15999 12.75 9.20999 12.79C9.24999 12.84 9.29999 12.89 9.32999 12.94C9.36999 13 9.40001 13.06 9.42001 13.12C9.45001 13.18 9.47001 13.24 9.48001 13.3C9.49001 13.37 9.5 13.43 9.5 13.5C9.5 13.76 9.38999 14.02 9.20999 14.21C9.01999 14.39 8.76 14.5 8.5 14.5Z"
          fill={fill || color || "none"}
          stroke={stroke || color || "currentColor"}
          strokeWidth={1.5}
        />
        <path
          d="M12 14.5008C11.74 14.5008 11.48 14.3908 11.29 14.2108C11.25 14.1608 11.21 14.1108 11.17 14.0608C11.13 14.0008 11.1 13.9409 11.08 13.8809C11.05 13.8209 11.03 13.7609 11.02 13.7009C11.01 13.6309 11 13.5708 11 13.5008C11 13.3708 11.03 13.2408 11.08 13.1208C11.13 13.0008 11.2 12.8909 11.29 12.7909C11.57 12.5109 12.02 12.4208 12.38 12.5808C12.51 12.6308 12.61 12.7009 12.71 12.7909C12.89 12.9809 13 13.2408 13 13.5008C13 13.5708 12.99 13.6309 12.98 13.7009C12.97 13.7609 12.95 13.8209 12.92 13.8809C12.9 13.9409 12.87 14.0008 12.83 14.0608C12.79 14.1108 12.75 14.1608 12.71 14.2108C12.61 14.3008 12.51 14.3709 12.38 14.4209C12.26 14.4709 12.13 14.5008 12 14.5008Z"
          fill={fill || color || "none"}
          stroke={stroke || color || "currentColor"}
          strokeWidth={1.5}
        />
        <path
          d="M8.5 18.0008C8.37 18.0008 8.24 17.9709 8.12 17.9209C8 17.8709 7.89001 17.8008 7.79001 17.7108C7.70001 17.6108 7.62999 17.5109 7.57999 17.3809C7.52999 17.2609 7.5 17.1308 7.5 17.0008C7.5 16.7408 7.61001 16.4809 7.79001 16.2909C7.89001 16.2009 8 16.1308 8.12 16.0808C8.49 15.9208 8.92999 16.0109 9.20999 16.2909C9.24999 16.3409 9.29999 16.3909 9.32999 16.4409C9.36999 16.5009 9.40001 16.5608 9.42001 16.6208C9.45001 16.6808 9.47001 16.7408 9.48001 16.8108C9.49001 16.8708 9.5 16.9408 9.5 17.0008C9.5 17.2608 9.38999 17.5208 9.20999 17.7108C9.01999 17.8908 8.76 18.0008 8.5 18.0008Z"
          fill={fill || color || "none"}
          stroke={stroke || color || "currentColor"}
          strokeWidth={1.5}
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_7534">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const NotificationIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_9911)">
        <path
          d="M12 6.43945V9.76945"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
        />
        <path
          d="M12.02 2C8.34002 2 5.36002 4.98 5.36002 8.66V10.76C5.36002 11.44 5.08002 12.46 4.73002 13.04L3.46002 15.16C2.68002 16.47 3.22002 17.93 4.66002 18.41C9.44002 20 14.61 20 19.39 18.41C20.74 17.96 21.32 16.38 20.59 15.16L19.32 13.04C18.97 12.46 18.69 11.43 18.69 10.76V8.66C18.68 5 15.68 2 12.02 2Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
        />
        <path
          d="M15.33 18.8203C15.33 20.6503 13.83 22.1503 12 22.1503C11.09 22.1503 10.25 21.7703 9.65004 21.1703C9.05004 20.5703 8.67004 19.7303 8.67004 18.8203"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_9911">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const ProfileAddIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_3111_32751)">
        <path
          d="M18.5 19.5H14.5"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M16.5 21.5V17.5"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M12.1601 10.87C12.0601 10.86 11.9401 10.86 11.8301 10.87C9.4501 10.79 7.5601 8.84 7.5601 6.44C7.5501 3.99 9.5401 2 11.9901 2C14.4401 2 16.4301 3.99 16.4301 6.44C16.4301 8.84 14.5301 10.79 12.1601 10.87Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M11.99 21.8097C10.17 21.8097 8.36004 21.3497 6.98004 20.4297C4.56004 18.8097 4.56004 16.1697 6.98004 14.5597C9.73004 12.7197 14.24 12.7197 16.99 14.5597"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_3111_32751">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const UserCircleAddIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_3111_32748)">
        <path
          d="M11.4599 13.7303C13.0118 13.7303 14.2699 12.4723 14.2699 10.9203C14.2699 9.36843 13.0118 8.11035 11.4599 8.11035C9.90798 8.11035 8.6499 9.36843 8.6499 10.9203C8.6499 12.4723 9.90798 13.7303 11.4599 13.7303Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M16.65 20.2007C16.65 17.8707 14.33 15.9707 11.46 15.9707C8.59002 15.9707 6.27002 17.8607 6.27002 20.2007"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M21 12.5C21 17.75 16.75 22 11.5 22C6.25 22 2 17.75 2 12.5C2 7.25 6.25 3 11.5 3C12.81 3 14.06 3.25999 15.2 3.73999C15.07 4.13999 15 4.56 15 5C15 5.75 15.21 6.46 15.58 7.06C15.78 7.4 16.04 7.70997 16.34 7.96997C17.04 8.60997 17.97 9 19 9C19.44 9 19.86 8.92998 20.25 8.78998C20.73 9.92998 21 11.19 21 12.5Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M23 5C23 5.32 22.96 5.62999 22.88 5.92999C22.79 6.32999 22.63 6.72 22.42 7.06C21.94 7.87 21.17 8.49998 20.25 8.78998C19.86 8.92998 19.44 9 19 9C17.97 9 17.04 8.60997 16.34 7.96997C16.04 7.70997 15.78 7.4 15.58 7.06C15.21 6.46 15 5.75 15 5C15 4.56 15.07 4.13999 15.2 3.73999C15.39 3.15999 15.71 2.64002 16.13 2.21002C16.86 1.46002 17.88 1 19 1C20.18 1 21.25 1.51002 21.97 2.33002C22.61 3.04002 23 3.98 23 5Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M20.4898 4.97949H17.5098"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M19 3.51953V6.50952"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_3111_32748">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const UserTagIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_3111_32744)">
        <path
          d="M18 18.8597H17.24C16.44 18.8597 15.68 19.1697 15.12 19.7297L13.41 21.4197C12.63 22.1897 11.36 22.1897 10.58 21.4197L8.87 19.7297C8.31 19.1697 7.54 18.8597 6.75 18.8597H6C4.34 18.8597 3 17.5298 3 15.8898V4.97974C3 3.33974 4.34 2.00977 6 2.00977H18C19.66 2.00977 21 3.33974 21 4.97974V15.8898C21 17.5198 19.66 18.8597 18 18.8597Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M11.9999 9.99982C13.2868 9.99982 14.33 8.95662 14.33 7.6698C14.33 6.38298 13.2868 5.33984 11.9999 5.33984C10.7131 5.33984 9.66992 6.38298 9.66992 7.6698C9.66992 8.95662 10.7131 9.99982 11.9999 9.99982Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M16 15.6594C16 13.8594 14.21 12.3994 12 12.3994C9.79 12.3994 8 13.8594 8 15.6594"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_3111_32744">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const ProfileIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_3111_32756)">
        <path
          d="M12.1601 10.87C12.0601 10.86 11.9401 10.86 11.8301 10.87C9.45006 10.79 7.56006 8.84 7.56006 6.44C7.56006 3.99 9.54006 2 12.0001 2C14.4501 2 16.4401 3.99 16.4401 6.44C16.4301 8.84 14.5401 10.79 12.1601 10.87Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M7.16021 14.56C4.74021 16.18 4.74021 18.82 7.16021 20.43C9.91021 22.27 14.4202 22.27 17.1702 20.43C19.5902 18.81 19.5902 16.17 17.1702 14.56C14.4302 12.73 9.92021 12.73 7.16021 14.56Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_3111_32756">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const BillListIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "white" || "none"}
    >
      <g clip-path="url(#clip0_4418_9703)">
        <path
          d="M3.67004 2.5V14.47C3.67004 15.45 4.13004 16.38 4.92004 16.97L10.13 20.87C11.24 21.7 12.77 21.7 13.88 20.87L19.09 16.97C19.88 16.38 20.34 15.45 20.34 14.47V2.5H3.67004Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="2.5"
          stroke-miterlimit="10"
        />
        <path
          d="M2 2.5H22"
          stroke={stroke || color || "currentColor"}
          stroke-width="2.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
        />
        <path
          d="M8 8H16"
          stroke={stroke || color || "currentColor"}
          stroke-width="2.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M8 13H16"
          stroke={stroke || color || "currentColor"}
          stroke-width="2.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_9703">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const ChartIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "white" || "none"}
    >
      <g clip-path="url(#clip0_4418_7622)">
        <path
          d="M7 14.6905C6.59 14.6905 6.25 14.3505 6.25 13.9405V10.7305C6.25 10.3205 6.59 9.98047 7 9.98047C7.41 9.98047 7.75 10.3205 7.75 10.7305V13.9405C7.75 14.3605 7.41 14.6905 7 14.6905Z"
          fill={fill || color || "none"}
          stroke={stroke || color || "currentColor"}
          strokeWidth={1.5}
        />
        <path
          d="M12 16.43C11.59 16.43 11.25 16.09 11.25 15.68V9C11.25 8.59 11.59 8.25 12 8.25C12.41 8.25 12.75 8.59 12.75 9V15.68C12.75 16.09 12.41 16.43 12 16.43Z"
          fill={fill || color || "none"}
          stroke={stroke || color || "currentColor"}
          strokeWidth={1.5}
        />
        <path
          d="M17 14.6905C16.59 14.6905 16.25 14.3505 16.25 13.9405V10.7305C16.25 10.3205 16.59 9.98047 17 9.98047C17.41 9.98047 17.75 10.3205 17.75 10.7305V13.9405C17.75 14.3605 17.41 14.6905 17 14.6905Z"
          fill={fill || color || "none"}
          stroke={stroke || color || "currentColor"}
          strokeWidth={1.5}
        />
        <path
          d="M15 22.75H9C3.57 22.75 1.25 20.43 1.25 15V9C1.25 3.57 3.57 1.25 9 1.25H15C20.43 1.25 22.75 3.57 22.75 9V15C22.75 20.43 20.43 22.75 15 22.75ZM9 2.75C4.39 2.75 2.75 4.39 2.75 9V15C2.75 19.61 4.39 21.25 9 21.25H15C19.61 21.25 21.25 19.61 21.25 15V9C21.25 4.39 19.61 2.75 15 2.75H9Z"
          fill={fill || color || "none"}
          stroke={stroke || color || "currentColor"}
          strokeWidth={1.5}
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_7622">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const MessageIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "white" || "none"}
    >
      <g clip-path="url(#clip0_4418_6958)">
        <path
          d="M12 22.81C11.31 22.81 10.66 22.46 10.2 21.85L8.7 19.85C8.67 19.81 8.55 19.76 8.5 19.75H8C3.83 19.75 1.25 18.62 1.25 13V8C1.25 3.58 3.58 1.25 8 1.25H16C20.42 1.25 22.75 3.58 22.75 8V13C22.75 17.42 20.42 19.75 16 19.75H15.5C15.42 19.75 15.35 19.79 15.3 19.85L13.8 21.85C13.34 22.46 12.69 22.81 12 22.81ZM8 2.75C4.42 2.75 2.75 4.42 2.75 8V13C2.75 17.52 4.3 18.25 8 18.25H8.5C9.01 18.25 9.59 18.54 9.9 18.95L11.4 20.95C11.75 21.41 12.25 21.41 12.6 20.95L14.1 18.95C14.43 18.51 14.95 18.25 15.5 18.25H16C19.58 18.25 21.25 16.58 21.25 13V8C21.25 4.42 19.58 2.75 16 2.75H8Z"
          fill={fill || color || "none"}
          stroke={stroke || color || "currentColor"}
          strokeWidth={1.5}
        />
        <path
          d="M12 12C11.44 12 11 11.55 11 11C11 10.45 11.45 10 12 10C12.55 10 13 10.45 13 11C13 11.55 12.56 12 12 12Z"
          fill={fill || color || "none"}
          stroke={stroke || color || "currentColor"}
          strokeWidth={1.5}
        />
        <path
          d="M16 12C15.44 12 15 11.55 15 11C15 10.45 15.45 10 16 10C16.55 10 17 10.45 17 11C17 11.55 16.56 12 16 12Z"
          fill={fill || color || "none"}
          stroke={stroke || color || "currentColor"}
          strokeWidth={1.5}
        />
        <path
          d="M8 12C7.44 12 7 11.55 7 11C7 10.45 7.45 10 8 10C8.55 10 9 10.45 9 11C9 11.55 8.56 12 8 12Z"
          fill={fill || color || "none"}
          stroke={stroke || color || "currentColor"}
          strokeWidth={1.5}
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_6958">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};

export const CalendarTickIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "white" || "none"}
    >
      <g clip-path="url(#clip0_4418_7533)">
        <path
          d="M8 5.75C7.59 5.75 7.25 5.41 7.25 5V2C7.25 1.59 7.59 1.25 8 1.25C8.41 1.25 8.75 1.59 8.75 2V5C8.75 5.41 8.41 5.75 8 5.75Z"
          fill={fill || color || "white" || "none"}
        />
        <path
          d="M16 5.75C15.59 5.75 15.25 5.41 15.25 5V2C15.25 1.59 15.59 1.25 16 1.25C16.41 1.25 16.75 1.59 16.75 2V5C16.75 5.41 16.41 5.75 16 5.75Z"
          fill={fill || color || "white" || "none"}
        />
        <path
          d="M8.5 14.4992C8.24 14.4992 7.98 14.3892 7.79 14.2092C7.61 14.0192 7.5 13.7692 7.5 13.4992C7.5 13.3692 7.53 13.2392 7.58 13.1192C7.63 12.9992 7.7 12.8892 7.79 12.7892C8.16 12.4192 8.83 12.4192 9.21 12.7892C9.39 12.9792 9.5 13.2392 9.5 13.4992C9.5 13.5592 9.49 13.6292 9.48 13.6992C9.47 13.7592 9.45 13.8192 9.42 13.8792C9.4 13.9392 9.37 13.9992 9.33 14.0592C9.29 14.1092 9.25 14.1592 9.21 14.2092C9.02 14.3892 8.76 14.4992 8.5 14.4992Z"
          fill={fill || color || "white" || "none"}
        />
        <path
          d="M12 14.5003C11.87 14.5003 11.74 14.4703 11.62 14.4203C11.49 14.3703 11.39 14.3003 11.29 14.2103C11.11 14.0203 11 13.7703 11 13.5003C11 13.3703 11.03 13.2403 11.08 13.1203C11.13 13.0003 11.2 12.8903 11.29 12.7903C11.39 12.7003 11.49 12.6303 11.62 12.5803C11.99 12.4303 12.43 12.5103 12.71 12.7903C12.89 12.9803 13 13.2403 13 13.5003C13 13.5603 12.99 13.6303 12.98 13.7003C12.97 13.7603 12.95 13.8203 12.92 13.8803C12.9 13.9403 12.87 14.0003 12.83 14.0603C12.8 14.1103 12.75 14.1603 12.71 14.2103C12.52 14.3903 12.26 14.5003 12 14.5003Z"
          fill={fill || color || "white" || "none"}
        />
        <path
          d="M8.5 18.0008C8.37 18.0008 8.24 17.9708 8.12 17.9208C7.99 17.8708 7.88 17.8008 7.79 17.7108C7.7 17.6208 7.63 17.5108 7.58 17.3808C7.53 17.2608 7.5 17.1308 7.5 17.0008C7.5 16.8708 7.53 16.7408 7.58 16.6208C7.63 16.4908 7.7 16.3808 7.79 16.2908C7.88 16.2008 7.99 16.1307 8.12 16.0807C8.36 15.9807 8.64 15.9707 8.88 16.0807C9.01 16.1307 9.12 16.2008 9.21 16.2908C9.3 16.3808 9.37 16.4908 9.42 16.6208C9.47 16.7408 9.5 16.8708 9.5 17.0008C9.5 17.1308 9.47 17.2608 9.42 17.3808C9.37 17.5108 9.3 17.6208 9.21 17.7108C9.12 17.8008 9.01 17.8708 8.88 17.9208C8.76 17.9708 8.63 18.0008 8.5 18.0008Z"
          fill={fill || color || "white" || "none"}
        />
        <path
          d="M20.5 9.83984H3.5C3.09 9.83984 2.75 9.49984 2.75 9.08984C2.75 8.67984 3.09 8.33984 3.5 8.33984H20.5C20.91 8.33984 21.25 8.67984 21.25 9.08984C21.25 9.49984 20.91 9.83984 20.5 9.83984Z"
          fill={fill || color || "white" || "none"}
        />
        <path
          d="M18 23.75C16.83 23.75 15.72 23.33 14.87 22.56C14.51 22.26 14.19 21.88 13.93 21.44C13.49 20.72 13.25 19.87 13.25 19C13.25 16.38 15.38 14.25 18 14.25C19.36 14.25 20.66 14.84 21.56 15.86C22.33 16.74 22.75 17.85 22.75 19C22.75 19.87 22.51 20.72 22.06 21.45C21.22 22.87 19.66 23.75 18 23.75ZM18 15.75C16.21 15.75 14.75 17.21 14.75 19C14.75 19.59 14.91 20.17 15.22 20.67C15.39 20.97 15.61 21.22 15.85 21.43C16.45 21.97 17.2 22.25 18 22.25C19.15 22.25 20.19 21.66 20.78 20.68C21.09 20.17 21.25 19.6 21.25 19C21.25 18.22 20.96 17.46 20.44 16.85C19.82 16.15 18.93 15.75 18 15.75Z"
          fill={fill || color || "white" || "none"}
        />
        <path
          d="M17.4299 20.7396C17.2399 20.7396 17.0499 20.6695 16.8999 20.5195L15.9099 19.5296C15.6199 19.2396 15.6199 18.7596 15.9099 18.4696C16.1999 18.1796 16.6799 18.1796 16.9699 18.4696L17.4499 18.9496L19.0499 17.4696C19.3499 17.1896 19.8299 17.2096 20.1099 17.5096C20.3899 17.8096 20.3699 18.2896 20.0699 18.5696L17.9399 20.5396C17.7899 20.6696 17.6099 20.7396 17.4299 20.7396Z"
          fill={fill || color || "white" || "none"}
        />
        <path
          d="M15.37 22.75H8C4.35 22.75 2.25 20.65 2.25 17V8.5C2.25 4.85 4.35 2.75 8 2.75H16C19.65 2.75 21.75 4.85 21.75 8.5V16.36C21.75 16.67 21.56 16.95 21.26 17.06C20.97 17.17 20.64 17.09 20.43 16.85C19.81 16.15 18.92 15.75 17.99 15.75C16.2 15.75 14.74 17.21 14.74 19C14.74 19.59 14.9 20.17 15.21 20.67C15.38 20.97 15.6 21.22 15.84 21.43C16.08 21.63 16.17 21.96 16.06 22.26C15.97 22.55 15.69 22.75 15.37 22.75ZM8 4.25C5.14 4.25 3.75 5.64 3.75 8.5V17C3.75 19.86 5.14 21.25 8 21.25H13.82C13.45 20.57 13.25 19.8 13.25 19C13.25 16.38 15.38 14.25 18 14.25C18.79 14.25 19.57 14.45 20.25 14.82V8.5C20.25 5.64 18.86 4.25 16 4.25H8Z"
          fill={fill || color || "white" || "none"}
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_7533">
          <rect
            width="24"
            height="24"
            fill={fill || color || "white" || "none"}
          />
        </clipPath>
      </defs>
    </svg>
  );
};
export const PhoneIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "white" || "none"}
    >
      <g clip-path="url(#clip0_4418_7552)">
        <path
          d="M15 22.75H9C4.59 22.75 3.25 21.41 3.25 17V7C3.25 2.59 4.59 1.25 9 1.25H15C19.41 1.25 20.75 2.59 20.75 7V17C20.75 21.41 19.41 22.75 15 22.75ZM9 2.75C5.42 2.75 4.75 3.43 4.75 7V17C4.75 20.57 5.42 21.25 9 21.25H15C18.58 21.25 19.25 20.57 19.25 17V7C19.25 3.43 18.58 2.75 15 2.75H9Z"
          fill={fill || color || "white" || "none"}
        />
        <path
          d="M14 6.25H10C9.59 6.25 9.25 5.91 9.25 5.5C9.25 5.09 9.59 4.75 10 4.75H14C14.41 4.75 14.75 5.09 14.75 5.5C14.75 5.91 14.41 6.25 14 6.25Z"
          fill={fill || color || "white" || "none"}
        />
        <path
          d="M12 19.8598C10.73 19.8598 9.69995 18.8298 9.69995 17.5598C9.69995 16.2898 10.73 15.2598 12 15.2598C13.27 15.2598 14.3 16.2898 14.3 17.5598C14.3 18.8298 13.27 19.8598 12 19.8598ZM12 16.7498C11.56 16.7498 11.2 17.1098 11.2 17.5498C11.2 17.9898 11.56 18.3498 12 18.3498C12.44 18.3498 12.8 17.9898 12.8 17.5498C12.8 17.1098 12.44 16.7498 12 16.7498Z"
          fill={fill || color || "white" || "none"}
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_7552">
          <rect
            width="24"
            height="24"
            fill={fill || color || "white" || "none"}
          />
        </clipPath>
      </defs>
    </svg>
  );
};
export const ExportIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <path
        d="M16.44 8.90039C20.04 9.21039 21.51 11.0604 21.51 15.1104V15.2404C21.51 19.7104 19.72 21.5004 15.25 21.5004H8.73998C4.26998 21.5004 2.47998 19.7104 2.47998 15.2404V15.1104C2.47998 11.0904 3.92998 9.24039 7.46998 8.91039"
        stroke={stroke || color || "currentColor"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M12 15.0001V3.62012"
        stroke={stroke || color || "currentColor"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M15.3499 5.85L11.9999 2.5L8.6499 5.85"
        stroke={stroke || color || "currentColor"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};
export const DollarCircleIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_169854)">
        <path
          d="M8.67188 14.3298C8.67188 15.6198 9.66188 16.6598 10.8919 16.6598H13.4019C14.4719 16.6598 15.3419 15.7498 15.3419 14.6298C15.3419 13.4098 14.8119 12.9798 14.0219 12.6998L9.99187 11.2998C9.20187 11.0198 8.67188 10.5898 8.67188 9.36984C8.67188 8.24984 9.54187 7.33984 10.6119 7.33984H13.1219C14.3519 7.33984 15.3419 8.37984 15.3419 9.66984"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M12 6V18"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_169854">
          <rect
            width="24"
            height="24"
            fill={fill || color || "white" || "none"}
          />
        </clipPath>
      </defs>
    </svg>
  );
};
export const MoneyReceiveIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_169834)">
        <path
          d="M9.5 13.7502C9.5 14.7202 10.25 15.5002 11.17 15.5002H13.05C13.85 15.5002 14.5 14.8202 14.5 13.9702C14.5 13.0602 14.1 12.7302 13.51 12.5202L10.5 11.4702C9.91 11.2602 9.51001 10.9402 9.51001 10.0202C9.51001 9.18023 10.16 8.49023 10.96 8.49023H12.84C13.76 8.49023 14.51 9.27023 14.51 10.2402"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M12 7.5V16.5"
          stroke={fill || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M22 12C22 17.52 17.52 22 12 22C6.48 22 2 17.52 2 12C2 6.48 6.48 2 12 2"
          stroke={fill || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M17 3V7H21"
          stroke={fill || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M22 2L17 7"
          stroke={fill || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_169834">
          <rect
            width="24"
            height="24"
            fill={fill || color || "white" || "none"}
          />
        </clipPath>
      </defs>
    </svg>
  );
};
export const CardIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_169691)">
        <path
          d="M22 9.25H2C1.59 9.25 1.25 8.91 1.25 8.5C1.25 8.09 1.59 7.75 2 7.75H22C22.41 7.75 22.75 8.09 22.75 8.5C22.75 8.91 22.41 9.25 22 9.25Z"
          fill={fill || color || "white" || "none"}
        />
        <path
          d="M8 17.25H6C5.59 17.25 5.25 16.91 5.25 16.5C5.25 16.09 5.59 15.75 6 15.75H8C8.41 15.75 8.75 16.09 8.75 16.5C8.75 16.91 8.41 17.25 8 17.25Z"
          fill={fill || color || "white" || "none"}
        />
        <path
          d="M14.5 17.25H10.5C10.09 17.25 9.75 16.91 9.75 16.5C9.75 16.09 10.09 15.75 10.5 15.75H14.5C14.91 15.75 15.25 16.09 15.25 16.5C15.25 16.91 14.91 17.25 14.5 17.25Z"
          fill={fill || color || "white" || "none"}
        />
        <path
          d="M17.56 21.25H6.44C2.46 21.25 1.25 20.05 1.25 16.11V7.89C1.25 3.95 2.46 2.75 6.44 2.75H17.55C21.53 2.75 22.74 3.95 22.74 7.89V16.1C22.75 20.05 21.54 21.25 17.56 21.25ZM6.44 4.25C3.3 4.25 2.75 4.79 2.75 7.89V16.1C2.75 19.2 3.3 19.74 6.44 19.74H17.55C20.69 19.74 21.24 19.2 21.24 16.1V7.89C21.24 4.79 20.69 4.25 17.55 4.25H6.44Z"
          fill={fill || color || "white" || "none"}
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_169691">
          <rect width="24" height="24" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};
export const ReceipetItemIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_169789)">
        <path
          d="M22 6V8.42C22 10 21 11 19.42 11H16V4.01C16 2.9 16.91 2 18.02 2C19.11 2.01 20.11 2.45 20.83 3.17C21.55 3.9 22 4.9 22 6Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M2 7V21C2 21.83 2.94 22.3 3.6 21.8L5.31 20.52C5.71 20.22 6.27 20.26 6.63 20.62L8.29 22.29C8.68 22.68 9.32 22.68 9.71 22.29L11.39 20.61C11.74 20.26 12.3 20.22 12.69 20.52L14.4 21.8C15.06 22.29 16 21.82 16 21V4C16 2.9 16.9 2 18 2H7H6C3 2 2 3.79 2 6V7Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M9 13.0098H12"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M9 9.00977H12"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M5.99561 13H6.00459"
          stroke={stroke || color || "currentColor"}
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M5.99561 9H6.00459"
          stroke={stroke || color || "currentColor"}
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_169789">
          <rect
            width="24"
            height="24"
            fill={fill || color || "white" || "none"}
          />
        </clipPath>
      </defs>
    </svg>
  );
};
export const HouseIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_10097)">
        <path
          d="M2 22H22"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M2.94995 21.9993L2.99995 9.96926C2.99995 9.35926 3.28995 8.77931 3.76995 8.39931L10.77 2.9493C11.49 2.3893 12.4999 2.3893 13.2299 2.9493L20.23 8.3893C20.72 8.7693 21 9.34926 21 9.96926V21.9993"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linejoin="round"
        />
        <path
          d="M13 17H11C10.17 17 9.5 17.67 9.5 18.5V22H14.5V18.5C14.5 17.67 13.83 17 13 17Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linejoin="round"
        />
        <path
          d="M9.5 13.75H7.5C6.95 13.75 6.5 13.3 6.5 12.75V11.25C6.5 10.7 6.95 10.25 7.5 10.25H9.5C10.05 10.25 10.5 10.7 10.5 11.25V12.75C10.5 13.3 10.05 13.75 9.5 13.75Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linejoin="round"
        />
        <path
          d="M16.5 13.75H14.5C13.95 13.75 13.5 13.3 13.5 12.75V11.25C13.5 10.7 13.95 10.25 14.5 10.25H16.5C17.05 10.25 17.5 10.7 17.5 11.25V12.75C17.5 13.3 17.05 13.75 16.5 13.75Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linejoin="round"
        />
        <path
          d="M18.9999 7L18.9699 4H14.5699"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_10097">
          <rect
            width="24"
            height="24"
            fill={fill || color || "white" || "none"}
          />
        </clipPath>
      </defs>
    </svg>
  );
};
export const Edit2Icon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_9713)">
        <path
          d="M11 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22H15C20 22 22 20 22 15V13"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M16.04 3.01928L8.16 10.8993C7.86 11.1993 7.56 11.7893 7.5 12.2193L7.07 15.2293C6.91 16.3193 7.68 17.0793 8.77 16.9293L11.78 16.4993C12.2 16.4393 12.79 16.1393 13.1 15.8393L20.98 7.95928C22.34 6.59928 22.98 5.01928 20.98 3.01928C18.98 1.01928 17.4 1.65928 16.04 3.01928Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M14.91 4.15039C15.58 6.54039 17.45 8.41039 19.85 9.09039"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_9713">
          <rect
            width="24"
            height="24"
            fill={fill || color || "white" || "none"}
          />
        </clipPath>
      </defs>
    </svg>
  );
};
export const NotificationCircleIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_9916)">
        <path
          d="M19 8C20.6569 8 22 6.65685 22 5C22 3.34315 20.6569 2 19 2C17.3431 2 16 3.34315 16 5C16 6.65685 17.3431 8 19 8Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M14.02 2.2C13.36 2.07 12.69 2 12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 11.32 21.93 10.65 21.8 10.01"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_9916">
          <rect
            width="24"
            height="24"
            fill={fill || color || "white" || "none"}
          />
        </clipPath>
      </defs>
    </svg>
  );
};
export const SmsNotificationIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_9401)">
        <path
          d="M22 10.5V15.5C22 19 20 20.5 17 20.5H7C4 20.5 2 19 2 15.5V8.5C2 5 4 3.5 7 3.5H14"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M7 9L10.13 11.5C11.16 12.32 12.85 12.32 13.88 11.5L15.06 10.56"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M19.5 8C20.8807 8 22 6.88071 22 5.5C22 4.11929 20.8807 3 19.5 3C18.1193 3 17 4.11929 17 5.5C17 6.88071 18.1193 8 19.5 8Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_9401">
          <rect
            width="24"
            height="24"
            fill={fill || color || "white" || "none"}
          />
        </clipPath>
      </defs>
    </svg>
  );
};
export const DataIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_9744)">
        <path
          d="M20 14C21.1046 14 22 13.1046 22 12C22 10.8954 21.1046 10 20 10C18.8954 10 18 10.8954 18 12C18 13.1046 18.8954 14 20 14Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M20 6C21.1046 6 22 5.10457 22 4C22 2.89543 21.1046 2 20 2C18.8954 2 18 2.89543 18 4C18 5.10457 18.8954 6 20 6Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M20 22C21.1046 22 22 21.1046 22 20C22 18.8954 21.1046 18 20 18C18.8954 18 18 18.8954 18 20C18 21.1046 18.8954 22 20 22Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M4 14C5.10457 14 6 13.1046 6 12C6 10.8954 5.10457 10 4 10C2.89543 10 2 10.8954 2 12C2 13.1046 2.89543 14 4 14Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M6 12H18"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M18 4H14C12 4 11 5 11 7V17C11 19 12 20 14 20H18"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_9744">
          <rect
            width="24"
            height="24"
            fill={fill || color || "white" || "none"}
          />
        </clipPath>
      </defs>
    </svg>
  );
};
export const NoteAddIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_9728)">
        <path
          d="M9.56006 18V13"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M12 15.5H7"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M8 2V5"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M16 2V5"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M15.81 3.41992C19.15 3.53992 20.84 4.76992 20.94 9.46992L21.07 15.6399C21.15 19.7599 20.2 21.8299 15.2 21.9399L9.19996 22.0599C4.19996 22.1599 3.15996 20.1199 3.07996 16.0099L2.93996 9.82992C2.83996 5.12992 4.48996 3.82992 7.80996 3.57992L15.81 3.41992Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_9728">
          <rect
            width="24"
            height="24"
            fill={fill || color || "white" || "none"}
          />
        </clipPath>
      </defs>
    </svg>
  );
};
export const StatusUpIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_10082)">
        <path
          d="M6.88 18.1501V16.0801"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
        />
        <path
          d="M12 18.1498V14.0098"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
        />
        <path
          d="M17.12 18.1497V11.9297"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
        />
        <path
          d="M17.12 5.84961L16.66 6.38961C14.11 9.36961 10.69 11.4796 6.88 12.4296"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
        />
        <path
          d="M14.1899 5.84961H17.1199V8.76961"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_10082">
          <rect
            width="24"
            height="24"
            fill={fill || color || "white" || "none"}
          />
        </clipPath>
      </defs>
    </svg>
  );
};

export const PauseIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_9272)">
        <path
          d="M10.65 19.11V4.89C10.65 3.54 10.08 3 8.64 3H5.01C3.57 3 3 3.54 3 4.89V19.11C3 20.46 3.57 21 5.01 21H8.64C10.08 21 10.65 20.46 10.65 19.11Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M21 19.11V4.89C21 3.54 20.43 3 18.99 3H15.36C13.93 3 13.35 3.54 13.35 4.89V19.11C13.35 20.46 13.92 21 15.36 21H18.99C20.43 21 21 20.46 21 19.11Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_9272">
          <rect
            width="24"
            height="24"
            fill={fill || color || "white" || "none"}
          />
        </clipPath>
      </defs>
    </svg>
  );
};
export const DocumentTextIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_9709)">
        <path
          d="M22 10V15C22 20 20 22 15 22H9C4 22 2 20 2 15V9C2 4 4 2 9 2H14"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M22 10H18C15 10 14 9 14 6V2L22 10Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M7 13H13"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M7 17H11"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_9709">
          <rect
            width="24"
            height="24"
            fill={fill || color || "white" || "none"}
          />
        </clipPath>
      </defs>
    </svg>
  );
};
export const SaveIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_9953)">
        <path
          d="M12.89 5.88086H5.10999C3.39999 5.88086 2 7.28084 2 8.99084V20.3509C2 21.8009 3.04 22.4208 4.31 21.7108L8.23999 19.5208C8.65999 19.2908 9.34 19.2908 9.75 19.5208L13.68 21.7108C14.95 22.4208 15.99 21.8009 15.99 20.3509V8.99084C16 7.28084 14.6 5.88086 12.89 5.88086Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M16 8.99084V20.3509C16 21.8009 14.96 22.4108 13.69 21.7108L9.76001 19.5208C9.34001 19.2908 8.65999 19.2908 8.23999 19.5208L4.31 21.7108C3.04 22.4108 2 21.8009 2 20.3509V8.99084C2 7.28084 3.39999 5.88086 5.10999 5.88086H12.89C14.6 5.88086 16 7.28084 16 8.99084Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M22 5.10999V16.47C22 17.92 20.96 18.53 19.69 17.83L16 15.77V8.98999C16 7.27999 14.6 5.88 12.89 5.88H8V5.10999C8 3.39999 9.39999 2 11.11 2H18.89C20.6 2 22 3.39999 22 5.10999Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_9953">
          <rect
            width="24"
            height="24"
            fill={fill || color || "white" || "none"}
          />
        </clipPath>
      </defs>
    </svg>
  );
};
export const PlayIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_9259)">
        <path
          d="M4 12.0004V8.44038C4 4.02038 7.13 2.21038 10.96 4.42038L14.05 6.20038L17.14 7.98038C20.97 10.1904 20.97 13.8104 17.14 16.0204L14.05 17.8004L10.96 19.5804C7.13 21.7904 4 19.9804 4 15.5604V12.0004Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_9259">
          <rect
            width="24"
            height="24"
            fill={fill || color || "white" || "none"}
          />
        </clipPath>
      </defs>
    </svg>
  );
};
export const SendIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_9833)">
        <path
          d="M7.40005 6.32015L15.8901 3.49015C19.7001 2.22015 21.7701 4.30015 20.5101 8.11015L17.6801 16.6002C15.7801 22.3102 12.6601 22.3102 10.7601 16.6002L9.92005 14.0802L7.40005 13.2402C1.69005 11.3402 1.69005 8.23015 7.40005 6.32015Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M10.11 13.6505L13.69 10.0605"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_9833">
          <rect
            width="24"
            height="24"
            fill={fill || color || "white" || "none"}
          />
        </clipPath>
      </defs>
    </svg>
  );
};
export const FlashIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_6172)">
        <path
          d="M6.0901 13.2809H9.1801V20.4809C9.1801 22.1609 10.0901 22.5009 11.2001 21.2409L18.7701 12.6409C19.7001 11.5909 19.3101 10.7209 17.9001 10.7209H14.8101V3.52087C14.8101 1.84087 13.9001 1.50087 12.7901 2.76087L5.2201 11.3609C4.3001 12.4209 4.6901 13.2809 6.0901 13.2809Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_6172">
          <rect
            width="24"
            height="24"
            fill={fill || color || "white" || "none"}
          />
        </clipPath>
      </defs>
    </svg>
  );
};
export const TeacherIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_9481)">
        <path
          d="M10.05 2.5293L4.03002 6.4593C2.10002 7.7193 2.10002 10.5393 4.03002 11.7993L10.05 15.7293C11.13 16.4393 12.91 16.4393 13.99 15.7293L19.98 11.7993C21.9 10.5393 21.9 7.7293 19.98 6.4693L13.99 2.5393C12.91 1.8193 11.13 1.8193 10.05 2.5293Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M5.63 13.0801L5.62 17.7701C5.62 19.0401 6.6 20.4001 7.8 20.8001L10.99 21.8601C11.54 22.0401 12.45 22.0401 13.01 21.8601L16.2 20.8001C17.4 20.4001 18.38 19.0401 18.38 17.7701V13.1301"
          stroke={stroke || color || "currentColor"}
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M21.4 15V9"
          stroke={stroke || color || "currentColor"}
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_9481">
          <rect
            width="24"
            height="24"
            fill={fill || color || "white" || "none"}
          />
        </clipPath>
      </defs>
    </svg>
  );
};
export const NoteIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_7274)">
        <path
          d="M16 22.75H8C4.98 22.75 3.25 21.02 3.25 18V8.25C3.25 5.1 4.85 3.5 8 3.5C8.41 3.5 8.75 3.84 8.75 4.25C8.75 4.65 8.91 5.03 9.19 5.31C9.47 5.59 9.85 5.75 10.25 5.75H13.75C14.58 5.75 15.25 5.08 15.25 4.25C15.25 3.84 15.59 3.5 16 3.5C19.15 3.5 20.75 5.1 20.75 8.25V18C20.75 21.02 19.02 22.75 16 22.75ZM7.34998 5.02C5.76998 5.15 4.75 5.86 4.75 8.25V18C4.75 20.22 5.78 21.25 8 21.25H16C18.22 21.25 19.25 20.22 19.25 18V8.25C19.25 5.86 18.23 5.16 16.65 5.02C16.31 6.3 15.14 7.25 13.75 7.25H10.25C9.45 7.25 8.70001 6.94 8.13 6.37C7.75 5.99 7.48998 5.53 7.34998 5.02Z"
          fill={fill || color || "currentColor"}
        />
        <path
          d="M13.75 7.25H10.25C9.45 7.25 8.7 6.94 8.13 6.37C7.56 5.79999 7.25 5.05 7.25 4.25C7.25 2.6 8.6 1.25 10.25 1.25H13.75C14.55 1.25 15.3 1.56 15.87 2.13C16.44 2.7 16.75 3.45 16.75 4.25C16.75 5.9 15.4 7.25 13.75 7.25ZM10.25 2.75C9.42 2.75 8.75 3.42 8.75 4.25C8.75 4.65 8.91 5.03 9.19 5.31C9.47 5.59 9.85 5.75 10.25 5.75H13.75C14.58 5.75 15.25 5.08 15.25 4.25C15.25 3.85 15.09 3.47 14.81 3.19C14.53 2.91 14.15 2.75 13.75 2.75H10.25Z"
          fill={fill || color || "currentColor"}
        />
        <path
          d="M12 13.75H8C7.59 13.75 7.25 13.41 7.25 13C7.25 12.59 7.59 12.25 8 12.25H12C12.41 12.25 12.75 12.59 12.75 13C12.75 13.41 12.41 13.75 12 13.75Z"
          fill={fill || color || "currentColor"}
        />
        <path
          d="M16 17.75H8C7.59 17.75 7.25 17.41 7.25 17C7.25 16.59 7.59 16.25 8 16.25H16C16.41 16.25 16.75 16.59 16.75 17C16.75 17.41 16.41 17.75 16 17.75Z"
          fill={fill || color || "currentColor"}
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_7274">
          <rect
            width="24"
            height="24"
            fill={fill || color || "white" || "none"}
          />
        </clipPath>
      </defs>
    </svg>
  );
};
export const ProfileTickIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_3111_32752)">
        <path
          d="M14.4399 19.0503L15.9599 20.5703L18.9999 17.5303"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M12.1601 10.87C12.0601 10.86 11.9401 10.86 11.8301 10.87C9.4501 10.79 7.5601 8.84 7.5601 6.44C7.5501 3.99 9.5401 2 11.9901 2C14.4401 2 16.4301 3.99 16.4301 6.44C16.4301 8.84 14.5301 10.79 12.1601 10.87Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M11.99 21.8097C10.17 21.8097 8.36004 21.3497 6.98004 20.4297C4.56004 18.8097 4.56004 16.1697 6.98004 14.5597C9.73004 12.7197 14.24 12.7197 16.99 14.5597"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_3111_32752">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const FlagIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_9842)">
        <path
          d="M5.15002 2V22"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M5.15002 4H16.35C19.05 4 19.65 5.5 17.75 7.4L16.55 8.6C15.75 9.4 15.75 10.7 16.55 11.4L17.75 12.6C19.65 14.5 18.95 16 16.35 16H5.15002"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_9842">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const DocumentBlankIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width || "24"}
      height={height || "24"}
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_7260)">
        <path
          d="M15 22.75H9C3.57 22.75 1.25 20.43 1.25 15V9C1.25 3.57 3.57 1.25 9 1.25H14C14.41 1.25 14.75 1.59 14.75 2C14.75 2.41 14.41 2.75 14 2.75H9C4.39 2.75 2.75 4.39 2.75 9V15C2.75 19.61 4.39 21.25 9 21.25H15C19.61 21.25 21.25 19.61 21.25 15V10C21.25 9.59 21.59 9.25 22 9.25C22.41 9.25 22.75 9.59 22.75 10V15C22.75 20.43 20.43 22.75 15 22.75Z"
          fill={fill || color || "none"}
        />
        <path
          d="M22 10.7505H18C14.58 10.7505 13.25 9.42048 13.25 6.00048V2.00048C13.25 1.70048 13.43 1.42048 13.71 1.31048C13.99 1.19048 14.31 1.26048 14.53 1.47048L22.53 9.47048C22.74 9.68048 22.81 10.0105 22.69 10.2905C22.57 10.5705 22.3 10.7505 22 10.7505ZM14.75 3.81048V6.00048C14.75 8.58048 15.42 9.25048 18 9.25048H20.19L14.75 3.81048Z"
          fill={fill || color || "none"}
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_7260">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
export const AttachmentCircleIcon = ({
  className,
  color,
  fill,
  stroke,
  width,
  height,
}: SvgIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill={fill || color || "none"}
    >
      <g clip-path="url(#clip0_4418_9112)">
        <path
          d="M12.2 11.8002L10.79 13.2102C10.01 13.9902 10.01 15.2602 10.79 16.0402C11.57 16.8202 12.84 16.8202 13.62 16.0402L15.84 13.8202C17.4 12.2602 17.4 9.73023 15.84 8.16023C14.28 6.60023 11.75 6.60023 10.18 8.16023L7.76 10.5802C6.42 11.9202 6.42 14.0902 7.76 15.4302"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke={stroke || color || "currentColor"}
        />
        <path
          d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
          stroke={stroke || color || "currentColor"}
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_4418_9112">
          <rect width="24" height="24" fill={fill || color || "none"} />
        </clipPath>
      </defs>
    </svg>
  );
};
