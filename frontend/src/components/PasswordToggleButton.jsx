export default function PasswordToggleButton({ show, onToggle, label }) {
    return (
        <button
            type="button"
            onClick={onToggle}
            aria-label={label}
            title={label}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface transition-colors duration-200 flex items-center justify-center p-1 rounded-full active:scale-90"
        >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 overflow-visible"
            >
                <path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z" />
                <circle
                    cx="12"
                    cy="12"
                    r="3"
                    className={`transition-transform duration-200 ease-out origin-center ${
                        show ? 'scale-90' : 'scale-100'
                    }`}
                />
                {/* Garis pemisah agar coretan terlihat bersih di atas ikon mata */}
                <line
                    x1="3.5"
                    y1="3.5"
                    x2="20.5"
                    y2="20.5"
                    strokeWidth="3.6"
                    className="stroke-surface"
                    style={{
                        strokeDasharray: 26,
                        strokeDashoffset: show ? 0 : 26,
                        opacity: show ? 1 : 0,
                        transition: 'stroke-dashoffset 0.25s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s ease',
                    }}
                />
                {/* Garis coretan utama dengan animasi stroke-dashoffset yang halus */}
                <line
                    x1="3.5"
                    y1="3.5"
                    x2="20.5"
                    y2="20.5"
                    strokeWidth="1.8"
                    style={{
                        strokeDasharray: 26,
                        strokeDashoffset: show ? 0 : 26,
                        opacity: show ? 1 : 0,
                        transition: 'stroke-dashoffset 0.25s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s ease',
                    }}
                />
            </svg>
        </button>
    );
}
