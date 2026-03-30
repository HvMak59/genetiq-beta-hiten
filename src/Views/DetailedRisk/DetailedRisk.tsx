import { useState } from "react";
import { useParams } from "react-router-dom";
import NavBar from "@/Features/Structural/NavBar/Navbar";
import styles from "./DetailedRisk.module.scss";
import { CameraProvider } from "@/Features/DigitalTwin/Context/CameraContext";
import RiskHeader from "@/Features/Risk/RiskHeader/RiskHeader";
import { RiskStatus } from "@/Features/Risk/RiskStatus/RiskStatus";
// import { AgeWidget } from "@/Features/Risk/AgeWidget/AgeWidget";
import { detailedSystemConcerns } from "@/Features/Dashboard/ConcernsWidget/helpers/detailedSystemConcerns";
import { PlanWidget } from "@/Features/Dashboard/PlanWidget/PlanWidget";
import GoalsProgressMenu from "@/Features/Risk/GoalProgressMenu/GoalProgressMenu";
import { ReasonsTable } from "@/Features/Risk/ReasonsTable/ReasonsTable";
import Logo from "@assets/General/IconGenetiq.svg?react";
import { Symptoms } from "@/Features/Risk/Symptoms/Symptoms";

import { useLanguage } from "@/App/I18n/LanguageContext";

function toTitleCase(str: string): string {
	return str
		.split(" ")
		.map(
			(word) => word.charAt(0).toUpperCase() + word.substring(1).toLowerCase(),
		)
		.join(" ");
}

const DetailedRisk = () => {
	const { t, tItem } = useLanguage();
	const { systemName, riskName } = useParams();
	const [isLoading, setIsLoading] = useState<boolean>(true);

	const getFormattedName = (name: string | undefined) => {
		if (!name) return "";
		const titleCaseName = toTitleCase(name);
		
		// Map param name to translation key
		const translationMap: Record<string, string> = {
			"Stroke": t("risk.stroke"),
			"Atrial Fibrillation": t("risk.atrialFibrillation"),
			"Coronary Artery Disease": t("risk.coronaryArteryDisease"),
			"Hypertension": t("risk.hypertension"),
			"Chronic Kidney Disease": t("risk.chronicKidneyDisease"),
			"Obesity": t("risk.obesity"),
		};

		return translationMap[titleCaseName] || titleCaseName;
	};

	const formattedNameForDisplay = getFormattedName(riskName);
	const formattedNameForData = riskName ? toTitleCase(riskName) : "";

	const selectedDetail = detailedSystemConcerns[0].details.find(
		(detail) => detail.title === formattedNameForData,
	);

	const handleIframeLoad = () => {
		setInterval(() => {
			setIsLoading(false);
		}, 4000);
	};

	const selectedSystemInfo = detailedSystemConcerns.find(
		(concern) => concern.title === systemName,
	);

	const selectedConcern = selectedSystemInfo!.details.find(
		(detail) => detail.title === riskName,
	);

	return (
		<div className={styles["DetailerRisk-layout"]}>
			<NavBar />

			<CameraProvider>
				<div className={styles["DetailerRisk-content"]}>
					<div
						className={`${styles["DetailerRisk-stats"]} ${styles["DetailerRisk-animate"]}`}
					>
						<RiskHeader
							title={formattedNameForDisplay}
							descriptions={selectedConcern?.description}
						/>
						<RiskStatus status={selectedConcern!.status} riskName={formattedNameForDisplay} />

						<div className={styles["DetailerRisk-age"]}>
							<div className={styles["DetailerRisk-age-content"]}>
								<div className={styles["DetailerRisk-age-content-title"]}>
									{t("common.whatYourAgeTells")}
								</div>
								<div className={styles["DetailerRisk-age-content-desc"]}>
									{t("common.youngerAgeDesc")}
								</div>
							</div>
							{/* <AgeWidget /> remove for now */}
						</div>
						<Symptoms
							description={tItem(selectedConcern!.symptoms?.description || "")}
							symptomList={selectedConcern!.symptoms?.symptomsList}
						/>
						<ReasonsTable
							reasons={selectedSystemInfo!.details[0].reasons}
							symptoms={selectedConcern!.symptoms}
						/>
						<div className={styles["DetailerRisk-plan"]}>
							<div className={styles["title"]}>{t("common.whatYouCanDo")}</div>
							<PlanWidget
								backgroundColor='blue'
								planData={
									selectedDetail?.plan ?? detailedSystemConcerns[0].defaultPlan
								}
							/>
						</div>
					</div>
					<div className={styles["DetailerRisk-twin"]}>
						<GoalsProgressMenu />
						<div
							style={{
								position: "relative",
								width: "100%",
								aspectRatio: "4 / 3",
								overflow: "hidden",
								justifyContent: "center",
							}}
						>
							{isLoading && (
								<div className={styles["DetailerRisk-iframe-loading"]}>
									<Logo className={styles["DetailerRisk-iframe-logo"]} />
								</div>
							)}

							<iframe
								id='embedded-human'
								frameBorder='0'
								allowFullScreen
								style={{ aspectRatio: "4 / 3", width: "100%" }}
								loading='eager'
								onLoad={handleIframeLoad}
								src={selectedConcern?.frame}
							/>
						</div>
					</div>
				</div>
			</CameraProvider>
		</div>
	);
};

export default DetailedRisk;
