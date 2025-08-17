import React, { useEffect, useState } from "react";
import { deleteQuestion, getAllQuestions } from "../../../utils/QuizService";
import { Link } from "react-router-dom";
import { FaPlus } from "react-icons/fa";

const GetAllQuiz = () => {
	const [questions, setQuestions] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [deleteSuccess, setDeleteSuccess] = useState("");

	useEffect(() => {
		fetchQuestions();
	}, []);

	const fetchQuestions = async () => {
		try {
			const data = await getAllQuestions();
			setQuestions(data);
			setIsLoading(false);
		} catch (error) {
			console.error(error);
		}
	};

	const handleDeleteQuestion = async (id) => {
		try {
			await deleteQuestion(id);
			setQuestions(questions.filter((question) => question.id !== id));
			setDeleteSuccess("❌ Question deleted successfully.");
			setTimeout(() => setDeleteSuccess(""), 4000);
		} catch (error) {
			console.error(error);
		}
	};

	if (isLoading) return <div className="text-center mt-5">Loading questions...</div>;

	return (
		<section className="container py-4">
			<div className="d-flex justify-content-between align-items-center mb-4">
				<h3 className="text-primary fw-semibold">🧠 All Quiz Questions</h3>
				<Link to="/create-quiz" className="btn btn-outline-primary rounded-pill">
					<FaPlus className="me-2" />
					Add Question
				</Link>
			</div>

			{deleteSuccess && (
				<div className="alert alert-success text-center fw-medium">{deleteSuccess}</div>
			)}

			{questions.length === 0 ? (
				<p className="text-muted">No questions found.</p>
			) : (
				<div className="row">
					{questions.map((question, index) => (
						<div className="col-md-12 mb-4" key={question.id}>
							<div className="card shadow-sm border-0">
								<div className="card-body">
									<h5 className="card-title text-dark mb-2">
										{index + 1}. {question.question}
									</h5>
									<ul className="list-group list-group-flush mb-3">
										{question.choices.map((choice, idx) => (
											<li className="list-group-item" key={idx}>
												{choice}
											</li>
										))}
									</ul>
									<p className="text-success fw-semibold">
										✅ Correct Answer: {question.correctAnswers}
									</p>
									<div className="d-flex gap-2 mt-3">
										<Link to={`/update-quiz/${question.id}`} className="btn btn-sm btn-warning">
											Edit
										</Link>
										<button
											className="btn btn-sm btn-danger"
											onClick={() => handleDeleteQuestion(question.id)}
										>
											Delete
										</button>
									</div>
								</div>
							</div>
						</div>
					))}
				</div>
			)}
		</section>
	);
};

export default GetAllQuiz;
