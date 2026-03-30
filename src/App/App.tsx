import { RouterProvider } from "react-router-dom";
import "./Styles/Global.scss";
import Router from "./Routes/Router";
import { LanguageProvider } from "./I18n/LanguageContext";

function App() {
	return (
		<LanguageProvider>
			<RouterProvider router={Router} />
		</LanguageProvider>
	);
}

export default App;
