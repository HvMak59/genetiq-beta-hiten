import { RiskSlider } from "./Components/RiskSlider/RiskSlider";
import styles from "./RiskStatus.module.scss";
import { useLanguage } from "@/App/I18n/LanguageContext";

interface RiskStatusProps {
	status: string;
	riskName: string;
}

export const RiskStatus: React.FC<RiskStatusProps> = ({ status, riskName }) => {
	const { t } = useLanguage();
	const highLevel = status === "High" ? 80 : status === "Medium" ? 50 : 25;

	const levelText =
		status === "High"
			? t("common.highLevel")
			: status === "Medium"
				? t("common.mediumLevel")
				: t("common.lowLevel");

	const message = t("common.concernDescription", {
		level: "REPLACE_THUMB_HERE",
		risk: riskName,
	});

	const [prefix, suffix] = message.split("REPLACE_THUMB_HERE");

	return (
		<div className={styles["RiskStatus-wrapper"]}>
			<div className={styles["text"]}>
				{prefix}
				<span
					className={
						status === "High"
							? styles["red"]
							: status === "Medium"
								? styles["orange"]
								: styles["green"]
					}
				>
					{levelText}
				</span>
				{suffix}
			</div>
			<RiskSlider riskPercentage={highLevel} />
		</div>
	);
};
