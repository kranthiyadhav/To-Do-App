// Wait until HTML is fully loaded
document.addEventListener('DOMContentLoaded', () => {

    // Select form using ID
    const form = document.querySelector('#taskForm');

    // Select input field
    const input = document.querySelector('#task');

    // Select unordered list
    const tasks = document.querySelector('#tasks');


    // Run when form is submitted
    form.addEventListener('submit', (event) => {

        // Stop page from refreshing
        event.preventDefault();


        // Get input value and remove extra spaces
        const task = input.value.trim();


        // Check if task is empty
        if (task === '') {

            // Display alert message
            alert('Please enter a task');

            // Stop the function
            return;
        }


        // Create a new list item
        const li = document.createElement('li');


        // Create span to store task text
        const span = document.createElement('span');

        // Add task text to span
        span.textContent = task;


        // Create Edit button
        const editBtn = document.createElement('button');

        // Set button text
        editBtn.textContent = 'Edit';

        // Add CSS class
        editBtn.className = 'edit';


        // Create Delete button
        const deleteBtn = document.createElement('button');

        // Set button text
        deleteBtn.textContent = 'Delete';

        // Add CSS class
        deleteBtn.className = 'delete';


        // Add span and buttons inside li
        li.append(span, editBtn, deleteBtn);

        // Add list item inside ul
        tasks.append(li);


        // Clear input field
        input.value = '';


        // Run when Delete button is clicked
        deleteBtn.addEventListener('click', () => {

            // Remove the list item
            li.remove();

        });


        // Run when Edit button is clicked
        editBtn.addEventListener('click', () => {

            // Display prompt with existing task
            const updatedTask = prompt(
                'Edit your task:',
                span.textContent
            );


            // Check user entered a valid task
            if (updatedTask !== null &&
                updatedTask.trim() !== '') {

                // Update task text
                span.textContent = updatedTask.trim();
            }

        });

    });

});