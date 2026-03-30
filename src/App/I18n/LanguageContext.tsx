import { createContext, useContext, useState, ReactNode } from "react";
import { translations } from "./translations";

type Language = "en" | "es" | "fr";

interface LanguageContextType {
	language: Language;
	setLanguage: (lang: Language) => void;
	t: (key: string, variables?: Record<string, string>) => string;

	tItem: (key: string, fallback?: string) => string;

}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
	const [language, setLanguageState] = useState<Language>(() => {
		const savedLang = localStorage.getItem("language");
		return (savedLang as Language) || "en";
	});

	const setLanguage = (lang: Language) => {
		setLanguageState(lang);
		localStorage.setItem("language", lang);
	};

	const t = (keyPath: string, variables?: Record<string, string>): string => {
		const keys = keyPath.split(".");
		let result: any = (translations as any)[language];

		for (const key of keys) {
			if (result && result[key]) {
				result = result[key];
			} else {
				result = keyPath; // Fallback to key path if translation missing
				break;
			}
		}

		let translation = result as string;
		if (variables) {
			Object.entries(variables).forEach(([key, value]) => {
				translation = translation.replace(`%{${key}}`, value);
			});
		}

		return translation;
	};


	const tItem = (key: string, fallback?: string): string => {
		const planItems = (translations as any)[language]?.planItems;
		return planItems?.[key] || fallback || key;
	}; 


	return (
		<LanguageContext.Provider value={{ language, setLanguage, t, tItem }}>
			{children}
		</LanguageContext.Provider>
	);
};

export const useLanguage = () => {
	const context = useContext(LanguageContext);
	if (!context) {
		throw new Error("useLanguage must be used within a LanguageProvider");
	}
	return context;
};
