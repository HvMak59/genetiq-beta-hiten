import styles from "./ConcernsCard.module.scss";
import { Concern } from "../../helpers/concernsMockData";
import Question from "@assets/ConcernsWidget/Question.svg?react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setCategory } from "@/App/Redux/categorySlice";
import { useLanguage } from "@/App/I18n/LanguageContext";

interface ConcernsCardProps {
	concern: Concern;
	backgroundColor?: string;
}

export const ConcernsCard: React.FC<ConcernsCardProps> = ({
	concern,
	backgroundColor,
}) => {
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const { t } = useLanguage();

	const handleClick = (concernName: string) => {
		dispatch(setCategory("cardiovascular"));
		setTimeout(() => {
			navigate(`/dashboard/cardiovascular/${concernName}`);
		}, 100);
	};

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
			className={`${styles["ConcernsCard-card"]} ${
				concern.link && styles["ConcernsCard-card-link"]
			} ${backgroundColor === "blue" && styles["ConcernsCard-card-blue"]}`}
			onClick={() => handleClick(concern.title)}
		>
			<div className={styles["ConcernsCard-head"]}>
				<div className={styles["ConcernsCard-icon-container"]}>
					<img src={concern.icon} alt={`${getTranslatedTitle(concern.title)} icon`} />
				</div>
				<div
					className={`${styles["ConcernsCard-status"]} ${
						concern.status === "High"
							? styles["ConcernsCard-status-red"]
							: concern.status === "Medium"
								? styles["ConcernsCard-status-orange"]
								: styles["ConcernsCard-status-green"]
					}`}
				>
					<div className={styles["ConcernsCard-status-exclamation"]}>!</div>
					<div className={styles["ConcernsCard-status-text"]}>
						{getTranslatedStatus(concern.status)}
					</div>
				</div>
			</div>
			<div className={styles["ConcernsCard-body"]}>
				<div className={styles["ConcernsCard-body-title"]}>
					{getTranslatedTitle(concern.title)}
				</div>
				<div className={styles["ConcernsCard-body-description"]}>
					<>
						<span
							className={`${styles["ConcernsCard-highlight"]} ${
								concern.status === "High"
									? styles["ConcernsCard-highlight-red"]
									: concern.status === "Medium"
										? styles["ConcernsCard-highlight-orange"]
										: styles["ConcernsCard-highlight-green"]
							}`}
						>
							{getTranslatedFactor(concern.factors[0])}
						</span>
						{concern.factors.length > 1 && (
							<span>
								{" "}
								{t("common.levelAndOther")} {concern.factors.length - 1}{" "}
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
