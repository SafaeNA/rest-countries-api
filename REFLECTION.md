# Project Reflection – REST Countries API

I chose the REST Countries API project to strengthen my software development skills and apply the knowledge gained throughout the program. I started by breaking down the requirements into smaller tasks and organizing my code using separation of concerns.

My first challenge was receiving a `403 Forbidden` error when requesting country data. After investigating the API configuration, I resolved the issue by updating the API key settings to allow localhost testing.

Another challenge was handling inconsistent API data. Some countries had missing capital information or fewer capital entries than expected, causing a runtime TypeError. I resolved this by using optional chaining (`?.`) to safely access potentially undefined values.

I also encountered an API limitation when adding a fictional PerScholas country. Since the API did not support creating new records through POST requests, I created a custom country object and added it to the local array using `push()`.

Implementing four themes required careful CSS management and controlling the visibility of theme-specific elements.

My biggest challenge was GitHub Pages deployment. I encountered missing compiled JavaScript files, incorrect relative paths, failed deployments, and caching issues. GitHub's Save button also became disabled while the browser displayed a `setTimeout` violation warning. Through research, collaboration, and systematic debugging, I successfully resolved the application loading issue by correcting file paths, verifying commits, and testing in incognito mode.

For future improvements, I would introduce language-based filtering, cultural highlights, traditional music, fun facts, automated testing, and CI/CD. I would also deploy earlier to identify production issues sooner.

Beyond technical knowledge, this project taught me patience, persistence, adaptability, defensive programming, and the importance of collaboration. Overcoming these challenges strengthened my confidence and made me proud of my progress toward becoming a software engineer.