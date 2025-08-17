import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const QuizResult = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const { quizQuestions = [], totalScores = 0 } = location.state || {};

    const selectedSubject = quizQuestions.length > 0 ? quizQuestions[0].subject : null;
    const selectedNumQuestions = quizQuestions.length; 

    const handleRetakeQuiz = () => {
        if (selectedSubject && selectedNumQuestions) {
            navigate('/take-quiz', {
                state: {
                    selectedSubject: selectedSubject,
                    selectedNumQuestions: selectedNumQuestions
                }
            });
        } else {
            alert("Could not determine quiz parameters for retake. Please go back to quiz selection.");
            navigate('/'); 
        }
    };

    return (
        <div className="container py-5">
            <div className="card shadow-lg">
                <div className="card-body text-center">
                    <h2 className="text-primary mb-4">Your Quiz Result Summary</h2>
                    <hr className="w-50 mx-auto" />

                    <p className="fs-5 mt-4">You answered 
                        <strong> {totalScores}</strong> out of 
                        <strong> {quizQuestions.length} </strong> 
                        questions correctly.
                    </p>

                    <p className="fs-4 text-success fw-semibold">
                        Your total score is {((totalScores / quizQuestions.length) * 100).toFixed(2)}%
                    </p>

                    <button
                        className="btn btn-outline-primary mt-4 px-4"
                        onClick={handleRetakeQuiz}
                    >
                        Retake this quiz
                    </button>
                </div>
            </div>
        </div>
    );
};

export default QuizResult;
