import styles from "./Tabs.module.scss";
import Slope from "@assets/PlanWidget/Slope.svg?react";
import { useLanguage } from "@/App/I18n/LanguageContext";

type Section = {
	title: string;
};

type TabsProps = {
	sections: Section[];
	activeTab: string;
	setActiveTab: (title: string) => void;
	backgroundColor: string;
};

export const Tabs = ({
	sections,
	activeTab,
	setActiveTab,
	backgroundColor,
}: TabsProps) => {
	const { t } = useLanguage();

	const getTranslatedTitle = (title: string) => {
		const map: Record<string, string> = {
			"Action Plan": t("common.actionPlan"),
			"Follow-up Care": t("common.followUpCare"),
			"Supplements": t("common.supplements"),
			"Lifestyle": t("common.lifestyle"),
		};
		return map[title] || title;
	};

	return (
		<div
			className={`${styles["Tabs-container"]} ${backgroundColor === "blue" && styles["Tabs-container-blue"]}`}
		>
			{sections.map((section, index) => (
				<div
					key={index}
					className={`${styles["Tabs-tab-container"]} ${activeTab === section.title ? styles["active"] : ""}`}
					onClick={() => setActiveTab(section.title)}
				>
					<div className={styles["Tabs-slope-container"]}>
						<Slope className={styles["Tabs-slope"]} />
					</div>
					<div className={styles["Tabs-tab"]}>{getTranslatedTitle(section.title)}</div>
				</div>
			))}
		</div>
	);
};
