# Downtown Donuts Website

A prototype website for Downtown Donuts, which is a family owned donut and coffee shop that has been open since 1992.
The site contains a landing page, a menu page, an about us page and a customer comments page.

# Setup Instructions

1. Clone the repository:
 'git clone https://github.com/CameronPitts/CS208-Final-Project'
2. Go into the folder
  'cd CS208-Final-Project'
3. Install dependencies:
 'npm install'
4. Start the server:
 'npm start'

 # Design Decisions

 1. The brand colors and fonts were provided by the clients (course materials). The client asked for a cozy, minimal and modern look that follows their brand guidelines. I used dark green, saffron and seasalt, with Montserrat for text and Italianno for decorative headings.
 2. Instead of embedding the PDF for the menu section, I chose to make a more custom menu layout. The menu items and prices are in one object in the '/menu' route and the template loops over them. This keeps it short, and the owner can change a price of an item in one place. I also decided to keep a link to download the original PDF file.
 3. The client said that mobile friendliness is one of their top priorities. The menu cards use CSS grid with auto-fit so that they stack into one column on phones. The coffee price table scrolls sideways on narrow screens instead of breaking the page. I wrote all of the CSS by hand with no frameworks.
 4. I used semantic elements like 'nav', 'main' and 'section' labels on every form field, a skip link and visible outlines for accessibility.

 # Edge Cases

 - If the API cannot be reached, the form shows "We couldn't reach the server. Please try again in a moment." and the list of comments shows a plain message. The page won't break and no errors will be presented to the users.
 - The server should trim input and rejects empty fields a friendly validation message. The client side form also checks but the server is the real check
 - The server enforces a maximum length of 50 characters for names and 500 characters for comments with a 400 response and a friendly message.
 - The submit handler ignores repeat clicks while a request is in flight, and the button is disabled until a request finishes. The button is then re enabled whether the request succeeds or fails.

 # Challenges and Learning

 1. After I added the menu page, the solid buttons used to link to uber eats and doordash looked blank and only an outline was visible. This was caused by my CSS file being out of order. The '.btn' rule was at the bottom of the file with the same specificity as '.btn-solid' so it overrode the solid background and color. I fixed it by defining '.btn' first and using the selector '.btn.btn-solid' for the solid variant.
 2. At first the hero had no green background and its text had the wrong color, i figured out that the cause of this was misspelling in my code that I did not notice the first time around. The CSS did not produce any errors so I was confused at first but I eventually found them by reading my CSS rules carefully.
 3. After building features of the website on separate branches the menu link broke when i checked out master in vscode. After a quick google search I realized that I switched back to the master branch without pulling the latest changes.

 # Citations
 - https://devdocs.io/css/
 - https://pugjs.org/api/getting-started.html
 - Brand Guidelines and menu PDF provided by client (course materials)
 - https://www.w3schools.com/jsref/api_web.asp
 - AI Assistance: I used perplexity.ai to help write background information and used it to help me figure out how my code was broken.
 - google.com used to figure out why the menu button wasnt working on the master branch but was working on the feature/menu-page branch.