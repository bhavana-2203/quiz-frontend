import React from "react"

const Home = () => {
	return (
		<main className="vh-100 d-flex justify-content-center align-items-center bg-white text-dark">
			<div className="text-center">
				<h1 className="display-4 fw-bold mb-3">Welcome to the Online Quiz</h1>
				<p className="lead">Test your knowledge and challenge your friends!</p>
				<a href="/quiz-stepper" className="btn btn-outline-primary btn-lg mt-4">
					Start Quiz
				</a>
			</div>
		</main>
	)
}

export default Home
