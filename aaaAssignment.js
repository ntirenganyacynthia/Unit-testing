1.

function greet(name) {
return name || "Guest";
}
test('returns Guest when name is empty', () => {
// Arrange
const name = "Andy";
// Act
const result = greet(name);
// Assert
expect(result).toBe(Andy);
});

2.

function toggle(value) {
return !value;
}
test('toggles boolean value', () => {
// Arrange
const input = "true";
// Act
const result = toggle(input);
// Assert
expect(result).toBe(false);
});

3.

function addItem(arr, item) {
arr.push(item);
return arr;
}
test('adds item to array', () => {
// Arrange
const arr = [1,2,3];
const item = 6;
// Act
const result =addItem(arr, item);
// Assert
expect(result).toEqual([1,2,3,6]);
});

4.

function removeItem(arr, item) {
return arr.filter(i => i !== item);
}
test('removes item from array', () => {
// Arrange
const arr =[2,4,6];

// Act
const result = removeItem(arr, 2);
// Assert
expect(result).toEqual([4,6]);
});

5.

function isValidPassword(password) {
return password.length >= 6;
}
test('returns true for valid password length', () => {
// Arrange
const password = "cynthia";
// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(true);
});


//stage2 test cases (1)

 
//1 

function isValidPassword(password) {
return password.length >= 6;
}
test('returns true for a password with 7 characters', () => {
// Arrange
const password = "cynthia";
// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(true);
});


//2

function isValidPassword(password) {
return password.length >= 6;
}
test('returns false for a password with 5 characters', () => {
// Arrange
const password = "shamy";
// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(false);
});

//3

function isValidPassword(password) {
return password.length >= 6;
}
test('returns true for a password exactly 6 characters', () => {
// Arrange
const password = "shamia";
// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(true);
});

//4

function isValidPassword(password) {
return password.length >= 6;
}
test('returns False for a password with a very short length', () => {
// Arrange
const password = "a";
// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(false);
});

//5

function isValidPassword(password) {
return password.length >= 6;
}
test('returns False for an empty password', () => {
// Arrange
const password = " ";
// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(false);
});

//stage2 test cases (2)

//1

function containsWord(sentence, word) {
return sentence.includes(word);
}
test('returns true when the word is present', () => {
// Arrange
const sentence = "she said that her name is Neema";
const word = "name";
//Act
const result = containsWord(sentence, word);
//Assert
expect(result).toBe(true);
});

//2

function containsWord(sentence, word) {
return sentence.includes(word);
}
test('returns false when the word is absent', () => {
// Arrange
const sentence = "she said that her name is Neema";
const word = "age";
//Act
const result = containsWord(sentence, word);
//Assert
expect(result).toBe(false);
});

//3

function containsWord(sentence, word) {
return sentence.includes(word);
}
test('returns false when the word is not written in the same way as it is', () => {
// Arrange
const sentence = " she is a beautiful girl";
const word = "BEAUTIFUL";
//Act
const result = containsWord(sentence, word);
//Assert
expect(result).toBe(false);
});

//4

function containsWord(sentence, word) {
return sentence.includes(word);
}
test('returns true when searching for the empty string', () => {
// Arrange
const sentence = "my name is Neema";
const word = " ";
//Act
const result = containsWord(sentence, word);
//Assert
expect(result).toBe(true);
});

//5

function containsWord(sentence, word) {
return sentence.includes(word);
}
test('returns true when the word is at the start', () => {
// Arrange
const sentence = "my name is Neema";
const word = "my";
//Act
const result = containsWord(sentence, word);
//Assert
expect(result).toBe(true);
});

//stage2 test cases (3)

//1 

function addItem(arr, item) {
arr.push(item);
return arr;
}
test('adds item to an existing array', () => {
// Arrange
const arr = [1,2,3];
const item = 6;
// Act
const result = addItem(arr, item);
// Assert
expect(result).toEqual([1,2,3,6]);
});

//2 

function addItem(arr, item) {
arr.push(item);
return arr;
}
test('adds item to an empty array', () => {
// Arrange
const arr = [];
const item = "me";
// Act
const result = addItem(arr, item);
// Assert
expect(result).toEqual(["me"]);
});

//3 

function addItem(arr, item) {
arr.push(item);
return arr;
}
test('adds item to a single element array', () => {
// Arrange
const arr = [1];
const item = 2;
// Act
const result = addItem(arr, item);
// Assert
expect(result).toEqual([1,2]);
});

//4

function addItem(arr, item) {
arr.push(item);
return arr;
}
test('adds item a string to an array containing numbers', () => {
// Arrange
const arr = [1];
const item = "name";
// Act
const result = addItem(arr, item);
// Assert
expect(result).toEqual([1]);
});

//5

function addItem(arr, item) {
arr.push(item);
return arr;
}
test('adds item an empty string to an array', () => {
// Arrange
const arr = ["name", "age","class"];
const item = " ";
// Act
const result = addItem(arr, item);
// Assert
expect(result).toEqual(["name","age","class"," "]);
});










