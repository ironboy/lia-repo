This is a demo of using git... Not a real project.

### The LIA-search engine
The project is a small search enginge letting us filter LIA (Lärande i Arbete) offerings in a frontend UX.

We will be several people working in this project soon but right now we are only two. But we are hiring.

### Folder structure
* All javascript in the js folder - separate files for different functions etc. ES import and export commands shall be used. Only one script tag in the html file loading js/main.js
* All css in the css folder - separate files for different ux areas. Use @import to import css files from main.css. Only only link tag in the index.html loading main.css

### Server
We are using Live Server a VSC extension to run the app (opening index.html with Live Server). DO NOT OPEN in the browser from the file system - fetch etc won't work!

### How we use branches in this project
* **main** is our "live branch" the end result of the project will be merged here when we are done with development. But **main** also contains our basic skeleton (folders, initial files etc).
* **dev** is our main development branch. we merge feature branches to main when we are done with a feature.
* **feature-branches**. Create on feature branch per feature, usually a feature ≈ a user story. Only developers working on the feature do commits to a feautre branch. Feature branches are merged to dev when development of the feature is done. Naming convention **feature-descriptive-phrase**, i.e. **feature-list-lia-places**, **feature-filter-by-geolocation** etc. 
