import React from "react";
import { Detail } from "../../helpers/detailedSystemConcerns";
import styles from "./DetailsCard.module.scss";
import Check from "@assets/ConcernsWidget/Check.svg?react";
import Question from "@assets/ConcernsWidget/Question.svg?react";
import { useLanguage } from "@/App/I18n/LanguageContext";

interface DetailsCardProps {
	detail: Detail;
	detailIndex: number;
	setDetailIndex: (id: number) => void;
}

export const DetailsCard: React.FC<DetailsCardProps> = ({
	detail,
	detailIndex,
	setDetailIndex,
}) => {
	const { t } = useLanguage();

	const getTranslatedTitle = (title: string) => {
		const map: Record<string, string> = {
			"Atrial Fibrillation": t("risk.atrialFibrillation"),
			Stroke: t("risk.stroke"),
			"Coronary Artery Disease": t("risk.coronaryArteryDisease"),
			Hypertension: t("risk.hypertension"),
			"Chronic Kidney Disease": t("risk.chronicKidneyDisease"),
			Obesity: t("risk.obesity"),
			"Heart Failure": t("risk.heartFailure"),
		};
		return map[title] || title;
	};

	const getTranslatedStatus = (status: string) => {
		const map: Record<string, string> = {
			High: t("common.high"),
			Medium: t("common.medium"),
			Low: t("common.low"),
		};
		return map[status] || status;
	};

	const getTranslatedFactor = (factor: string) => {
		const map: Record<string, string> = {
			"High cholesterol": t("common.highCholesterol"),
			"High Cholesterol level": t("common.highCholesterolLevel"),
			"Other influencing factors": t("common.otherFactors"),
			"High heart rate level": t("common.highHeartRateLevel"),
		};
		return map[factor] || factor;
	};

	return (
		<div
			className={`${styles["DetailsCard-card"]} ${detail.id === detailIndex && styles["DetailsCard-card-active"]}`}
			onClick={() => setDetailIndex(detail.id)}
		>
			<div className={styles["DetailsCard-head"]}>
				<div
					className={`${styles["DetailsCard-status"]} ${
						detail.status === "High"
							? styles["DetailsCard-status-red"]
							: detail.status === "Medium"
								? styles["DetailsCard-status-orange"]
								: styles["DetailsCard-status-green"]
					}`}
				>
					<div className={styles["DetailsCard-status-exclamation"]}>!</div>
					<div className={styles["DetailsCard-status-text"]}>
						{getTranslatedStatus(detail.status)}
					</div>
				</div>
				<label className={styles["DetailsCard-checkbox-container"]}>
					<input
						type='checkbox'
						checked={detail.id === detailIndex}
						onChange={() => setDetailIndex(detail.id)}
						className={styles["DetailsCard-checkbox"]}
					/>
					<span className={styles["DetailsCard-custom-checkbox"]}>
						{detail.id === detailIndex && <Check />}
					</span>
				</label>
			</div>
			<div className={styles["DetailsCard-body"]}>
				<div className={styles["DetailsCard-body-title"]}>{getTranslatedTitle(detail.title)}</div>
				<div className={styles["DetailsCard-body-description"]}>
					<>
						<span
							className={`${styles["DetailsCard-highlight"]} ${
								detail.status === "High"
									? styles["DetailsCard-highlight-red"]
									: detail.status === "Medium"
										? styles["DetailsCard-highlight-orange"]
										: styles["DetailsCard-highlight-green"]
							}`}
						>
							{getTranslatedFactor(detail.factors[0])}
						</span>
						{detail.factors.length > 1 && (
							<span>
								{" "}
								{t("common.levelAndOther")} {detail.factors.length - 1}{" "}
								{t("common.factors")}
							</span>
						)}
					</>
				</div>
			</div>
			<div className={styles["DetailsCard-question-container"]}>
				<Question className={styles["DetailsCard-question"]} />
			</div>
		</div>
	);
};
