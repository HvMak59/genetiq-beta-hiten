import { useState, useRef, useEffect } from "react";
import { useLanguage } from "../../../../../App/I18n/LanguageContext";
import styles from "./LanguageSelector.module.scss";

type Language = "en" | "es" | "fr";

interface LanguageOption {
	code: Language;
	label: string;
}

const languages: LanguageOption[] = [
	{ code: "en", label: "English" },
	{ code: "es", label: "Español" },
	{ code: "fr", label: "Français" },
];

const LanguageSelector = () => {
	const { language, setLanguage } = useLanguage();
	const [isOpen, setIsOpen] = useState(false);
	const dropdownRef = useRef<HTMLDivElement>(null);

	const currentLangLabel = languages.find((l) => l.code === language)?.label || "English";

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
				setIsOpen(false);
			}
		};

		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	const handleLanguageChange = (code: Language) => {
		setLanguage(code);
		setIsOpen(false);
	};

	return (
		<div className={styles.LanguageSelector} ref={dropdownRef}>
			<button className={styles["selector-trigger"]} onClick={() => setIsOpen(!isOpen)} type="button">
				<div className={styles.icon}>
					<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
						<circle cx="12" cy="12" r="10" />
						<line x1="2" y1="12" x2="22" y2="12" />
						<path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
					</svg>
				</div>
				<span>{currentLangLabel}</span>
				<div className={`${styles.chevron} ${isOpen ? styles.open : ""}`}>
					<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
						<polyline points="6 9 12 15 18 9" />
					</svg>
				</div>
			</button>

			{isOpen && (
				<div className={styles["dropdown-menu"]}>
					{languages.map((lang) => (
						<button
							key={lang.code}
							className={`${styles["dropdown-item"]} ${language === lang.code ? styles.active : ""}`}
							onClick={() => handleLanguageChange(lang.code)}
							type="button"
						>
							{lang.label}
						</button>
					))}
				</div>
			)}
		</div>
	);
};

export default LanguageSelector;
