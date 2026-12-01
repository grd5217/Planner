1.  Which flow works end to end?

Currently, the task creation flow works end to end.  A user can open the index or add task screen 
(the add task screen will likely only be accessible from the index screen via a button later), 
and enter information about a given task. 

When the user saves a task, the data is stored in a SQLite database.  The application then retreives the data from the database, 
and displays it in a list on the tasks screen.  

2.  What is left from the must have list?
Assigning tasks to courses and displaying associated course information. 
Implementing the Courses screen. 
Implementing the Completed screen.
Adding the ability to mark tasks as completed.
Implementing additional task management functions, such as editing and deleting tasks.

3. Anything cut since proposal?

No major features have been cut at this stage. 

4.  Anything stuck on?

One challenge has been connecting the different parts of the app.  In my DBMS class, we have been using Python to work with SQLite, 
which is much simpler than requiring a custom hook, service, and context to get data in and out of a db.