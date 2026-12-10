// Receives the current category, then takes in the list of sub-topics which are in an array & maps them

import { useParams, useNavigate } from "react-router-dom";

import { Card } from "./Card";

import { categories } from "../data/categories.js";

export function SubcategorySelector({ handleSubcategorySelect }) {
    const { mode, category } = useParams();

    const navigate = useNavigate();

    const selectedCategory = categories.find(
	(item) => item.id === category
    );

    return (
        <main className="container">

	    <h2 className="header-font mb-4">{selectedCategory.name} Topics</h2>
	    
            <div className="row g-3 justify-content-center">

                {/* Map each subcategory from 'categories.js' to a box */}
                {selectedCategory.subcategories.map((subcategory) => (
                    <div
                        key={subcategory.id}
                        className="col-auto category-card"
			onClick={() => handleSubcategorySelect(subcategory)}
                    >
			<div className="category-card">
			    <Card>
                                <span
				    className="category-name"
				>{subcategory.name}</span>
			    </Card>
			</div>
                    </div>
                ))}

            </div>
        </main>
    );
}
