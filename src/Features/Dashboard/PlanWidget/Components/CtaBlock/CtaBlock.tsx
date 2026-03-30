import BottleIcon from "@assets/PlanWidget/Bottle.svg?react";
import Cart from "@assets/CtaModal/Cart.svg?react";
import styles from "./CtaBlock.module.scss";
import { Supplements } from "../../helpers/planMockData";
import React, { useState } from "react";
import person from "@assets/PlanWidget/person.png";
import { useLanguage } from "@/App/I18n/LanguageContext";

export const CtaBlock = ({ cta }: { cta: Supplements }) => {
	const { t, tItem } = useLanguage();

	const [activeType, setActiveType] = useState(cta.types[0].name);

	const activeSupplements = cta.types.find((el) => el.name === activeType);

	const getTranslatedName = (name: string) => {
		const map: Record<string, string> = {
			Cardiovascular: t("common.cardiovascular"),
			Digestive: t("common.digestive"),
			"My personal formula": t("common.myPersonalFormula"),
			"Heart Rhythm Support": t("common.heartRhythmSupport"),
			"Brain Health": t("common.brainHealth"),
			"Heart Health": t("common.heartHealth"),
			"Hypertension Support": t("common.hypertensionSupport"),
			"Cardiac Support": t("common.cardiacSupport"),
		};
		return map[name] || name;
	};

	const getTranslatedSupplement = (name: string) => {
		const map: Record<string, string> = {
			Vitamins: t("common.vitamins"),
			Minerals: t("common.minerals"),
			"amino acid": t("common.aminoAcid"),
			antixidants: t("common.antioxidants"),
			Antioxidants: t("common.antioxidants"),
		};
		return map[name] || name;
	};

	return (
		<div className={styles["CtaBlock-container"]}>
			<div className={styles["CtaBlock-left"]}>
				<div className={styles["CtaBlock-head"]}>
					<div className={styles["CtaBlock-bottle-container"]}>
						<BottleIcon />
					</div>
					<div className={styles["CtaBlock-more"]}>{t("common.viewMore")}</div>
				</div>
				<div className={styles["CtaBlock-title"]}>{tItem(cta.title)}</div>
				<ul className={styles["CtaBlock-list"]}>
					{cta.types.map((el, idx) => (
						<li
							key={idx}
							className={`${styles["CtaBlock-list-item"]} ${el.name === activeType && styles["CtaBlock-list-item-active"]}`}
							onClick={() => setActiveType(el.name)}
						>
							{getTranslatedName(el.name)}
						</li>
					))}
				</ul>
			</div>
			<div className={styles["CtaBlock-right"]}>
				<div className={styles["CtaBlock-content"]}>
					<div className={styles["CtaBlock-text"]}>
						<div className={styles["CtaBlock-right-head"]}>
							{t("common.whatIsThisFor")}
						</div>
						<div className={styles["CtaBlock-description"]}>
							{tItem(cta.description)}
						</div>
					</div>
					<div className={styles["CtaBlock-box"]}>
						<div className={styles["CtaBlock-box-left"]}>
							<div className={styles["CtaBlock-icon-container"]}>
								<img
									src={activeSupplements?.icon}
									alt={`${activeSupplements?.name} icon`}
								/>
							</div>
							<p className={styles["CtaBlock-supplements"]}>
								{activeSupplements?.supplements.map((supplement, index) => (
									<React.Fragment key={index}>
										<span className={styles["CtaBlock-supplement"]}>
											<span className={styles["CtaBlock-amount"]}>
												{`${supplement.amount} `}
											</span>
											<span className={styles["CtaBlock-name"]}>
												{getTranslatedSupplement(supplement.supplement)}
											</span>
											{index < activeSupplements.supplements.length - 1 && (
												<span className={styles["CtaBlock-coma"]}>{", "}</span>
											)}
										</span>
									</React.Fragment>
								))}
							</p>
						</div>
						<button className={styles["CtaBlock-cart-icon"]}>
							<Cart />
						</button>
					</div>
				</div>
				<div className={styles["CtaBlock-image-container"]}>
					<img
						src={person}
						alt='Person image'
						className={styles["CtaBlock-image"]}
					/>
				</div>
			</div>
		</div>
	);
};
