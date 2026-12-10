# Frontend

## Current bugs to fix

* Footer being pushed against the categories/sub-categories on Manage page
* Double red flash when you get a wrong answer on keybinding questions

## Feature List to Add

* When user completes topic, have a feedback page displaying, percent of answers correct, no. of skipped question, etc...
  & then have the button at the bottom to skip to the next topic (instead of automatically skipping)
* Add a 404 Page in case a wrong url is entered
* Add more unit tests (& other tests)


## Packages Installed

### Frontend

bootstrap                  -> framework for CSS styling
bootstrap-icons            -> provides bootstrap icons
react-router-dom           -> allow for 'pages' of my website (without needing a full browser reload)

vitest                     -> runs my tests    
@testing-library/react     -> tests react components
@testing-library/jest-dom  -> provides additional DOM assertions
jsdom                      -> simulates a browser environment

### Backend

express                    -> Creates backend API
better-sqlite3             -> Connects Node.js to SQLite
cors                       -> Allows React frontend to communicate with the backend
dotenv                     -> Stores configuration variables
nodemon                    -> Automatically restarts backend after files are saved/written

## Logic

### Backend

#### database/

A JavaScript file that uses SQL commands to create & manage your SQLite database (database.js)
Node.js runs the file using better-sqlite3 package & connects/creates the SQLite database (revision.db)
The SQL commands are then executed & SQLite creates the actual database file locally on your machine
So, revision.db, is the database which will contains all the categories, subcategories & questions

database.js -> JavaScript code that creates tables & interacts with SQLite
revision.db -> Created after running backend, this is the actual database containing your own (created) questions

#### routes/



#### controllers/


#### server.js

	       

## Testing

I used the Vitest framework to test my website & components

### Components I tested & why

CategorySelector -> selecting a category calls the correct function
QuestionCard     -> displays the correct question & input type
KeybindingInput  -> validate the correct & incorrect keyboard inputs
TextInput        -> validate the correct & incorrect text answers
Practice         -> for the page: category filtering, question progression & progress updates 
Manage           -> for the page: creating, editing & deleting questions & topics (after they were created)

## How it Works (i.e. Logic)

//////////////////// NOTE TO SELF //////////////////////
Explain (not in great detail) how each piece gels together
i.e. the mode, category & subcategory create the URL & then I use params to retrieve which mode, category & subcategory
     have been selected, from here I could use the new variables to retrieve from the database

### pages

This got complicated quite quickly, as I wanted 2 main modes: practice & manage
practice -> bring up questions, answer questions & get results
manage   -> bring up questions, be able to add, edit or delete them

I then also need a page, when through the practice or manage page, you select a sub-category
& a further one to display the questions when you click a sub-category

Rather than duplicating a sub-category & question page for manage-subcategories & practice-subcategories
I made it so the sub-category & question page could store the mode they're current on using the URL 
i.e. /practice/emacs -> the sub-category page displays the emacs sub-categories & 'mode' knows it's a practice page
