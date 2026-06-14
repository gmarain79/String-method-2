document.write("<h1>String Methods Assignment</h1>");

// Q5: Find the character at 3rd index in "Pakistani".
var country = "Pakistani";
document.write("<h2>Question 5</h2>");
document.write("String: " + country + "<br>");
document.write("Character at index 3: " + country.charAt(3) + "<br><br>");

// Q6: Repeat Q1 using concat() method.
var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");
var fullName = firstName.concat(" ", lastName);
document.write("<h2>Question 6</h2>");
document.write("Hello, " + fullName + "!<br><br>");

// Q7: Replace "Hyder" with "Islam" in "Hyderabad".
var city = "Hyderabad";
var replacedCity = city.replace("Hyder", "Islam");
document.write("<h2>Question 7</h2>");
document.write("City: " + city + "<br>");
document.write("After replacement: " + replacedCity + "<br><br>");

// Q8: Replace all occurrences of "and" with "&".
var message = "Ali and Sami are best friends. They play cricket and football together.";
var updatedMessage = message.replaceAll("and", "&");
document.write("<h2>Question 8</h2>");
document.write("Original message: " + message + "<br>");
document.write("Updated message: " + updatedMessage + "<br><br>");

// Q9: Convert string "472" to number 472.
var stringValue = "472";
var numberValue = Number(stringValue);
document.write("<h2>Question 9</h2>");
document.write("Value: " + stringValue + "<br>");
document.write("Type: " + typeof stringValue + "<br>");
document.write("Value: " + numberValue + "<br>");
document.write("Type: " + typeof numberValue + "<br><br>");

// Q10: Take user input and convert it to capital letters.
var userInput = prompt("Enter any word to convert into capital letters:");
document.write("<h2>Question 10</h2>");
document.write("User input: " + userInput + "<br>");
document.write("Upper case: " + userInput.toUpperCase() + "<br><br>");

// Q11: Take user input and convert it to title case.
var titleInput = prompt("Enter any word to convert into title case:");
var titleCase = titleInput.charAt(0).toUpperCase() + titleInput.slice(1).toLowerCase();
document.write("<h2>Question 11</h2>");
document.write("User input: " + titleInput + "<br>");
document.write("Title case: " + titleCase + "<br><br>");

// Q12: Convert number to string and remove the dot.
var num = 35.36;
var numString = num.toString();
var result = numString.replace(".", "");
document.write("<h2>Question 12</h2>");
document.write("Number: " + num + "<br>");
document.write("Result: " + result);

// Q13: Validate username for special symbols [@ . , !].
var username = prompt("Enter your username:");
var isValidUsername = false;

while (!isValidUsername) {
    isValidUsername = true;

    for (var i = 0; i < username.length; i++) {
        var code = username.charCodeAt(i);

        if (code === 33 || code === 44 || code === 46 || code === 64) {
            isValidUsername = false;
            username = prompt("Please enter a valid username without @ . , !");
            break;
        }
    }
}

document.write("<h2>Question 13</h2>");
document.write("Valid username: " + username + "<br><br>");

// Q14: Search an item in array using case-insensitive search.
var bakeryItems = ["cake", "apple pie", "cookie", "chips", "patties"];
var searchItem = prompt("Welcome to ABC Bakery. What do you want to order?");
var itemFound = false;
var itemIndex = -1;

for (var j = 0; j < bakeryItems.length; j++) {
    if (searchItem.toLowerCase() === bakeryItems[j].toLowerCase()) {
        itemFound = true;
        itemIndex = j;
        break;
    }
}

document.write("<h2>Question 14</h2>");

if (itemFound) {
    document.write(searchItem + " is available at index " + itemIndex + " in our bakery.<br><br>");
} else {
    document.write("We are sorry. " + searchItem + " is not available in our bakery.<br><br>");
}

// Q15: Validate password.
var password = prompt("Enter your password:");
var isValidPassword = false;

while (!isValidPassword) {
    var hasAlphabet = false;
    var hasNumber = false;
    var startsWithNumber = false;

    for (var k = 0; k < password.length; k++) {
        var passwordCode = password.charCodeAt(k);

        if ((passwordCode >= 65 && passwordCode <= 90) || (passwordCode >= 97 && passwordCode <= 122)) {
            hasAlphabet = true;
        }

        if (passwordCode >= 48 && passwordCode <= 57) {
            hasNumber = true;
        }
    }

    var firstCharCode = password.charCodeAt(0);
    if (firstCharCode >= 48 && firstCharCode <= 57) {
        startsWithNumber = true;
    }

    if (hasAlphabet && hasNumber && !startsWithNumber && password.length >= 6) {
        isValidPassword = true;
    } else {
        password = prompt("Enter a valid password. It must contain alphabets and numbers, must not start with a number, and must be at least 6 characters long.");
    }
}

document.write("<h2>Question 15</h2>");
document.write("Password is valid.<br><br>");

// Q16: Convert string to array using split().
var university = "University of Karachi";
var universityArray = university.split("");
document.write("<h2>Question 16</h2>");

for (var l = 0; l < universityArray.length; l++) {
    document.write(universityArray[l] + "<br>");
}

document.write("<br>");

// Q17: Display the last character of user input.
var lastCharInput = prompt("Enter any text to find its last character:");
var lastChar = lastCharInput.charAt(lastCharInput.length - 1);
document.write("<h2>Question 17</h2>");
document.write("User input: " + lastCharInput + "<br>");
document.write("Last character: " + lastChar + "<br><br>");

// Q18: Count occurrences of the word "the".
var sentence = "The quick brown fox jumps over the lazy dog";
var words = sentence.toLowerCase().split(" ");
var count = 0;

for (var m = 0; m < words.length; m++) {
    if (words[m] === "the") {
        count++;
    }
}

document.write("<h2>Question 18</h2>");
document.write("Text: " + sentence + "<br>");
document.write("There are " + count + " occurrence(s) of word 'the'.");

