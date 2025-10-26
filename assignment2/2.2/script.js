let numbers = [];

function displayMessage(__p1, type = 'info') {{
    const outputDiv = document.getElementById('output');
    const p = document.createElement('p');
    p.textContent = __p1;
    p.className = type;
    outputDiv.appendChild(p);
    
    outputDiv.scrollTop = outputDiv.scrollHeight;
    
    console.log(__p1);
}

function clearOutput() {
    const outputDiv = document.getElementById('output');
    outputDiv.innerHTML = '';
}

function resetProgram() {
    numbers = [];
    clearOutput();
    displayMessage('Program has been reset. Click "Start Program" to begin.', 'info');
}

function getUserInput(__p1) {{
    return prompt(__p1);
}

function displayArray(__p1, __p2) {{
    const outputDiv = document.getElementById('output');
    const div = document.createElement('div');
    div.className = '__p2-display';
    div.innerHTML = `<strong>${__p1}:</strong> [${__p2.join(', ')}]`;
    outputDiv.appendChild(div);
    console.log(`${__p1}: [${__p2.join(', ')}]`);
}

async function runProgram() {
    clearOutput();
    numbers = [];
    
    displayMessage('🚀 Starting Array Operations Program...', 'success');
    displayMessage('Please enter five numbers:', 'info');

    try {
        for (let i = 1; i <= 5; i++) {
            const userInput = getUserInput(`Enter Number ${i}:`);
            
            if (userInput === null) {
                displayMessage('Program cancelled by user.', 'error');
                return;
            }
            
            const number = parseFloat(userInput);
            if (!isNaN(number)) {
                numbers.push(number);
                displayMessage(`✓ Added number ${number} to the array`, 'success');
            } else {
                displayMessage(`✗ Invalid input "${userInput}". Please enter a valid number.`, 'error');
                i--;
            }
        }

        displayArray('Initial Numbers', numbers);

        const searchInput = getUserInput("Enter a Number to Search:");
        
        if (searchInput === null) {
            displayMessage('Program cancelled by user.', 'error');
            return;
        }
        
        const searchNumber = parseFloat(searchInput);
        
        if (!isNaN(searchNumber)) {
            if (numbers.includes(searchNumber)) {
                displayMessage(`✅ Number ${searchNumber} is found in the array.`, 'success');
            } else {
                displayMessage(`❌ Number ${searchNumber} is not found in the array.`, 'error');
            }
        } else {
            displayMessage('Invalid search number entered.', 'error');
        }

        if (numbers.length > 0) {
            const removedNumber = numbers.pop();
            displayMessage(`🗑️ Removed the last number: ${removedNumber}`, 'info');
            displayArray('Updated Numbers (after pop())', numbers);
        }

        if (numbers.length > 0) {
            numbers.sort((a, b) => a - b);
            displayArray('Sorted Numbers (ascending order)', numbers);
        }

        displayMessage('🎉 Program completed successfully!', 'success');

    } catch (error) {
        displayMessage(`❌ An error occurred: ${error.message}`, 'error');
    }
}

displayMessage('Click "Start Program" to begin the array operations.', 'info');