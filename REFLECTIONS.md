1. Share one aspect of building this project you found challenging and how you overcame it.

Learning topics independently is always a challenging, and this project was no exception. One specific challenge was learning to use the `node:fs` module. I had to watch several videos, study my intructor's projects, and read online to comprehend the concept better. 

Another challenge I came accross was refactoring from functional programming to OOP. Deciding which classes to create, their responsibilities, and figuring out how they would interact with each other was a challenging. To overcome this, I had to identiy logical code patterns in my original version of this project to achieve separation of concerns through classes.

2. Share one technical concept that you gained a deeper understanding of through building this project. Explain that concept in simple terms and explain how it is used in your project.

I gained a deeper understanding on the `node:fs` **module**. In simple terms, this module allows the program to communicate with the computer's file system to **read** and **write** data. In my project, I used it to load and save data to a JSON file. That way, when you run the program, it 'remembers' the high-scores from between different sessions, even after the terminal is closed.

I also gained a deeper insight into OOP and separation of concerns. While I already had the main logic from my previous version, refactoring forced me to organize the code so that each file would have one specfic job. This resulted in having more files, but the overall organization is better and when a bug appears, it is easier to isolate and fix.
