import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getSubjects } from "../../../utils/QuizService";

const QuizStepper = () => {
	const [currentStep, setCurrentStep] = useState(1);
	const [selectedSubject, setSelectedSubject] = useState("");
	const [selectedNumQuestions, setSelectedNumQuestions] = useState("");
	const [subjects, setSubjects] = useState([]);
	const navigate = useNavigate();

	useEffect(() => {
		fetchSubjectData();
	}, []);

	const fetchSubjectData = async () => {
		try {
			const subjectsData = await getSubjects();
			setSubjects(subjectsData);
		} catch (error) {
			console.error(error);
		}
	};

	const handleNext = () => {
		if (currentStep === 3) {
			if (selectedSubject && selectedNumQuestions) {
				navigate("/take-quiz", {
					state: { selectedNumQuestions, selectedSubject },
				});
			} else {
				alert("Please select a subject and number of questions.");
			}
		} else {
			setCurrentStep((prevStep) => prevStep + 1);
		}
	};

	const handlePrevious = () => {
		setCurrentStep((prevStep) => prevStep - 1);
	};

	const handleSubjectChange = (event) => {
		setSelectedSubject(event.target.value);
	};

	const handleNumQuestionsChange = (event) => {
		setSelectedNumQuestions(event.target.value);
	};

	const renderStepContent = () => {
		switch (currentStep) {
			case 1:
				return (
					<div>
						<h4 className="text-secondary mb-3">📚 Select your subject:</h4>
						<select
							className="form-select border-2"
							value={selectedSubject}
							onChange={handleSubjectChange}>
							<option value="">-- Choose a subject --</option>
							{subjects.map((subject) => (
								<option key={subject} value={subject}>
									{subject}
								</option>
							))}
						</select>
					</div>
				);
			case 2:
				return (
					<div>
						<h4 className="text-secondary mb-3">📝 Number of questions:</h4>
						<input
							type="number"
							className="form-control border-2"
							value={selectedNumQuestions}
							onChange={handleNumQuestionsChange}
							placeholder="e.g. 1, 2, 5..."
						/>
					</div>
				);
			case 3:
				return (
					<div className="text-center">
						<h4 className="text-success mb-3">✅ Confirmation</h4>
						<p className="mb-1">
							<strong>Subject:</strong> {selectedSubject}
						</p>
						<p>
							<strong>Questions:</strong> {selectedNumQuestions}
						</p>
					</div>
				);
			default:
				return null;
		}
	};

	const renderProgressBar = () => {
		const progress = currentStep === 3 ? 100 : ((currentStep - 1) / 2) * 100;
		return (
			<div className="progress mb-4 rounded-3" style={{ height: "10px" }}>
				<div
					className="progress-bar bg-info"
					role="progressbar"
					style={{ width: `${progress}%` }}
					aria-valuenow={progress}
					aria-valuemin="0"
					aria-valuemax="100"
				/>
			</div>
		);
	};

	return (
		<section className="container mt-5" style={{ maxWidth: "600px" }}>
			<h3 className="mb-4 text-center text-primary">🚀 Welcome to Quiz Online</h3>
			{renderProgressBar()}
			<div className="card shadow-lg border-0">
				<div className="card-body">
					{renderStepContent()}
					<div className="d-flex justify-content-between mt-4">
						{currentStep > 1 && (
							<button className="btn btn-outline-secondary" onClick={handlePrevious}>
								← Previous
							</button>
						)}
						{currentStep < 3 && (
							<button
								className="btn btn-primary ms-auto"
								onClick={handleNext}
								disabled={
									(currentStep === 1 && !selectedSubject) ||
									(currentStep === 2 && !selectedNumQuestions)
								}>
								Next →
							</button>
						)}
						{currentStep === 3 && (
							<button className="btn btn-success ms-auto" onClick={handleNext}>
								Start Quiz 🎯
							</button>
						)}
					</div>
				</div>
			</div>
		</section>
	);
};

export default QuizStepper;
