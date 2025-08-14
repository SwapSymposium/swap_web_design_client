import React from 'react';
import { Routes, Route, BrowserRouter as Router } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import OverLayout from './layout/OverLayout';
import GuideLines from './pages/GuideLines';
import McqQuiz from './pages/McqQuiz';

function App() {

	return (
		<Router>
			<Routes>
				<Route path="/" element={<LoginPage />} />
				<Route path="/layout/ADMIN/*" element={<OverLayout />}>
					<Route path="guidelines" element={<GuideLines />} />
					<Route path="quiz" element={<McqQuiz />} />
				</Route>
			</Routes>
		</Router>
	)
}

export default App;
