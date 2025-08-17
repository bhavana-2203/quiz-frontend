import React, { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { getQuestionById, updateQuestion } from "../../../utils/QuizService"

const UpdateQuestion = () => {
	const { id } = useParams()
	const navigate = useNavigate()
	const [question, setQuestion] = useState("")
	const [choices, setChoices] = useState([""])
	const [correctAnswers, setCorrectAnswers] = useState("")
	const [isLoading, setIsLoading] = useState(true)

	useEffect(() => {
		fetchQuestion()
	}, [])

	const fetchQuestion = async () => {
		try {
			const questionToUpdate = await getQuestionById(id)
			if (questionToUpdate) {
				setQuestion(questionToUpdate.question)
				setChoices(questionToUpdate.choices)
				setCorrectAnswers(questionToUpdate.correctAnswers)
			}
			setIsLoading(false)
		} catch (error) {
			console.error(error)
		}
	}

	const handleQuestionChange = (e) => setQuestion(e.target.value)

	const handleChoiceChange = (index, e) => {
		const updatedChoices = [...choices]
		updatedChoices[index] = e.target.value
		setChoices(updatedChoices)
	}

	const handleCorrectAnswerChange = (e) => setCorrectAnswers(e.target.value)

	const handleUpdate = async (e) => {
		e.preventDefault()
		try {
			const updatedQuestion = {
				question,
				choices,
				correctAnswers: correctAnswers
					.toString()
					.split(",")
					.map((answer) => answer.trim())
			}
			await updateQuestion(id, updatedQuestion)
			navigate("/all-quizzes")
		} catch (error) {
			console.error(error)
		}
	}

	if (isLoading) {
		return <p className="text-muted">Loading...</p>
	}

	return (
		<div className="container py-5">
			<div className="col-lg-8 mx-auto shadow-sm p-5 rounded-4" style={{ background: "#fefefe" }}>
				<h4 className="mb-4 fw-semibold text-secondary border-bottom pb-2">📝 Update Quiz Question</h4>

				<form onSubmit={handleUpdate}>
					<div className="mb-4">
						<label className="form-label fw-medium text-muted">Question:</label>
						<textarea
							className="form-control rounded-3 shadow-sm"
							rows={4}
							value={question}
							onChange={handleQuestionChange}
							required
						/>
					</div>

					<div className="mb-4">
						<label className="form-label fw-medium text-muted">Choices:</label>
						{choices.map((choice, index) => (
							<input
								key={index}
								type="text"
								className="form-control mb-3 rounded-3 shadow-sm"
								value={choice}
								onChange={(e) => handleChoiceChange(index, e)}
								required
							/>
						))}
					</div>

					<div className="mb-4">
						<label className="form-label fw-medium text-muted">Correct Answer(s):</label>
						<input
							type="text"
							className="form-control rounded-3 shadow-sm"
							value={correctAnswers}
							onChange={handleCorrectAnswerChange}
							required
							placeholder="Separate multiple answers with commas"
						/>
					</div>

					<div className="d-flex gap-3">
						<button type="submit" className="btn btn-outline-success px-4">
							Save Changes
						</button>
						<Link to="/all-quizzes" className="btn btn-outline-secondary">
							Back to Questions
						</Link>
					</div>
				</form>
			</div>
		</div>
	)
}

export default UpdateQuestion
