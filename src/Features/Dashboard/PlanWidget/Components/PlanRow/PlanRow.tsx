import QuestionMark from "@assets/PlanWidget/QuestionMark.svg?react";
import ChevronHollow from "@assets/CtaModal/ChevronHollow.svg?react";
import Cart from "@assets/CtaModal/Cart.svg?react";
import styles from "./PlanRow.module.scss";
import { PlanItem } from "../../helpers/planMockData";
import { useLanguage } from "@/App/I18n/LanguageContext";

export const PlanRow = ({
	item,
	setActiveTab,
}: {
	item: PlanItem;
	setActiveTab: (tab: string) => void;
}) => {
	const { t, tItem } = useLanguage();
	const handleClick = () => {
		if (item.link) {
			setActiveTab(item.link);
		}
	};

	const getTranslatedDosage = (dosage: string) => {
		return dosage
			.replace("pill", t("common.pill"))
			.replace("day", t("common.day"))
			.replace("Once", t("common.once"));
	};

	const getTranslatedFrequency = (freq: string) => {
		const map: Record<string, string> = {
			Once: t("common.once"),
			"1 time a day": `1 ${t("common.once")} ${t("common.day")}`,
		};
		return map[freq] || freq;
	};

	return (
		<div className={styles["PlanRow-row"]} onClick={handleClick}>
			<div className={styles["PlanRow-icon"]}>
				<img src={item.icon} alt={`${item.name} icon`} />
			</div>
			<div className={styles["PlanRow-body"]}>
				<div className={styles["PlanRow-name"]}>
					{item.count && (
						<span className={styles["PlanRow-count"]}>{item.count} </span>
					)}
					{tItem(item.id || item.name, item.name)}
				</div>
				<div className={styles["PlanRow-desc"]}>{tItem(item.descriptionId || item.description, item.description)}</div>

			</div>
			<div className={styles["PlanRow-misc"]}>
				{item.dosage && (
					<div className={styles["PlanRow-dosage"]}>{getTranslatedDosage(item.dosage)}</div>
				)}
				{item.frequency && (
					<div className={styles["PlanRow-frequency"]}>{getTranslatedFrequency(item.frequency)}</div>
				)}
			</div>
			<div className={styles["PlanRow-buttons"]}>
				<div className={styles["PlanRow-why"]}>
					<p>{t("common.why")}</p>
					<QuestionMark />
				</div>
				{item.link ? (
					<div className={styles["PlanRow-chevron-container"]}>
						<ChevronHollow />
					</div>
				) : (
					<button className={styles["PlanRow-cart"]}>
						<p>{t("common.addToCart")}</p>
						<Cart />
					</button>
				)}
			</div>
		</div>
	);
};
