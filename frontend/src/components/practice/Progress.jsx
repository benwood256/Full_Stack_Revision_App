// Display the current question number & total questions for this subtopic

import { useParams, useNavigate } from "react-router-dom";

export function Progress({ selectedQuestions, index, selectedSubcategory }) {

    const navigate = useNavigate();

    const { mode, category, subcategory } = useParams();

    const total = selectedQuestions.length;
    let current = total > 0 ? index + 1 : 0;
    let percentage = total > 0 ? (current / total) * 100 : 0;

    // if last question is correct, index/current goes to question 4 of 3 (i.e. 1 more than total questions)
    // this forces it to stay at the max number of questions
    if (current > total) {
	current = total;
    }
    if (percentage > 100) {
	percentage = 100;
    }

    // go back to subcategory selector page
    function backButton() {
	navigate(`/${mode}/${category}`);
    }

    return (
	<div className="progress-wrapper">

	    <div className="progress-container">

		<div className="progress-info">
		    <span>
			Question {current} of {total}
		    </span>

		    <span className="progress-percentage">
			{Math.round(percentage)}%
		    </span>
		</div>

		<div className="progress-track">
		    <div
			className="progress-fill"
			style={{ width: `${percentage}%` }}
		    />
		</div>

	    </div>
	</div>
    );
}
