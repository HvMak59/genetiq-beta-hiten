import React from "react";
import styles from "./Symptoms.module.scss";

interface SymptomsProps {
	description?: string;
	symptomList?: string[];
}

import { useLanguage } from "@/App/I18n/LanguageContext";

export const Symptoms: React.FC<SymptomsProps> = ({
	description,
	symptomList,
}) => {
	const { t, tItem } = useLanguage();
	return (
		<div className={styles["Symptoms-wrapper"]}>
			<div className={styles["Symptoms-header-wrapper"]}>
				<div className={styles["Symptoms-header-title"]}>{t("common.symptoms")}</div>
				<div className={styles["Symptoms-header-desc"]}>{tItem(description || "")}</div>
			</div>
			<div className={styles["Symptoms-list"]}>
				{symptomList?.map((symptom, idx) => (
					<div key={`${symptom}-${idx}`} className={styles["Symptoms-list-item"]}>
						{tItem(symptom)}
					</div>
				))}
			</div>
		</div>
	);
};

