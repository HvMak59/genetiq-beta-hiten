import React, { useState } from "react";
import styles from "./Navigation.module.scss";
import { useLanguage } from "../../../../../App/I18n/LanguageContext";

// Importing SVGs as React Components
import DashboardIcon from "@assets/Navbar/Icons/Dashboard.svg?react";
import ReportsIcon from "@assets/Navbar/Icons/Reports.svg?react";
import GoalsIcon from "@assets/Navbar/Icons/Goals.svg?react";
import TestIcon from "@assets/Navbar/Icons/Test.svg?react";

interface NavigationProps {
	onClick?: (selected: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ onClick }) => {
	const { t } = useLanguage();
	const [selected, setSelected] = useState<string>("Dashboard");

	const handleClick = (buttonId: string) => {
		setSelected(buttonId);
		if (onClick) {
			onClick(buttonId);
		}
	};

	// Buttons array with correct icons and translation keys
	const buttons = [
		{ id: "Dashboard", text: t("nav.dashboard"), icon: <DashboardIcon /> },
		{ id: "Goals", text: t("nav.goals"), icon: <GoalsIcon /> },
		{ id: "Reports", text: t("nav.reports"), icon: <ReportsIcon /> },
		{ id: "Tests", text: t("nav.tests"), icon: <TestIcon /> },
	];

	return (
		<div className={styles["navigation-container"]}>
			{buttons.map((button) => (
				<button
					key={button.id}
					className={`${selected === button.id ? styles["selected"] : ""}`}
					onClick={() => handleClick(button.id)}
				>
					<span className={styles.icon}>{button.icon}</span>

					{button.text}
				</button>
			))}
		</div>
	);
};

export default Navigation;
