import { useParams } from "react-router-dom";
import NavBar from "@/Features/Structural/NavBar/Navbar";
import styles from "./SystemOverview.module.scss";
import MainScene from "@/Features/DigitalTwin/Components/Three/MainScene";
import { CameraProvider } from "@/Features/DigitalTwin/Context/CameraContext";
import { Link } from "react-router-dom";
import { ReasonsTable } from "@/Features/Dashboard/ConcernsWidget/Components/ReasonsTable/ReasonsTable";
import { detailedSystemConcerns } from "@/Features/Dashboard/ConcernsWidget/helpers/detailedSystemConcerns";
import { PlanWidget } from "@/Features/Dashboard/PlanWidget/PlanWidget";
import { ConcernsCard } from "@/Features/Dashboard/ConcernsWidget/Components/ConcernsCard/ConcernsCard";
import Heart from "@assets/ConcernsWidget/Heart.svg?react";
import Home from "@assets/General/Home.svg?react";
import { AgeWidget } from "@/Features/Risk/AgeWidget/AgeWidget";
import { concernsMockData } from "@/Features/Dashboard/ConcernsWidget/helpers/concernsMockData";
import Slope from "@assets/ConcernsWidget/Slope.svg?react";
import GoalsProgressMenu from "@/Features/Risk/GoalProgressMenu/GoalProgressMenu";

import { useLanguage } from "@/App/I18n/LanguageContext";

function toTitleCase(str: string): string {
	return str
		.split(" ")
		.map(
			(word) => word.charAt(0).toUpperCase() + word.substring(1).toLowerCase(),
		)
		.join(" ");
}

const SystemOverview = () => {
	const { systemName } = useParams();
	const { t } = useLanguage();

	return (
		<div className={styles["SystemOverview-layout"]}>
			<NavBar />
			<CameraProvider>
				<div className={styles["SystemOverview-content"]}>
					<div
						className={`${styles["SystemOverview-stats"]}  ${styles["SystemOverview-animate"]}`}
					>
						<div className={styles["SystemOverview-head"]}>
							<div className={styles["SystemOverview-breadcrumbs"]}>
								<Link to='/dashboard' className={styles["SystemOverview-back"]}>
									<Home /> /
								</Link>
								{t("common.systemReport")}
							</div>
							<div className={styles["SystemOverview-system"]}>
								<div className={styles["SystemOverview-icon-container"]}>
									<Heart />
								</div>
								<h1 className={styles["SystemOverview-title"]}>
									{toTitleCase(systemName || "")} {t("common.systemReport")}
								</h1>
							</div>
						</div>
						<div className={styles["SystemOverview-widget-wrapper"]}>
							<AgeWidget />
						</div>
						<div className={styles["SystemOverview-widget-wrapper"]}>
							<div className={styles["SystemOverview-widget-head"]}>
								<div className={styles["SystemOverview-widget-title-wrapper"]}>
									<h4 className={styles["SystemOverview-widget-title"]}>
										{t("common.keyAreasOfConcern")}
									</h4>
								</div>
								<p className={styles["SystemOverview-widget-desc"]}>
									{t("common.keyAreasOfConcernDesc")}
								</p>
							</div>
							<div className={styles["SystemOverview-concern-cards"]}>
								{concernsMockData.map((concern) => (
									<ConcernsCard
										key={concern.id}
										concern={concern}
										backgroundColor='blue'
									/>
								))}
							</div>
						</div>
						<div className={styles["SystemOverview-widgets-container"]}>
							<div className={styles["SystemOverview-tab-container"]}>
								<div className={styles["SystemOverview-tab"]}>
									{t("common.healthInsights")}
								</div>
								<Slope className={styles["SystemOverview-slope"]} />
							</div>
							<div className={styles["SystemOverview-widgets-content"]}>
								<div className={styles["SystemOverview-widget-wrapper"]}>
									<div className={styles["SystemOverview-widget-head"]}>
										<div
											className={styles["SystemOverview-widget-title-wrapper"]}
										>
											<h4 className={styles["SystemOverview-widget-title"]}>
												{t("common.testResults")}
											</h4>
											<div className={styles["SystemOverview-counter"]}>8</div>
										</div>
										<p className={styles["SystemOverview-widget-desc"]}>
											{t("common.testResultsDesc")}
										</p>
									</div>
									<ReasonsTable
										reasons={detailedSystemConcerns[0].details[0].reasons}
										detailIndex={1}
									/>
								</div>
								<div className={styles["SystemOverview-line"]} />
								<div className={styles["SystemOverview-widget-wrapper"]}>
									<div className={styles["SystemOverview-widget-head"]}>
										<div
											className={styles["SystemOverview-widget-title-wrapper"]}
										>
											<h4 className={styles["SystemOverview-widget-title"]}>
												{t("common.whatYouCanDo")}
											</h4>
											<div className={styles["SystemOverview-counter"]}>8</div>
										</div>
										<p className={styles["SystemOverview-widget-desc"]}>
											{t("common.comprehensiveActionPlanDesc")}
										</p>
									</div>
									<PlanWidget
										backgroundColor=''
										planData={detailedSystemConcerns[0].defaultPlan}
									/>
								</div>
							</div>
						</div>
					</div>

					<div className={styles["SystemOverview-dt-container"]}>
						<GoalsProgressMenu />
						<div className={styles["SystemOverview-model"]}>
							<MainScene />
						</div>
					</div>
				</div>
			</CameraProvider>
		</div>
	);
};
export default SystemOverview;
