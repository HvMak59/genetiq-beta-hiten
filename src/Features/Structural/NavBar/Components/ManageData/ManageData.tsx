import styles from "./ManageData.module.scss";
import PlusIcon from "@assets/Dahsboard/Plus.svg?react";
import { useLanguage } from "@/App/I18n/LanguageContext";

const ManageData = () => {
	const { t } = useLanguage();
	return (
		<div className={styles["ManageData"]}>
			<button className={styles["icon-button"]}>
				<PlusIcon />
			</button>
			<p className={styles["p"]}>{t("common.manageData")}</p>
		</div>
	);
};

export default ManageData;
