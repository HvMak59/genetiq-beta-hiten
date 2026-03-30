import styles from "./SystemDetailWidget.module.scss";
import Report from "@assets/SystemDetailWidget/Report.svg?react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "@/App/Redux/store";
import { useLanguage } from "@/App/I18n/LanguageContext";

interface SystemDetailWidgetProps {
	category: string;
}

export const SystemDetailWidget: React.FC<SystemDetailWidgetProps> = ({
	category,
}) => {
	const { t } = useLanguage();
	const [detail, setDetail] = useState({
		title: "",
		description: "No details available.",
	});
	const navigate = useNavigate();
	const selectedCategory = useSelector(
		(state: RootState) => state.category.selectedCategory,
	);

	useEffect(() => {
		if (category !== "total") {
			setDetail({
				title: t("common.cardiovascularSystem"),
				description: t("common.cardiovascularSystemDesc"),
			});
		}
	}, [category, t]);

	const ViewReport = () => {
		navigate(`/dashboard/${selectedCategory}`);
	};
	return (
		<div
			className={`${styles["SystemDetailWidget-container"]} ${category === "total" && styles["SystemDetailWidget-container-hidden"]}`}
		>
			<div className={styles["SystemDetailWidget-head"]}>
				<h3 className={styles["SystemDetailWidget-title"]}>{detail.title}</h3>
				<div className={styles["SystemDetailWidget-report"]}>
					<button
						className={styles["SystemDetailWidget-report-text"]}
						onClick={ViewReport}
					>
						{t("common.viewReport")}
						<Report />
					</button>
				</div>
			</div>
			<p className={styles["SystemDetailWidget-body"]}>{detail.description}</p>
		</div>
	);
};
