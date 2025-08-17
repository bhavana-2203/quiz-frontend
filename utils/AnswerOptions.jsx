
import React from "react";

const AnswerOptions = ({ question, isChecked, handleAnswerChange, handleCheckboxChange }) => {
    if (!question || !question.choices || question.choices.length === 0) { 
        return (
            <div>
                No options available for this question. <br /> You may try again by reducing your requested number of
                questions on this topic, or check your backend data.
            </div>
        );
    }

    const { id, choices } = question; 
    const questionTypeFromBackend = question.questionType; 

   
    const effectiveQuestionType = questionTypeFromBackend || "SINGLE_CHOICE"; 

    if (effectiveQuestionType === "SINGLE_CHOICE") {
        return (
            <div className="list-group">
                {choices.sort().map((option, index) => (
                    <label key={index} className="list-group-item d-flex align-items-center">
                        <input
                            className="form-check-input me-2"
                            type="radio"
                            id={`${id}-${index}`}
                            name={`question-${id}`}
                            value={option}
                            checked={isChecked(id, option)}
                            onChange={() => handleAnswerChange(id, option)}
                        />
                        {option}
                    </label>
                ))}
            </div>
        );
    } else if (effectiveQuestionType === "MULTIPLE_CHOICE") {
        return (
            <div className="list-group">
                {choices.sort().map((option, index) => (
                    <label key={index} className="list-group-item d-flex align-items-center">
                        <input
                            className="form-check-input me-2"
                            type="checkbox"
                            id={`${id}-${index}`}
                            name={`question-${id}-${index}`}
                            value={option}
                            checked={isChecked(id, option)}
                            onChange={() => handleCheckboxChange(id, option)}
                        />
                        {option}
                    </label>
                ))}
            </div>
        );
    } else {
        
        return (
            <div>
                <p>Error: Unrecognized question type from backend: {questionTypeFromBackend}</p>
            </div>
        );
    }
};

export default AnswerOptions;