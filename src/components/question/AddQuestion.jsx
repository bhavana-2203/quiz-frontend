import React, { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { createQuestion, getSubjects } from "../../../utils/QuizService"

const AddQuestion = () => {
    const [question, setQuestionText] = useState("")
    const [questionType, setQuestionType] = useState("single")
    const [choices, setChoices] = useState([""])
    const [correctAnswers, setCorrectAnswers] = useState([""])
    const [subject, setSubject] = useState("")
    const [newSubject, setNewSubject] = useState("")
    const [subjectOptions, setSubjectOptions] = useState([""])
    const [successMessage, setSuccessMessage] = useState("")
    const [errorMessage, setErrorMessage] = useState("")

    useEffect(() => {
        fetchSubjects()
    }, [])

    const fetchSubjects = async () => {
        try {
            const subjectsData = await getSubjects()
            setSubjectOptions(subjectsData)
        } catch (error) {
            console.error(error)
        }
    }

    const handleAddChoice = () => {
        const lastChoice = choices[choices.length - 1]
        const lastChoiceLetter = lastChoice ? lastChoice.charAt(0) : "A"
        const newChoiceLetter = String.fromCharCode(lastChoiceLetter.charCodeAt(0) + 1)
        const newChoice = `${newChoiceLetter}.`
        setChoices([...choices, newChoice])
    }

    const handleRemoveChoice = (index) => {
        setChoices(choices.filter((_, i) => i !== index))
    }

    const handleChoiceChange = (index, value) => {
        setChoices(choices.map((choice, i) => (i === index ? value : choice)))
    }

    const handleCorrectAnswerChange = (index, value) => {
        setCorrectAnswers(correctAnswers.map((answer, i) => (i === index ? value : answer)))
    }

    const handleAddCorrectAnswer = () => {
        setCorrectAnswers([...correctAnswers, ""])
    }

    const handleRemoveCorrectAnswer = (index) => {
        setCorrectAnswers(correctAnswers.filter((_, i) => i !== index))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setSuccessMessage("")
        setErrorMessage("")

        try {
            const result = {
                question,
                questionType,
                choices,
                correctAnswers: correctAnswers.filter(answer => answer.trim() !== ""),
                subject
            }

            console.log("Submitting new question data:", result)
            await createQuestion(result)

            setSuccessMessage("Question added successfully!")
            setQuestionText("")
            setQuestionType("single")
            setChoices([""])
            setCorrectAnswers([""])
            setSubject("")
        } catch (error) {
            setErrorMessage("Error creating question. Please check the console for details.")
            console.error("Error creating question:", error)
        }
    }

    const handleAddSubject = () => {
        if (newSubject.trim() !== "") {
            setSubject(newSubject.trim())
            setSubjectOptions([...subjectOptions, newSubject.trim()])
            setNewSubject("")
        }
    }

    return (
        <div className="container my-5">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="card shadow-lg border-0 rounded-4">
                        <div className="card-header bg-primary text-white rounded-top-4">
                            <h5 className="card-title m-0">Add New Question</h5>
                        </div>
                        <div className="card-body bg-light">
                            {successMessage && <div className="alert alert-success rounded-3">{successMessage}</div>}
                            {errorMessage && <div className="alert alert-danger rounded-3">{errorMessage}</div>}
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label htmlFor="subject" className="form-label text-dark fw-bold">
                                        Subject
                                    </label>
                                    <select
                                        id="subject"
                                        value={subject}
                                        onChange={(e) => setSubject(e.target.value)}
                                        className="form-select">
                                        <option value="">Select subject</option>
                                        <option value={"New"}>Add New</option>
                                        {subjectOptions.map((option) => (
                                            <option key={option} value={option}>{option}</option>
                                        ))}
                                    </select>
                                </div>

                                {subject === "New" && (
                                    <div className="mb-3">
                                        <label htmlFor="new-subject" className="form-label text-dark fw-bold">
                                            New Subject
                                        </label>
                                        <input
                                            type="text"
                                            id="new-subject"
                                            value={newSubject}
                                            onChange={(e) => setNewSubject(e.target.value)}
                                            className="form-control"
                                        />
                                        <button
                                            type="button"
                                            onClick={handleAddSubject}
                                            className="btn btn-outline-primary mt-2">
                                            Add Subject
                                        </button>
                                    </div>
                                )}

                                <div className="mb-3">
                                    <label htmlFor="question-text" className="form-label text-dark fw-bold">
                                        Question
                                    </label>
                                    <textarea
                                        className="form-control"
                                        rows={4}
                                        value={question}
                                        onChange={(e) => setQuestionText(e.target.value)}></textarea>
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="question-type" className="form-label text-dark fw-bold">
                                        Question Type
                                    </label>
                                    <select
                                        id="question-type"
                                        value={questionType}
                                        onChange={(e) => setQuestionType(e.target.value)}
                                        className="form-select">
                                        <option value="single">Single Answer</option>
                                        <option value="multiple">Multiple Answers</option>
                                    </select>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label text-dark fw-bold">Choices</label>
                                    {choices.map((choice, index) => (
                                        <div key={index} className="input-group mb-2">
                                            <input
                                                type="text"
                                                value={choice}
                                                onChange={(e) => handleChoiceChange(index, e.target.value)}
                                                className="form-control"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveChoice(index)}
                                                className="btn btn-outline-danger">
                                                Remove
                                            </button>
                                        </div>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={handleAddChoice}
                                        className="btn btn-outline-secondary">
                                        Add Choice
                                    </button>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label text-dark fw-bold">Correct Answer(s)</label>
                                    {correctAnswers.map((answer, index) => (
                                        <div key={index} className="input-group mb-2">
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={answer}
                                                onChange={(e) => handleCorrectAnswerChange(index, e.target.value)}
                                            />
                                            {index > 0 && (
                                                <button
                                                    type="button"
                                                    className="btn btn-outline-danger"
                                                    onClick={() => handleRemoveCorrectAnswer(index)}>
                                                    Remove
                                                </button>
                                            )}
                                        </div>
                                    ))}
                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary"
                                        onClick={handleAddCorrectAnswer}>
                                        Add Correct Answer
                                    </button>
                                </div>

                                {!correctAnswers.length && (
                                    <p className="text-danger">Please enter at least one correct answer.</p>
                                )}

                                <div className="d-flex gap-2">
                                    <button type="submit" className="btn btn-success">
                                        Save Question
                                    </button>
                                    <Link to="/all-quizzes" className="btn btn-primary">
                                        Back to existing questions
                                    </Link>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AddQuestion
