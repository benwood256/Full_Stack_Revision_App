// Takes in URL to get category & subcategory & calls QuestionCard.jsx to determine which type of question to load
// Buttons handle skipping a question or when questions are finished, going to the next subcategory

import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import { tempQuestions } from "../data/tempQuestions.js";
import { categories } from "../data/categories.js";

import { QuestionCard } from "./practice/QuestionCard";
import { Progress } from "./practice/Progress";
import { TopicSummary } from "./practice/TopicSummary";

import { Card } from "./Card";

export function QuestionSelector() {

    const { mode, category, subcategory } = useParams();

    const navigate = useNavigate();

    // need to retrieve the category & subcategory so I can display it's name in the <h2> element
    const selectedCategory = categories.find(
	(item) => item.id === category
    );
    const selectedSubcategory = selectedCategory.subcategories.find(
	(item) => item.id === subcategory
    );

    // retrieve questions from database (.filter() returns an array of all matching objects)
    const selectedQuestions = tempQuestions.filter(
	(question) =>
	    question.category === category &&
	    question.subcategory === subcategory
    );

    // Track current question/question index
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0); // start at 1st index

    // Should I swap to 'TopicSummary'
    const [showSummary, setShowSummary] = useState(false);

    // When handleNextTopic changes the subcategory, reset to the first question of the next list
    useEffect(() => {
	setCurrentQuestionIndex(0);
	setShowSummary(false);
    }, [subcategory]);

    // Actually set & store the active question
    const currentQuestion = selectedQuestions[currentQuestionIndex];

    // after 'Next Topic' is clicked, find the next subcategory
    function handleNextTopic() {

	const subcategories = [
	    // remove duplicates (i.e. if there's 10 html questions, there'd be 10 'html', 'html', etc... items below)
	    ...new Set(
		// retrieve all subcategories belonging to the category
		tempQuestions.filter(question => question.category === category) 
		// extract just the subcategory
       			     .map(question => question.subcategory)
	    )
	];

	const currentIndex = subcategories.indexOf(subcategory);

	let nextSubcategory = subcategories[0];

	// if you're at the last subcategory, go to the 1st again; else go to next subcategory
	if (subcategories[subcategories.length - 1] === subcategory) {
	    nextSubcategory = subcategories[0];
	} else {
	    nextSubcategory = subcategories[currentIndex + 1];
	}

	// go to next subcategory using URL -> this will automatically load the questions
	navigate(`/${mode}/${category}/${nextSubcategory}`);
    }


    function handleFinishTopic() {
	setShowSummary(true);
    }

    // If URL mode is 'practice' 
    if (mode === "practice") {
	return (
	    <main className="container">

		<h2 className="header-font">
		    {selectedSubcategory.name} Questions
		</h2>

		{!showSummary && currentQuestion ? (

		    <>
			<Progress
			    selectedQuestions={selectedQuestions}
			    index={currentQuestionIndex}
			    selectedSubcategory={selectedSubcategory}
			/>

			{currentQuestion && (
			    <>
				<div className="mb-4">

				    {currentQuestionIndex < selectedQuestions.length - 1 ? (

					<button
					    className="next-question-button"
					    onClick={() =>
						setCurrentQuestionIndex(
						    currentQuestionIndex + 1
						)
					    }
					>
					    Next Question
					</button>

				    ) : (

					<button
					    className="next-topic-button"
					    onClick={handleFinishTopic}
					>
					    Finish Topic
					</button>

				    )}

				</div>

				<QuestionCard
				    question={currentQuestion}
				    setCurrentQuestionIndex={setCurrentQuestionIndex}
				/>
			    </>
			)}
		    </>

		) : (

		    <div className="row justify-content-center">
			<div className="col-md-8">

			    <Progress
				selectedQuestions={selectedQuestions}
				index={currentQuestionIndex}
				selectedSubcategory={selectedSubcategory}
			    />

			    <button
				className="next-topic-button mb-4"
				onClick={handleNextTopic}
			    >
				Next Topic
			    </button>

			    <Card className="question-card">
				<h2 className="topic-completed">
				    {selectedSubcategory.name} Topic Completed
				</h2>

				<TopicSummary />

				<p>3 out of 10 complete</p>
				<p>Next Topic: dunno</p>

			    </Card>

			</div>
		    </div>

		)}

	    </main>
	);
    }


    // If URL mode is 'manage' 
    else if (mode === "manage") {
	return (
	    <main>
		<h2>Manage Page chosen</h2>
	    </main>
	);
    }
}
