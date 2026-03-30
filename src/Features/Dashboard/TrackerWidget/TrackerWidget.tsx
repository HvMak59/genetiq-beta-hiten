import { ProgressBar } from "./Components/ProgressBar/ProgressBar";
import styles from "./TrackerWidget.module.scss";
import Logo from "@assets/TrackerWidget/logo.svg?react";
import { useLanguage } from "@/App/I18n/LanguageContext";

export const TrackerWidget = () => {
	const { t } = useLanguage();
	return (
		<div className={styles["TrackerWidget-container"]}>
			<div className={styles["TrackerWidget-Head"]}>
				<div className={styles["TrackerWidget-icon-container"]}>
					<Logo className={styles["TrackerWidget-icon"]} />
				</div>
				<p className={styles["TrackerWidget-text"]}>
					{t("common.stayTuned")}{" "}
					<span className={styles["TrackerWidget-text-highlight"]}>
						{t("common.cholesterol")}
					</span>
				</p>
			</div>
			<ProgressBar progress={31} />
			<p className={styles["TrackerWidget-text"]}>
				{t("common.resultsExpectedIn")}{" "}
				<span className={styles["TrackerWidget-text-highlight"]}>
					3 {t("common.days")}
				</span>
			</p>
		</div>
	);
};
