interface EducationIllustrationProps {
  className?: string;
}

export function EducationIllustration({ className = 'w-48 h-44' }: EducationIllustrationProps) {
  return (
    <svg
      viewBox="0 0 240 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="shBookCover" x1="36" y1="108" x2="204" y2="178" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6E82FF" />
          <stop offset="100%" stopColor="#3B50F0" />
        </linearGradient>
        <linearGradient id="shBookSpine" x1="34" y1="145" x2="188" y2="195" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3246DF" />
          <stop offset="100%" stopColor="#2633B5" />
        </linearGradient>
        <linearGradient id="shCapTop" x1="56" y1="32" x2="184" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#373E6E" />
          <stop offset="100%" stopColor="#1B1F42" />
        </linearGradient>
        <linearGradient id="shCapCrown" x1="78" y1="68" x2="162" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2C325E" />
          <stop offset="100%" stopColor="#141836" />
        </linearGradient>
        <linearGradient id="shTassel" x1="168" y1="74" x2="168" y2="132" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFC94A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="122" cy="186" rx="84" ry="13" fill="#5546F5" fillOpacity="0.14" className="dark:fill-[#60A5FA]" />

      {/* Decorative sparkles */}
      <path d="M40 82L43 90L51 93L43 96L40 104L37 96L29 93L37 90L40 82Z" fill="#FFC94A" />
      <path d="M204 102L206.5 108.5L213 111L206.5 113.5L204 120L201.5 113.5L195 111L201.5 108.5L204 102Z" fill="#7866FF" fillOpacity="0.7" className="dark:fill-[#60A5FA]" />
      <circle cx="195" cy="70" r="3.5" fill="#998BFF" fillOpacity="0.55" className="dark:fill-[#2DD4BF]" />

      {/* Book base & pages */}
      <path
        d="M36 146C36 140 42 135 50 133L146 105L203 136V159L108 188C98 191 84 189 72 182L44 166C38 162 36 155 36 146Z"
        fill="url(#shBookSpine)"
      />
      <path
        d="M44 152L101 180L198 151V137L102 165L44 139V152Z"
        fill="#E9EEFF"
      />
      <path d="M48 145L101 171L194 143" stroke="#C7D2FE" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M48 150L101 176L194 148" stroke="#D7E0FF" strokeWidth="1.5" strokeLinecap="round" />

      {/* Book top cover */}
      <path
        d="M38 135L135 104C141 102 148 103 153 106L202 131C206 133 206 139 201 141L105 169C98 171 91 170 85 167L39 144C34 141 34 137 38 135Z"
        fill="url(#shBookCover)"
      />
      <path
        d="M49 138L137 110L190 135L103 161L49 138Z"
        fill="white"
        fillOpacity="0.12"
      />

      {/* Graduation cap base crown */}
      <path
        d="M78 79L162 79V106C162 114 143 124 120 124C97 124 78 114 78 106V79Z"
        fill="url(#shCapCrown)"
      />
      <path
        d="M78 104C78 112 97 122 120 122C143 122 162 112 162 104"
        stroke="#7866FF"
        strokeOpacity="0.28"
        strokeWidth="2"
        className="dark:stroke-[#60A5FA]"
      />

      {/* Graduation cap mortarboard top */}
      <path
        d="M116 30C119 28.5 123 28.5 126 30L188 57C192 59 192 64 188 66L126 93C123 94.5 119 94.5 116 93L54 66C50 64 50 59 54 57L116 30Z"
        fill="url(#shCapTop)"
      />
      <path
        d="M121 35L179 60.5L121 86L63 60.5L121 35Z"
        fill="white"
        fillOpacity="0.06"
      />

      {/* Tassel string and end */}
      <circle cx="121" cy="60.5" r="5" fill="#FFC94A" />
      <path
        d="M121 60.5L168 77V114"
        stroke="url(#shTassel)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M162 114C162 110 174 110 174 114L177 132C177 135 159 135 159 132L162 114Z"
        fill="url(#shTassel)"
      />
    </svg>
  );
}
